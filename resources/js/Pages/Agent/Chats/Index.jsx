import { Link } from "@inertiajs/react";
import { Badge, DataTable, PageHeader, Person } from "../../../Components/UI";

const activity = (chat) =>
    new Date(chat.messages.at(-1)?.created_at || chat.created_at);
export default function Inbox({ conversations, status, totalUnread, site }) {
    const tabUrl = (value) =>
        `/agent/chats?${new URLSearchParams({ ...(site ? { site: site.id } : {}), status: value })}`;
    return (
        <>
            <PageHeader
                title="Conversation inbox"
                eyebrow="SUPPORT WORKSPACE"
                description={`${site?.domain || "All websites"} · Be there when your customers need you.`}
            >
                <div className="conversation-status">
                    <span className="text-muted small">Unread messages</span>
                    <span className="badge bg-warning" id="global-unread">
                        {totalUnread}
                    </span>
                </div>
            </PageHeader>
            <DataTable
                items={conversations}
                pageSize={8}
                searchText={(chat) =>
                    `${chat.visitor_name || ""} ${chat.visitor_email || ""} ${chat.messages.at(-1)?.message || ""} ${chat.id}`
                }
                emptyTitle="Your inbox is clear"
                emptyDescription="New customer conversations will appear here."
                columns={[
                    {
                        label: "Last activity",
                        render: (chat) => (
                            <>
                                <strong>
                                    {activity(chat).toLocaleDateString(
                                        undefined,
                                        { month: "short", day: "numeric" },
                                    )}
                                </strong>
                                <br />
                                <small className="text-muted">
                                    {activity(chat).toLocaleTimeString([], {
                                        hour: "2-digit",
                                        minute: "2-digit",
                                    })}
                                </small>
                            </>
                        ),
                    },
                    {
                        label: "Visitor",
                        render: (chat) => (
                            <Person
                                name={chat.visitor_name || "Website visitor"}
                                email={chat.visitor_email}
                            />
                        ),
                    },
                    {
                        label: "Last message",
                        render: (chat) => (
                            <span className="message-preview">
                                {chat.messages.at(-1)?.message ||
                                    "No messages yet"}
                            </span>
                        ),
                    },
                    {
                        label: "Status",
                        render: (chat) => <Badge status={chat.status} />,
                    },
                    {
                        label: "Unread",
                        align: "center",
                        render: (chat) =>
                            chat.unread_count ? (
                                <span className="badge bg-warning">
                                    {chat.unread_count}
                                </span>
                            ) : (
                                <span className="text-muted">0</span>
                            ),
                    },
                    {
                        label: "Actions",
                        align: "end",
                        render: (chat) => (
                            <Link
                                className="btn btn-neon btn-sm"
                                href={`/agent/chats/${chat.id}`}
                            >
                                Open
                            </Link>
                        ),
                    },
                ]}
            >
                <div className="filter-tabs">
                    <Link
                        className={`btn ${status === "open" ? "active" : ""}`}
                        href={tabUrl("open")}
                    >
                        Open conversations
                    </Link>
                    <Link
                        className={`btn ${status === "closed" ? "active" : ""}`}
                        href={tabUrl("closed")}
                    >
                        Resolved
                    </Link>
                </div>
            </DataTable>
        </>
    );
}
