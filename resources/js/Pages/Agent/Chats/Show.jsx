import axios from "axios";
import { Link, usePage } from "@inertiajs/react";
import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { Badge, Icon, PageHeader } from "../../../Components/UI";

function dayLabel(value) {
    const date = new Date(value);
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);
    if (date.toDateString() === today.toDateString()) return "Today";
    if (date.toDateString() === yesterday.toDateString()) return "Yesterday";
    return date.toLocaleDateString(undefined, {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
}
function Message({ message }) {
    const support = ["agent", "ai"].includes(message.sender_type);
    const system = message.sender_type === "system";
    return (
        <div
            className={`chat-row ${system ? "chat-system" : support ? "chat-agent" : "chat-user"}`}
            data-id={message.id}
        >
            {!system && (
                <div className="avatar">
                    <div
                        className={support ? "agent-circle" : "user-circle"}
                        aria-label={
                            message.sender_type === "ai"
                                ? "AI assistant"
                                : support
                                  ? "Agent"
                                  : "Visitor"
                        }
                    >
                        <Icon
                            name={
                                message.sender_type === "ai"
                                    ? "wand-magic-sparkles"
                                    : support
                                      ? "headset"
                                      : "user"
                            }
                        />
                    </div>
                </div>
            )}
            <div className={system ? "" : "chat-bubble"}>
                {message.sender_type === "ai" && (
                    <div className="small text-muted mb-1">AI Assistant</div>
                )}
                <div className="chat-message">{message.message}</div>
                <div className="chat-time">
                    {new Date(message.created_at).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                    })}
                </div>
            </div>
        </div>
    );
}

export default function Conversation({ conversation }) {
    const { auth } = usePage().props;
    const [messages, setMessages] = useState(conversation.messages);
    const [assigned, setAssigned] = useState(conversation.assigned_agent_id);
    const [status, setStatus] = useState(conversation.status);
    const [draft, setDraft] = useState("");
    const [error, setError] = useState("");
    const [pending, setPending] = useState("");
    const box = useRef(null);
    const input = useRef(null);
    const latestId = useRef(
        Math.max(
            0,
            ...conversation.messages.map((message) => Number(message.id)),
        ),
    );
    const fetching = useRef(false);
    const sending = useRef(false);
    const follow = useRef(true);
    const active = useRef(true);
    const owned = Number(assigned) === auth.user.id;
    const canReply = owned && status === "open";
    const visitor = conversation.visitor_name || "Website visitor";

    const append = useCallback((incoming) => {
        if (!active.current || !incoming?.length) return;
        const element = box.current;
        if (element && !sending.current)
            follow.current =
                element.scrollHeight -
                    element.scrollTop -
                    element.clientHeight <
                100;
        latestId.current = Math.max(
            latestId.current,
            ...incoming.map((message) => Number(message.id)),
        );
        setMessages((previous) =>
            [
                ...new Map(
                    [...previous, ...incoming].map((message) => [
                        Number(message.id),
                        message,
                    ]),
                ).values(),
            ].sort((a, b) => a.id - b.id),
        );
    }, []);

    useEffect(() => {
        active.current = true;
        setMessages(conversation.messages);
        latestId.current = Math.max(
            0,
            ...conversation.messages.map((message) => Number(message.id)),
        );
        setAssigned(conversation.assigned_agent_id);
        setStatus(conversation.status);
        setDraft("");
        setError("");
        follow.current = true;
        const controller = new AbortController();
        const fetchMessages = async () => {
            if (fetching.current || document.hidden) return;
            fetching.current = true;
            try {
                const response = await axios.get(
                    `/agent/chats/${conversation.id}/fetch-new`,
                    {
                        params: { after_id: latestId.current },
                        signal: controller.signal,
                    },
                );
                append(response.data.messages);
            } catch (error) {
                if (!axios.isCancel(error))
                    console.error("Could not refresh messages", error);
            } finally {
                fetching.current = false;
            }
        };
        const onEvent = (event) => {
            if (Number(event.detail?.conversation_id) === conversation.id)
                fetchMessages();
        };
        const onVisible = () => {
            if (!document.hidden) fetchMessages();
        };
        window.addEventListener("agent-company-message", onEvent);
        document.addEventListener("visibilitychange", onVisible);
        const poll = setInterval(fetchMessages, 5000);
        return () => {
            active.current = false;
            controller.abort();
            clearInterval(poll);
            window.removeEventListener("agent-company-message", onEvent);
            document.removeEventListener("visibilitychange", onVisible);
        };
    }, [conversation.id, append]);

    useEffect(() => {
        if (box.current && follow.current)
            box.current.scrollTop = box.current.scrollHeight;
    }, [messages]);

    const action = async (type) => {
        if (pending || sending.current) return;
        if (type === "close" && !confirm("Mark this conversation as resolved?"))
            return;
        setPending(type);
        setError("");
        try {
            const { data } = await axios.post(
                `/agent/chats/${conversation.id}/${type}`,
            );
            if (!active.current) return;
            if (data.message) append([data.message]);
            if (type === "join") {
                setAssigned(auth.user.id);
                requestAnimationFrame(() =>
                    input.current?.focus({ preventScroll: true }),
                );
            }
            if (type === "leave") setAssigned(null);
            if (type === "close") setStatus("closed");
        } catch (error) {
            if (active.current)
                setError(
                    error.response?.data?.error ||
                        error.response?.data?.message ||
                        "This action could not be completed. Please try again.",
                );
        } finally {
            if (active.current) setPending("");
        }
    };
    const send = async (event) => {
        event?.preventDefault();
        const message = draft.trim();
        if (!canReply || !message || sending.current || pending) return;
        sending.current = true;
        setPending("send");
        setError("");
        follow.current = true;
        try {
            const { data } = await axios.post(
                `/agent/chats/${conversation.id}/reply`,
                { message },
            );
            if (!active.current) return;
            setDraft("");
            if (data.message) append([data.message]);
            input.current?.focus({ preventScroll: true });
        } catch (error) {
            if (active.current)
                setError(
                    error.response?.data?.errors?.message?.[0] ||
                        error.response?.data?.error ||
                        "Your reply could not be sent. Please try again.",
                );
        } finally {
            sending.current = false;
            if (active.current) setPending("");
        }
    };
    return (
        <>
            <Link
                className="conversation-back"
                href={`/agent/chats?site=${conversation.company_site_id}`}
            >
                <Icon name="arrow-left" />
                Back to inbox
            </Link>
            <PageHeader
                title="Customer conversation"
                eyebrow={`CONVERSATIONS / #${conversation.id}`}
                description="A little understanding makes a big difference."
            >
                <Badge status={status} />
            </PageHeader>
            <div className="conversation-layout">
                <section
                    className="conversation-main"
                    aria-label="Conversation"
                >
                    <div className="chat-header d-flex justify-content-between align-items-center">
                        <div className="chat-identity">
                            <span className="person-avatar">
                                {visitor.charAt(0)}
                            </span>
                            <div>
                                <strong>{visitor}</strong>
                                <small>
                                    {conversation.site?.domain ||
                                        "Website conversation"}{" "}
                                    · #{conversation.id}
                                </small>
                            </div>
                        </div>
                        <div id="chat-actions">
                            {status === "closed" ? (
                                <Badge status="closed" />
                            ) : !assigned ? (
                                <button
                                    id="join-btn"
                                    className="btn btn-success btn-sm"
                                    disabled={!!pending}
                                    onClick={() => action("join")}
                                >
                                    <Icon name="headset" />
                                    {pending === "join"
                                        ? "Joining…"
                                        : "Join conversation"}
                                </button>
                            ) : owned ? (
                                <button
                                    id="leave-btn"
                                    className="btn btn-warning btn-sm"
                                    disabled={!!pending}
                                    onClick={() => action("leave")}
                                >
                                    Leave conversation
                                </button>
                            ) : (
                                <span className="badge bg-secondary">
                                    Assigned to{" "}
                                    {conversation.agent?.name ||
                                        "another agent"}
                                </span>
                            )}
                        </div>
                    </div>
                    <div
                        id="chat-box"
                        className="chat-wrapper"
                        ref={box}
                        role="log"
                        aria-label="Conversation messages"
                        aria-live="polite"
                    >
                        {messages.map((message, index) => (
                            <Fragment key={message.id}>
                                {(index === 0 ||
                                    dayLabel(message.created_at) !==
                                        dayLabel(
                                            messages[index - 1].created_at,
                                        )) && (
                                    <div className="date-divider">
                                        {dayLabel(message.created_at)}
                                    </div>
                                )}
                                <Message message={message} />
                            </Fragment>
                        ))}
                        {!messages.length && (
                            <div className="empty-state">
                                <Icon name="comments" />
                                <strong>A fresh conversation</strong>
                                <p>
                                    Messages will appear here as the
                                    conversation begins.
                                </p>
                            </div>
                        )}
                    </div>
                    <form className="composer" onSubmit={send}>
                        <label
                            className="composer-label"
                            htmlFor="agent-message"
                        >
                            <Icon name="comment-dots" /> Reply to customer
                        </label>
                        <div className="send_msg_wrap">
                            <textarea
                                ref={input}
                                id="agent-message"
                                name="message"
                                rows={2}
                                maxLength={3000}
                                className="form-control"
                                disabled={!canReply}
                                value={draft}
                                onChange={(e) => setDraft(e.target.value)}
                                placeholder={
                                    status === "closed"
                                        ? "This conversation has been resolved."
                                        : canReply
                                          ? "Write a thoughtful reply…"
                                          : "Join this conversation to start replying…"
                                }
                                onKeyDown={(event) => {
                                    if (
                                        event.key === "Enter" &&
                                        !event.shiftKey &&
                                        !event.nativeEvent.isComposing
                                    )
                                        send(event);
                                }}
                            />
                            <button
                                id="send-btn"
                                type="submit"
                                className="btn btn-neon"
                                disabled={
                                    !canReply || !!pending || !draft.trim()
                                }
                                aria-label="Send message"
                            >
                                <Icon
                                    name={
                                        pending === "send"
                                            ? "spinner"
                                            : "arrow-up"
                                    }
                                />
                            </button>
                        </div>
                        {error && (
                            <div className="reply-error" role="alert">
                                {error}
                            </div>
                        )}
                        <div className="composer-footer">
                            <span>
                                <Icon name="lock" /> Only this customer can see
                                your reply
                            </span>
                            <span>
                                Enter to send · Shift + Enter for a new line
                            </span>
                        </div>
                    </form>
                </section>
                <aside className="conversation-details">
                    <div className="details-panel">
                        <div className="details-title">
                            <Icon name="address-card" /> Customer details
                        </div>
                        <div className="visitor-profile">
                            <span className="person-avatar">
                                {visitor.charAt(0)}
                            </span>
                            <strong>{visitor}</strong>
                            <small>
                                {conversation.visitor_email ||
                                    "Email not provided"}
                            </small>
                        </div>
                        <dl className="details-list">
                            <dt>WEBSITE</dt>
                            <dd>{conversation.site?.domain || "—"}</dd>
                            <dt>CONVERSATION</dt>
                            <dd>#{conversation.id}</dd>
                            <dt>STARTED</dt>
                            <dd>
                                {new Date(
                                    conversation.created_at,
                                ).toLocaleString()}
                            </dd>
                            <dt>STATUS</dt>
                            <dd>
                                <Badge status={status} />
                            </dd>
                        </dl>
                        <div className="conversation-note">
                            <Icon name="lightbulb" /> Check the conversation
                            history before replying to keep the experience
                            personal and helpful.
                        </div>
                    </div>
                </aside>
            </div>
            {canReply && (
                <button
                    className="btn btn-ghost btn-sm mt-3"
                    disabled={!!pending}
                    onClick={() => action("close")}
                >
                    <Icon name="circle-check" />
                    Mark conversation resolved
                </button>
            )}
        </>
    );
}
