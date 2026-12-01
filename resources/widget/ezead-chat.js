(function () {

    /* ============================================================
       CONFIG
    ============================================================ */

    const scriptTag = document.currentScript;
    if (!scriptTag) return;
    let widgetValid = true;
    let widgetName = "Ezead";
    const WIDGET_KEY = scriptTag.getAttribute("data-widget-key");
    if (!WIDGET_KEY) return;

    const BASE_URL = new URL(scriptTag.src).origin;
    const API_BASE = BASE_URL + "/api/widget";

    /* ============================================================
       STATE
    ============================================================ */

    let conversationUuid = localStorage.getItem("ezead_uuid");
    let lastEventId = Number(localStorage.getItem("ezead_last_event_id") || 0);
    let lastMessageId = 0;
    let eventSource = null;
    const seenMessageIds = new Set();
    let lastRenderedDateKey = null;
    let initialLoad = true;

    /* ============================================================
    SOUND
    ============================================================ */

    const messageSound = new Audio(BASE_URL + "/sounds/message.mp3");
    messageSound.preload = "auto";

    function playMessageSound() {
        messageSound.currentTime = 0;
        messageSound.play().catch(()=>{});
    }

    /* ============================================================
       DOM HELPERS
    ============================================================ */

    function qs(id) {
        return document.getElementById(id);
    }

    function create(tag, cls) {
        const el = document.createElement(tag);
        if (cls) el.className = cls;
        return el;
    }

    /* ============================================================
       API HELPERS
    ============================================================ */

    function apiUrl(path, params = {}) {
        const url = new URL(API_BASE + path);
        url.searchParams.set("key", WIDGET_KEY);
        Object.keys(params).forEach(k => {
            if (params[k] !== undefined && params[k] !== null)
                url.searchParams.set(k, params[k]);
        });
        return url.toString();
    }

    function showInvalidWidgetMessage(message) {
        const form = qs("sc-form");

        form.innerHTML = `
            <div style="text-align:center; padding:30px;">
                <h3 style="color:#dc2626;">⚠ Chat Unavailable</h3>
                <p style="color:#6b7280; font-size:14px; margin-top:10px;">
                    ${escapeHtml(message)}
                </p>
            </div>
        `;
    
    }

    function apiGet(path, params) {
        return fetch(apiUrl(path, params)).then(r => r.json());
    }

    function apiPost(path, body) {
        return fetch(apiUrl(path), {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(body || {})
        }).then(r => r.json());
    }

    /* ============================================================
       CSS INJECTION
    ============================================================ */

    const style = create("style");
    style.innerHTML = `
#sc-widget, #sc-widget * {box-sizing:border-box;font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;}
#sc-widget {position:fixed;bottom:24px;right:24px;z-index:9999;display:flex;flex-direction:column;align-items:flex-end;color:#233e49;font-size:14px;line-height:1.5;text-align:left;}
#sc-widget button {cursor:pointer;transition:background .15s,box-shadow .15s;}
#sc-widget button:focus-visible {outline:3px solid #63c6ad;outline-offset:3px;}
#sc-toggle {order:2;width:58px;height:58px;border-radius:19px;background:#0b8275;color:white;border:1px solid #ffffff33;box-shadow:0 5px 20px #173f3c30;display:flex;align-items:center;justify-content:center;margin-left:auto;}
#sc-toggle:hover {background:#096b62;box-shadow:0 7px 25px #173f3c40;}
#sc-widget svg {width:25px;height:25px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;}
#sc-box {order:1;width:385px;height:590px;max-height:calc(100dvh - 120px);background:#fff;border-radius:20px;box-shadow:0 16px 70px #163e4033,0 0 0 1px #173f3c0c;display:none;flex-direction:column;overflow:hidden;margin-bottom:14px;}
#sc-header {background:#153d40;color:white;padding:22px;display:flex;justify-content:space-between;align-items:center;flex-shrink:0;gap:12px;}
#sc-header .sc-header-identity {display:flex;align-items:center;gap:12px;min-width:0;}
#sc-header .sc-brand-mark {width:36px;height:36px;display:grid;place-items:center;background:#ffffff13;border-radius:11px;flex-shrink:0;color:#84d9bf;}
#sc-header strong {font-size:14px;font-weight:600;display:block;overflow-wrap:anywhere;line-height:1.5;}
#sc-header small {font-size:10px;color:#accbc5;display:flex;gap:6px;align-items:center;margin-top:3px;}
#sc-header small::before {content:"";width:5px;height:5px;background:#79d8ad;border-radius:50%;}
#sc-header button {border:1px solid #ffffff16;background:#ffffff08;color:#b6d0ca;width:29px;height:29px;border-radius:8px;display:grid;place-items:center;flex-shrink:0;}
#sc-header button:hover {background:#ffffff20;}
#sc-header button svg {width:13px;height:13px;}
#sc-messages {flex:1;min-height:0;overflow-y:auto;padding:19px;background:#f7faf9;scrollbar-width:thin;scrollbar-color:#d3e2dc transparent;}
#sc-messages:empty {flex:0;padding:0;}
#sc-widget .sc-date-sep {text-align:center;font-size:9px;color:#9aaaa5;margin:13px 0 22px;letter-spacing:.6px;text-transform:uppercase;}
#sc-widget .sc-row {display:flex;align-items:flex-end;gap:7px;margin-bottom:17px;}
#sc-widget .sc-row.sc-user-row {flex-direction:row-reverse;}
#sc-widget .sc-msg {max-width:81%;padding:12px 14px;border-radius:12px;font-size:12px;line-height:1.7;overflow-wrap:anywhere;white-space:pre-wrap;}
#sc-widget .sc-user {background:#dcf0e7;color:#325d4d;border:1px solid #d2e9dd;border-bottom-right-radius:3px;margin-left:auto;}
#sc-widget .sc-agent {background:white;color:#4a6269;border:1px solid #e2ebe6;border-bottom-left-radius:3px;margin-right:auto;}
#sc-widget .sc-avatar {width:26px;height:26px;border-radius:8px;background:#e1eee7;color:#5b8e75;font-size:9px;display:flex;align-items:center;justify-content:center;flex-shrink:0;}
#sc-widget .sc-avatar.user {background:#e7ecea;color:#82968b;}
#sc-widget .sc-name {font-size:9px;font-weight:600;color:#769187;margin-bottom:5px;}
#sc-widget .sc-time {font-size:8px;margin-top:6px;color:#91a69b;white-space:normal;text-align:right;}
#sc-widget .sc-system {font-size:10px;text-align:center;color:#94a79d;margin:15px 0;}
#sc-widget .sc-system .sc-time {display:none;}
#sc-form {padding:30px 25px;background:#fff;flex:1;overflow-y:auto;}
#sc-form .sc-greeting-icon {display:grid;place-items:center;width:46px;height:46px;background:#eaf4ee;color:#3a9579;border-radius:14px;margin-bottom:21px;}
#sc-form h3 {font-size:25px;line-height:1.3;color:#24453c;letter-spacing:-.7px;margin:0 0 7px;font-weight:650;}
#sc-form h4 {font-size:13px;font-weight:400;color:#5f7c70;margin:0 0 12px;}
#sc-form p {font-size:11px;color:#8c9e94;line-height:1.8;margin:0 0 23px;}
#sc-form label {display:block;font-size:10px;font-weight:550;color:#667d71;margin-bottom:7px;}
#sc-form input {width:100%;border:1px solid #dfe8e2;background:#fcfdfc;color:#395448;font-size:12px;border-radius:8px;padding:11px 12px;margin-bottom:15px;outline:0;box-shadow:none;}
#sc-form input::placeholder {color:#acb9b0;}
#sc-form input:focus,#sc-input input:focus {border-color:#7bb69b;box-shadow:0 0 0 3px #0b827510;}
#sc-form button {width:100%;border:0;border-radius:8px;background:#0b8275;color:white;font-size:12px;font-weight:600;padding:13px;margin-top:5px;}
#sc-form button:hover {background:#096b62;}
#sc-widget .sc-error {border-color:#ca6960!important;}
#sc-widget .sc-error-text {color:#b7675b;font-size:10px;margin:0 0 10px;}
#sc-input {padding:15px 17px;border-top:1px solid #e4ece6;display:none;gap:9px;background:white;flex-shrink:0;}
#sc-input input {min-width:0;flex:1;border:1px solid #e0e9e3;background:#f8fbf9;border-radius:9px;padding:11px 13px;outline:0;font-size:12px;color:#435f50;}
#sc-input input::placeholder {color:#9aac9e;}
#sc-input button {width:39px;height:39px;border:0;border-radius:10px;background:#0b8275;color:white;display:grid;place-items:center;flex-shrink:0;}
#sc-input button svg {width:18px;height:18px;}
#sc-widget .signature {padding:12px;margin:0;border-top:1px solid #edf2ee;font-size:9px;color:#9dad9f;text-align:center;background:#fcfdfc;flex-shrink:0;}
#sc-widget .signature a {color:#6b8876;font-weight:600;text-decoration:none;}
@media(max-width:480px) {#sc-widget {right:14px;bottom:14px;}#sc-box {width:calc(100vw - 28px);height:590px;max-height:calc(100dvh - 100px);border-radius:16px;}#sc-header {padding:18px;}#sc-form {padding:23px;}#sc-toggle {width:53px;height:53px;border-radius:17px;}}
@media(prefers-reduced-motion:reduce) {#sc-widget * {transition:none!important;}}
`;
    document.head.appendChild(style);

    /* ============================================================
       HTML INJECTION
    ============================================================ */

    const widget = create("div");
    widget.id = "sc-widget";
    widget.innerHTML = `
<button id="sc-toggle" aria-label="Open chat" aria-expanded="false" aria-controls="sc-box">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l-3 2V11.5A8.5 8.5 0 0 1 9.5 3h3a8.5 8.5 0 0 1 8.5 8.5Z"/><path d="M7 10h9M7 14h6"/></svg>
</button>
<div id="sc-box" role="region" aria-label="Customer support chat">
    <div id="sc-header">
        <div class="sc-header-identity"><span class="sc-brand-mark"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13V11a8 8 0 0 1 16 0v2M4 12H2v6h4v-6ZM20 12h2v6h-4v-6ZM20 18c0 3-3 3-7 3"/></svg></span><div><strong id="company_name">${widgetName}</strong><small>A friendly team, here to help</small></div></div>
        <button id="sc-close" aria-label="Close chat"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg></button>
    </div>
    <div id="sc-messages" role="log" aria-label="Chat messages" aria-live="polite"></div>
    <div id="sc-form">
        <span class="sc-greeting-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 0 1-8 8H5l-3 2V11a8 8 0 0 1 18 0Z"/><path d="M7 10h8M7 14h5"/></svg></span>
        <h3>Let’s talk.</h3>
        <h4>Good conversations start with hello.</h4>
        <p>Have a question? Share a few details and we’ll help you find the right answer.</p>
        <label for="g-name">Your name</label><input id="g-name" placeholder="Alex Morgan" autocomplete="name">
        <label for="g-email">Email address</label><input id="g-email" type="email" placeholder="alex@company.com" autocomplete="email">
        <button id="start-chat">Start a conversation &nbsp; →</button>
    </div>
    <div id="sc-input">
        <input id="chat-text" aria-label="Your message" placeholder="Write your message…" maxlength="3000">
        <button id="send-msg" aria-label="Send message"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6"/></svg></button>
    </div>
    <p class="signature">Conversations powered by <a href="https://ezeadmedia.com/" target="_blank" rel="noopener">ezead</a></p>
</div>
`;
    document.body.appendChild(widget);

    /* ============================================================
       UI FUNCTIONS
    ============================================================ */

    function toggleChat() {
        const box = qs("sc-box");
        const open = box.style.display !== "flex";
        box.style.display = open ? "flex" : "none";
        qs("sc-toggle").setAttribute("aria-expanded", String(open));
        if (open) (conversationUuid ? qs("chat-text") : qs("g-name"))?.focus();
        else qs("sc-toggle").focus();
    }

    qs("sc-toggle").onclick = toggleChat;
    qs("sc-close").onclick = toggleChat;

    // function addMessage(msg) {
    //     if (msg.id && seenMessageIds.has(msg.id)) return;
    //     if (msg.id) seenMessageIds.add(msg.id);

    //     const box = qs("sc-messages");
    //     const div = create("div", "sc-msg " + (msg.from === "user" ? "sc-user" : "sc-agent"));
    //     div.textContent = msg.text;
    //     box.appendChild(div);
    //     box.scrollTop = box.scrollHeight;
    //     lastMessageId = msg.id;
    // }
     function addMessage(msg) {
        const messageId = msg?.id ?? null;

        // Prevent duplicates
        if (messageId && seenMessageIds.has(messageId)) return;
        if (messageId) seenMessageIds.add(messageId);
        /* PLAY SOUND for incoming messages */
        if (!initialLoad && msg.from !== "user") {
            playMessageSound();
        }

        const createdAt = msg.created_at ? new Date(msg.created_at) : new Date();
        const dateKey = createdAt.toDateString();

        // Date separator (already present in your code)
        if (dateKey !== lastRenderedDateKey) {
            const sep = document.createElement('div');
            sep.className = 'sc-date-sep';
            sep.innerText = formatDateLabel(createdAt);
            document.getElementById('sc-messages').appendChild(sep);
            lastRenderedDateKey = dateKey;
        }

        // SYSTEM MESSAGE
        if (msg.sender_type === 'system') {
            const div = document.createElement('div');
            div.className = 'sc-system';
            div.innerHTML = `
            <div>${escapeHtml(msg.text || '')}</div>
            <div class="sc-time">${formatTime(createdAt)}</div>
        `;
            document.getElementById('sc-messages').appendChild(div);
            scrollToBottom();
            return;
        }

        // USER / AGENT MESSAGE
        const row = document.createElement('div');
        row.className = `sc-row ${msg.from === 'user' ? 'sc-user-row' : ''}`;

        const avatar = document.createElement('div');
        avatar.className = `sc-avatar ${msg.from}`;
        avatar.innerText =
            msg.from === 'user' ? 'You' :
            msg.from === 'agent' ? (msg.sender_name?.[0] || 'A') :
            'S';

        const bubble = document.createElement('div');
        bubble.className = `sc-msg ${msg.from === 'user' ? 'sc-user' : 'sc-agent'}`;

        const senderName = msg.sender_name;

        bubble.innerHTML = `

        <div>${escapeHtml(msg.text || '').replace(/\n/g, '<br>')}</div>
        <div class="sc-time">${formatTime(createdAt)}</div>
    `;

        row.appendChild(avatar);
        row.appendChild(bubble);

        document.getElementById('sc-messages').appendChild(row);
        scrollToBottom();
    }


    /* -----------------------------
       Scroll helper
    ------------------------------ */
    function scrollToBottom() {
        const box = document.getElementById('sc-messages');
        box.scrollTop = box.scrollHeight;
    }

    /* -----------------------------
       Formatting helpers (NEW)
    ------------------------------ */
    function formatDateLabel(d) {
        const today = new Date();
        const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
        const startOfThatDay = new Date(d.getFullYear(), d.getMonth(), d.getDate());
        const diffDays = Math.round((startOfToday - startOfThatDay) / 86400000);

        if (diffDays === 0) return 'Today';
        if (diffDays === 1) return 'Yesterday';

        return d.toLocaleDateString(undefined, {
            month: 'short', 
            day: 'numeric',
            year: 'numeric'
        });
    }

    function formatTime(d) {
        return d.toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    // basic escape for safety
    function escapeHtml(str) {
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }


    /* ============================================================
       CHAT LOGIC
    ============================================================ */

    function startChat() {
        if (!widgetValid) return;

        const name = qs("g-name").value.trim();
        const email = qs("g-email").value.trim();

        apiPost("/start", { name, email }).then(d => {
            conversationUuid = d.uuid;
            localStorage.setItem("ezead_uuid", conversationUuid);

            if (d.agents_online) {
                setTimeout(async () => {
                    await checkAssignment(conversationUuid);
                }, 120000); // 2 minutes
            }

            qs("sc-form").style.display = "none";
            qs("sc-input").style.display = "flex";

            startSSE();
        });
    }

    qs("start-chat").onclick = startChat;

    function sendMessage() {
        const input = qs("chat-text");
        const text = input.value.trim();
        if (!text || !conversationUuid) return;

        input.value = "";

        apiPost("/message", {
            uuid: conversationUuid,
            message: text
        });
    }

    qs("send-msg").onclick = sendMessage;

    qs("chat-text").addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
            e.preventDefault();
            sendMessage();
        }
    });

    function fetchMessages() {
        if (!conversationUuid) return;

        apiGet("/messages", {
            uuid: conversationUuid,
            after_id: lastMessageId
        }).then(data => {
            if (!data.messages) return;
            data.messages.forEach(addMessage);
            initialLoad = false;
        });
    }

    function resumeChat() {
        apiGet("/resume", { uuid: conversationUuid }).then(data => {
            if (!data.valid) return;

            qs("sc-form").style.display = "none";
            qs("sc-input").style.display = "flex";

            data.messages.forEach(addMessage);
            initialLoad = false;
            
            startSSE();
        });
    }

    async function checkAssignment(uuid) {
        alert("Checking assignment...");
        const res = await fetch('/widget/check-assignment', {
            method: 'POST',
            body: JSON.stringify({ uuid }),
            headers: { 'Content-Type': 'application/json' }
        });

        const data = await res.json();

        if (data.handled_by === 'ai') {
            // switch UI to AI mode
        }
    }

    function startSSE() {
        if (!conversationUuid) return;

        if (eventSource) eventSource.close();

        eventSource = new EventSource(
            apiUrl("/events", {
                uuid: conversationUuid,
                last_id: lastEventId
            })
        );

        eventSource.addEventListener("message", function (e) {
            if (e.lastEventId) {
                lastEventId = Number(e.lastEventId);
                localStorage.setItem("ezead_last_event_id", lastEventId);
            }
            fetchMessages();
        });

        eventSource.onerror = function () {
            if (eventSource) {
                eventSource.close();
                eventSource = null;
            }
            setTimeout(startSSE, 3000);
        };
    }

    /* ============================================================
       INIT
    ============================================================ */
    function validateWidgetKey() {
        return apiGet("/validate")
            .then(res => {
                if (!res.valid) {
                    widgetValid = false;
                    showInvalidWidgetMessage(res.message || "This chat widget is not available.");
                }
                else{
                    const company_name = qs("company_name");
                    company_name.textContent = res.site_name + " Support"
                }
            })
            .catch(() => {
                widgetValid = false;
                showInvalidWidgetMessage("This chat widget is not configured correctly.");
            });
    }
    document.addEventListener("DOMContentLoaded", function () {
        validateWidgetKey().then(() => {
            if (widgetValid && conversationUuid) {
                resumeChat();
            }
        });
    });

})();