import { useEffect } from "react";
import { router } from "@inertiajs/react";

// A single stream lives with the persistent workspace layout, not with each page.
export default function useAgentEvents(auth) {
    useEffect(() => {
        if (auth?.role !== "agent") return;
        const key = `agent_last_event:${auth.companyId}:${auth.user.id}`;
        let cursor = 0;
        try {
            cursor = Number(localStorage.getItem(key) || 0);
        } catch {
            /* Storage may be disabled. */
        }
        let stream;
        let retry;
        let refresh;
        let stopped = false;
        const audio = new Audio("/sounds/new-message.mp3");
        const reload = () => {
            if (stopped || document.hidden) return;
            const inInbox = location.pathname === "/agent/chats";
            router.reload({
                only: inInbox
                    ? ["conversations", "totalUnread", "agentSites"]
                    : ["agentSites"],
            });
        };
        const connect = () => {
            if (stopped) return;
            stream = new EventSource(`/agent/events?last_id=${cursor}`);
            stream.addEventListener("company_message", (event) => {
                if (event.lastEventId) {
                    cursor = Number(event.lastEventId);
                    try {
                        localStorage.setItem(key, String(cursor));
                    } catch {
                        /* Optional persistence. */
                    }
                }
                let payload;
                try {
                    payload = JSON.parse(event.data);
                } catch {
                    return;
                }
                window.dispatchEvent(
                    new CustomEvent("agent-company-message", {
                        detail: payload,
                    }),
                );
                if (
                    location.pathname !==
                    `/agent/chats/${payload.conversation_id}`
                ) {
                    audio.currentTime = 0;
                    audio.play().catch(() => {});
                }
                clearTimeout(refresh);
                refresh = setTimeout(reload, 500);
            });
            stream.onerror = () => {
                stream.close();
                clearTimeout(retry);
                retry = setTimeout(connect, 3000);
            };
        };
        connect();
        const poll = setInterval(() => {
            if (location.pathname === "/agent/chats") reload();
        }, 15000);
        const onVisible = () => {
            if (!document.hidden) reload();
        };
        document.addEventListener("visibilitychange", onVisible);
        return () => {
            stopped = true;
            stream?.close();
            clearTimeout(retry);
            clearTimeout(refresh);
            clearInterval(poll);
            document.removeEventListener("visibilitychange", onVisible);
        };
    }, [auth?.role, auth?.companyId, auth?.user?.id]);
}
