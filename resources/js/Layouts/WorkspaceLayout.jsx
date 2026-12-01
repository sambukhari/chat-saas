import workspaceStyles from "../../css/workspace.css?raw";
import { Link, usePage } from "@inertiajs/react";
import { useEffect, useRef, useState } from "react";
import { Icon } from "../Components/UI";
import useAgentEvents from "../hooks/useAgentEvents";

const navigation = {
    admin: [
        ["/admin/dashboard", "Overview", "chart-pie"],
        ["/admin/companies", "Companies", "building"],
    ],
    company: [
        ["/company/dashboard", "Overview", "chart-pie"],
        ["/company/chats", "Conversations", "comments"],
        ["/company/sites", "Websites", "globe"],
        ["/company/agents", "Team members", "user-group"],
    ],
    agent: [
        ["/agent/dashboard", "Overview", "chart-pie"],
        ["/agent/chats", "Inbox", "inbox"],
    ],
};
const labels = {
    admin: "Platform admin",
    company: "Company workspace",
    agent: "Support workspace",
};

export default function WorkspaceLayout({ children }) {
    const { auth, agentSites = [], flash } = usePage().props;
    const { url } = usePage();
    const [open, setOpen] = useState(false);
    const [sitesOpen, setSitesOpen] = useState(true);
    const [sitePage, setSitePage] = useState(1);
    const menuButton = useRef(null);
    useAgentEvents(auth);
    useEffect(() => {
        setOpen(false);
    }, [url]);
    useEffect(() => {
        document.body.classList.add("workspace");
        return () => document.body.classList.remove("workspace");
    }, []);
    useEffect(() => {
        const escape = (event) => {
            if (event.key === "Escape" && open) {
                setOpen(false);
                menuButton.current?.focus();
            }
        };
        document.addEventListener("keydown", escape);
        return () => document.removeEventListener("keydown", escape);
    }, [open]);
    if (!auth) return children;
    const { role, user, companyName } = auth;
    const pathname = url.split("?")[0];
    const siteId = new URL(url, "http://localhost").searchParams.get("site");
    const sitePages = Math.max(1, Math.ceil(agentSites.length / 7));
    const currentSitePage = Math.min(sitePage, sitePages);
    return (
        <>
            <style>{workspaceStyles}</style>
            <a className="skip-link" href="#main-content">
                Skip to content
            </a>
            <div className="app">
                <header className="topbar">
                    <div className="d-flex align-items-center gap-3">
                        <button
                            ref={menuButton}
                            id="menu-toggle"
                            className="icon-button d-lg-none"
                            onClick={() => setOpen(!open)}
                            aria-label="Toggle navigation"
                            aria-controls="sidebar"
                            aria-expanded={open}
                        >
                            <Icon name="bars" />
                        </button>
                        <span className="topbar-path">
                            Workspace <Icon name="chevron-right" />
                            <strong>{labels[role]}</strong>
                        </span>
                    </div>
                    <div className="workspace-profile">
                        <span className="availability">
                            <span /> Workspace active
                        </span>
                        <span className="profile-avatar">
                            {user.name.charAt(0)}
                        </span>
                        <div className="profile-name">
                            {user.name}
                            <small>
                                {role.charAt(0).toUpperCase() + role.slice(1)}
                            </small>
                        </div>
                    </div>
                </header>
                {open && (
                    <button
                        className="sidebar-backdrop"
                        aria-label="Close navigation"
                        onClick={() => setOpen(false)}
                    />
                )}
                <aside
                    id="sidebar"
                    className={`sidebar ${open ? "show" : ""}`}
                    aria-label="Main navigation"
                >
                    <Link
                        className="workspace-brand"
                        href={`/${role}/dashboard`}
                    >
                        <span className="brand-icon">
                            <Icon name="comment-dots" />
                        </span>
                        <span>
                            ezead<span className="brand-ai"> AI</span>
                            <small>Customer conversations, connected.</small>
                        </span>
                    </Link>
                    <div className="workspace-switch">
                        <span className="workspace-initial">
                            {companyName.charAt(0)}
                        </span>
                        <div>
                            {companyName}
                            <small>{labels[role]}</small>
                        </div>
                        <Icon name="lock" />
                    </div>
                    <div className="section-title">WORKSPACE</div>
                    <nav>
                        {navigation[role].map(([href, label, icon]) => {
                            const active =
                                pathname === href ||
                                pathname.startsWith(`${href}/`);
                            return (
                                <Link
                                    key={href}
                                    href={href}
                                    className={`nav-item ${active ? "active" : ""}`}
                                    aria-current={active ? "page" : undefined}
                                >
                                    <Icon name={icon} />
                                    {label}
                                    {active && (
                                        <span className="nav-active-dot" />
                                    )}
                                </Link>
                            );
                        })}
                    </nav>
                    {role === "agent" && (
                        <>
                            <button
                                className="section-title sites-toggle"
                                onClick={() => setSitesOpen(!sitesOpen)}
                                aria-controls="chatsDropdown"
                                aria-expanded={sitesOpen}
                            >
                                CONNECTED WEBSITES <Icon name="chevron-down" />
                            </button>
                            <div
                                id="chatsDropdown"
                                className={`nav-submenu ${sitesOpen ? "show" : ""}`}
                            >
                                <div id="sites-list">
                                    {agentSites
                                        .slice(
                                            (currentSitePage - 1) * 7,
                                            currentSitePage * 7,
                                        )
                                        .map((site) => (
                                            <Link
                                                className={`nav-subitem nav-item ${String(site.id) === siteId ? "active" : ""}`}
                                                key={site.id}
                                                href={`/agent/chats?site=${site.id}`}
                                            >
                                                <Icon name="globe" />
                                                <span>{site.domain}</span>
                                                <span
                                                    className="chat-counter"
                                                    id={`counter-site-${site.id}`}
                                                >
                                                    {site.unread_count}
                                                </span>
                                            </Link>
                                        ))}
                                    {!agentSites.length && (
                                        <p className="sidebar-empty">
                                            Your connected websites will appear
                                            here.
                                        </p>
                                    )}
                                </div>
                                {sitePages > 1 && (
                                    <div className="site-pagination">
                                        <button
                                            className="sp-btn"
                                            disabled={currentSitePage === 1}
                                            onClick={() =>
                                                setSitePage(currentSitePage - 1)
                                            }
                                            aria-label="Previous websites"
                                        >
                                            <Icon name="chevron-left" />
                                        </button>
                                        <span>
                                            {currentSitePage} / {sitePages}
                                        </span>
                                        <button
                                            className="sp-btn"
                                            disabled={
                                                currentSitePage === sitePages
                                            }
                                            onClick={() =>
                                                setSitePage(currentSitePage + 1)
                                            }
                                            aria-label="Next websites"
                                        >
                                            <Icon name="chevron-right" />
                                        </button>
                                    </div>
                                )}
                            </div>
                        </>
                    )}
                    <div className="sidebar-footer">
                        <div className="sidebar-note">
                            <Icon name="headset" />
                            <strong>Good conversations start here.</strong>
                            <p>
                                A little care makes every customer feel heard.
                            </p>
                        </div>
                        <Link
                            href={`/${role}/logout`}
                            method="post"
                            as="button"
                            className="btn-logout"
                        >
                            <Icon name="arrow-right-from-bracket" /> Sign out
                        </Link>
                        <div className="sidebar-version">
                            Ezead workspace <span>v2.0</span>
                        </div>
                    </div>
                </aside>
                <main id="main-content" className="main">
                    {flash?.success && (
                        <div className="alert alert-success" role="status">
                            {flash.success}
                        </div>
                    )}
                    {flash?.error && (
                        <div className="alert alert-danger" role="alert">
                            {flash.error}
                        </div>
                    )}
                    {children}
                </main>
            </div>
        </>
    );
}
