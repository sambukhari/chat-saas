import { useEffect, useRef, useState } from "react";
import { Icon } from "./UI";

function reply(text, mode) {
    const query = text.toLowerCase();
    if (mode === "agent") {
        if (/refund/.test(query))
            return "I can help with that! Please share your invoice ID and the reason for the refund. I’ll verify eligibility and help with the next step.";
        if (/bug|error|issue/.test(query))
            return "Could you share the steps to reproduce the issue? I’ll help you work through it.";
        if (/upgrade|plan/.test(query))
            return "Tell me your current plan and expected number of agents, and I can guide you through the options.";
        return "Thanks for reaching out! Could you share a little more detail about what you were trying to do?";
    }
    if (/billing|invoice|payment/.test(query))
        return "Your company administrator can help you with billing and subscription questions. What would you like to know?";
    if (/password|reset/.test(query))
        return "Contact your company administrator if you need help accessing your account.";
    if (/agent|invite|add/.test(query))
        return "To add an agent, open your Company workspace → Team members → Invite team member. Enter their details to send their login credentials by email.";
    if (/analytic|dashboard|report|csat/.test(query))
        return "The company dashboard shows your open and resolved conversations, plus your team size. Agents can track their assigned and waiting conversations.";
    if (/automat|workflow|rout/.test(query))
        return "AI can help answer customer questions, with human agents able to join conversations from their inbox.";
    if (/pricing|plan|cost/.test(query))
        return "Company workspaces support Free, Pro, and Enterprise plans. A platform administrator can manage your company’s plan.";
    if (/integrat|api|webhook/.test(query))
        return "Connect a website in your company workspace, then copy its installation script to add the customer chat widget.";
    if (/hi|hello|hey/.test(query))
        return "Hey! 👋 I can help you explore the Ezead workspace. Ask me about agents, conversations, or connecting your website.";
    return "Our platform brings AI assistance and human support together. Could you share more details so I can guide you?";
}
export default function DemoChat() {
    const [open, setOpen] = useState(true);
    const [mode, setMode] = useState("ai");
    const [draft, setDraft] = useState("");
    const [pending, setPending] = useState(false);
    const [messages, setMessages] = useState([
        { type: "system", text: "👋 Welcome to the EzeAD support demo!" },
        {
            type: "bot",
            text: "Hi there! I’m your support assistant. How can I help you today?",
        },
    ]);
    const box = useRef(null);
    const input = useRef(null);
    const timer = useRef(null);
    useEffect(() => {
        if (box.current) box.current.scrollTop = box.current.scrollHeight;
    }, [messages, pending]);
    useEffect(() => {
        const show = () => {
            setOpen(true);
            requestAnimationFrame(() =>
                input.current?.focus({ preventScroll: true }),
            );
        };
        window.addEventListener("open-chat-demo", show);
        return () => {
            window.removeEventListener("open-chat-demo", show);
            clearTimeout(timer.current);
        };
    }, []);
    const send = (text = draft) => {
        if (!text.trim() || pending) return;
        setDraft("");
        setPending(true);
        setMessages((previous) => [
            ...previous,
            { type: "user", text: text.trim() },
        ]);
        timer.current = setTimeout(() => {
            setMessages((previous) => [
                ...previous,
                { type: "bot", text: reply(text, mode) },
            ]);
            setPending(false);
        }, 650);
    };
    const switchMode = (value) => {
        setMode(value);
        setMessages((previous) => [
            ...previous,
            {
                type: "system",
                text:
                    value === "ai"
                        ? "🤖 Switched to AI mode — demo responses."
                        : "👤 Switched to Agent mode — simulated live support.",
            },
        ]);
    };
    return (
        <>
            <button
                id="chatToggle"
                aria-label={open ? "Close chat demo" : "Open chat demo"}
                aria-expanded={open}
                onClick={() => setOpen(!open)}
                style={{ display: "flex" }}
            >
                <i
                    className="fa-solid fa-comment-dots ico-open"
                    style={{ display: open ? "none" : "inline-block" }}
                />
                <i
                    className="fa-solid fa-xmark ico-close"
                    style={{ display: open ? "inline-block" : "none" }}
                />
                <div
                    className="notif"
                    style={{ display: open ? "none" : "flex" }}
                >
                    1
                </div>
            </button>
            <div id="chatBox" className={open ? "open" : ""}>
                <div className="chat-header">
                    <div className="avatar">
                        <Icon name="robot" />
                    </div>
                    <div className="info">
                        <span className="support">EzeAD Support</span>
                        <span>
                            <span className="status-dot" />
                            Interactive demo
                        </span>
                    </div>
                    <div className="mode-pills">
                        <button
                            className={`mode-pill ${mode === "ai" ? "active" : ""}`}
                            id="pillAI"
                            onClick={() => switchMode("ai")}
                        >
                            AI
                        </button>
                        <button
                            className={`mode-pill ${mode === "agent" ? "active" : ""}`}
                            id="pillAgent"
                            onClick={() => switchMode("agent")}
                        >
                            Agent
                        </button>
                    </div>
                </div>
                <div
                    className="chat-msgs"
                    id="msgs"
                    ref={box}
                    role="log"
                    aria-live="polite"
                >
                    {messages.map((message, index) =>
                        message.type === "system" ? (
                            <div className="sys-msg" key={index}>
                                {message.text}
                            </div>
                        ) : (
                            <div
                                key={index}
                                className={`msg-row ${message.type}`}
                            >
                                <div className="msg-avatar">
                                    {message.type === "user" ? (
                                        "U"
                                    ) : (
                                        <Icon name="robot" />
                                    )}
                                </div>
                                <div>
                                    <div className="bubble">{message.text}</div>
                                </div>
                            </div>
                        ),
                    )}
                    {pending && (
                        <div className="msg-row bot">
                            <div className="bubble typing-bubble">
                                <span />
                                <span />
                                <span />
                            </div>
                        </div>
                    )}
                </div>
                {messages.length < 3 && (
                    <div className="quick-replies" id="quickReplies">
                        {[
                            "💳 Billing",
                            "🔑 Reset Password",
                            "👥 Add Agent",
                            "📊 Analytics",
                            "🤖 Automations",
                        ].map((text) => (
                            <button
                                className="quick-btn"
                                key={text}
                                onClick={() => send(text)}
                                disabled={pending}
                            >
                                {text}
                            </button>
                        ))}
                    </div>
                )}
                <form
                    className="chat-input"
                    onSubmit={(event) => {
                        event.preventDefault();
                        send();
                    }}
                >
                    <input
                        ref={input}
                        id="msgInput"
                        type="text"
                        placeholder="Type your message…"
                        autoComplete="off"
                        aria-label="Demo message"
                        value={draft}
                        onChange={(event) => setDraft(event.target.value)}
                    />
                    <button
                        id="sendBtn"
                        aria-label="Send message"
                        disabled={pending || !draft.trim()}
                    >
                        <Icon name="paper-plane" />
                    </button>
                </form>
                <div className="chat-footer">
                    Powered by <span>EzeAD AI</span> · Demo
                </div>
            </div>
        </>
    );
}
