import { Link, usePage } from "@inertiajs/react";
import { Icon, PageHeader } from "../Components/UI";

export default function Dashboard(props) {
    const { auth } = usePage().props;
    const role = auth.role;
    const config = {
        admin: {
            title: "Platform overview",
            description:
                "A clear view of your platform. A better experience for every company.",
            action: ["Add company", "/admin/companies/create"],
            metrics: [
                [
                    "Companies",
                    props.companiesCount,
                    "Across your platform",
                    "building",
                    "",
                ],
                [
                    "Active companies",
                    props.activeCompanies,
                    "Ready to support customers",
                    "circle-check",
                    "blue",
                ],
                [
                    "Support agents",
                    props.agentsCount,
                    "Across all companies",
                    "user-group",
                    "amber",
                ],
            ],
            actions: [
                [
                    "Manage companies",
                    "View accounts, update details, and manage access.",
                    "/admin/companies",
                    "building",
                ],
                [
                    "Grow your platform",
                    "Create a company and choose the right plan.",
                    "/admin/companies/create",
                    "plus",
                ],
            ],
            steps: [
                "Create a company workspace.",
                "Choose a plan that fits their team.",
                "Help their team deliver a great experience.",
            ],
            hero: "A home for every customer conversation.",
            heroText:
                "Give your companies the tools to build stronger customer relationships. Start with a workspace, then let their teams take it from there.",
            heroAction: ["Manage companies", "/admin/companies"],
        },
        company: {
            title: "Your support, in focus",
            description:
                "Keep your team connected and every customer conversation moving.",
            action: ["View conversations", "/company/chats"],
            metrics: [
                [
                    "Open conversations",
                    props.openConversations,
                    "Waiting for a great response",
                    "comments",
                    "",
                ],
                [
                    "Resolved conversations",
                    props.closedConversations,
                    "Conversations completed",
                    "circle-check",
                    "blue",
                ],
                [
                    "Team members",
                    props.teamCount,
                    "People behind your support",
                    "user-group",
                    "amber",
                ],
            ],
            actions: [
                [
                    "Conversation history",
                    "See the conversations happening across your websites.",
                    "/company/chats",
                    "comments",
                ],
                [
                    "Connected websites",
                    "Manage your sites and install your chat widget.",
                    "/company/sites",
                    "globe",
                ],
                [
                    "Your support team",
                    "Invite agents and manage your team.",
                    "/company/agents",
                    "user-group",
                ],
            ],
            steps: [
                "Connect your website and install the widget.",
                "Invite the people who support your customers.",
                "Follow conversations and keep improving.",
            ],
            hero: "Great support starts with a connected team.",
            heroText:
                "Connect your website, invite your team, and make it easy for customers to reach you. Your workspace brings it all together.",
            heroAction: ["Connect a website", "/company/sites/create"],
        },
        agent: {
            title: "Ready for a great conversation?",
            description:
                "Your support workspace. Pick up a conversation and make someone’s day.",
            action: ["Open inbox", "/agent/chats"],
            metrics: [
                [
                    "Assigned to you",
                    props.myOpen,
                    "Your open conversations",
                    "user-check",
                    "",
                ],
                [
                    "Waiting for an agent",
                    props.unassignedOpen,
                    "Ready for a human touch",
                    "inbox",
                    "amber",
                ],
                [
                    "Connected websites",
                    props.sitesCount,
                    "Your company’s support channels",
                    "globe",
                    "blue",
                ],
            ],
            actions: [
                [
                    "Open your inbox",
                    "Find conversations and help customers in real time.",
                    "/agent/chats",
                    "inbox",
                ],
                [
                    "Resolved conversations",
                    "Look back at completed conversations.",
                    "/agent/chats?status=closed",
                    "circle-check",
                ],
            ],
            steps: [
                "Choose an open conversation in your inbox.",
                "Join the chat to take ownership and reply.",
                "Leave a clear, helpful answer for the customer.",
            ],
            hero: "A thoughtful reply goes a long way.",
            heroText:
                "Read the conversation, understand what matters, and give every customer a clear next step. You have everything you need in your inbox.",
            heroAction: ["Find a conversation", "/agent/chats"],
        },
    }[role];
    return (
        <>
            <PageHeader
                title={config.title}
                eyebrow={`${role.toUpperCase()} WORKSPACE`}
                description={config.description}
            >
                <Link className="btn btn-neon" href={config.action[1]}>
                    <Icon name={role === "admin" ? "plus" : "arrow-right"} />
                    {config.action[0]}
                </Link>
            </PageHeader>
            <div className="metric-grid">
                {config.metrics.map(([label, value, caption, icon, color]) => (
                    <div className="metric-card" key={label}>
                        <div className="metric-top">
                            <span>{label}</span>
                            <span className={`metric-icon ${color}`}>
                                <Icon name={icon} />
                            </span>
                        </div>
                        <div className="metric-value">{value ?? 0}</div>
                        <div className="metric-caption">
                            <span className="dot" />
                            {caption}
                        </div>
                    </div>
                ))}
            </div>
            <div className="dashboard-grid">
                <div>
                    <section className="panel">
                        <div className="panel-heading">
                            <div>
                                <h2>Your workspace, at a glance</h2>
                                <p>
                                    Everything you need to keep things moving.
                                </p>
                            </div>
                            <Icon name="arrow-up-right-dots" />
                        </div>
                        {config.actions.map(
                            ([label, description, href, icon]) => (
                                <Link
                                    key={href}
                                    className="quick-action"
                                    href={href}
                                >
                                    <span className="action-icon">
                                        <Icon name={icon} />
                                    </span>
                                    <span>
                                        <strong>{label}</strong>
                                        <small>{description}</small>
                                    </span>
                                    <Icon name="arrow-right" />
                                </Link>
                            ),
                        )}
                    </section>
                    <section className="panel mt-4">
                        <div className="panel-heading">
                            <div>
                                <h2>
                                    {role === "agent"
                                        ? "Every conversation, handled with care"
                                        : "A simple path to better support"}
                                </h2>
                                <p>
                                    A few small steps make a lasting difference.
                                </p>
                            </div>
                        </div>
                        <ol className="guide-list">
                            {config.steps.map((step, index) => (
                                <li key={step}>
                                    <span>{index + 1}</span>
                                    {step}
                                </li>
                            ))}
                        </ol>
                    </section>
                </div>
                <aside>
                    <div className="welcome-panel">
                        <div className="welcome-symbol">
                            <Icon name="seedling" />
                        </div>
                        <span className="eyebrow">
                            MAKE EVERY CONNECTION COUNT
                        </span>
                        <h2>{config.hero}</h2>
                        <p>{config.heroText}</p>
                        <Link
                            className="btn btn-neon"
                            href={config.heroAction[1]}
                        >
                            {config.heroAction[0]}
                            <Icon name="arrow-right" />
                        </Link>
                    </div>
                    <div className="dashboard-footnote">
                        <Icon name="shield-halved" /> Your workspace. Your
                        conversations. One place.
                    </div>
                </aside>
            </div>
        </>
    );
}
