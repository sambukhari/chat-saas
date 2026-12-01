import { Link, router } from "@inertiajs/react";
import { DataTable, Icon, PageHeader, Person } from "../../../Components/UI";

export default function Agents({ agents }) {
    const remove = (agent) => {
        if (confirm(`Remove ${agent.name} from your support team?`))
            router.delete(`/company/agents/${agent.id}`);
    };
    return (
        <>
            <PageHeader
                title="Your support team"
                eyebrow="PEOPLE"
                description="Great customer experiences start with the right people."
            >
                <Link className="btn btn-neon" href="/company/agents/create">
                    <Icon name="plus" />
                    Invite team member
                </Link>
            </PageHeader>
            <DataTable
                items={agents}
                searchText={(item) => `${item.name} ${item.email}`}
                emptyTitle="Build your support team"
                emptyDescription="Invite a team member to start supporting customers together."
                columns={[
                    {
                        label: "Name",
                        render: (agent) => <Person name={agent.name} />,
                    },
                    { label: "Email", render: (agent) => agent.email },
                    {
                        label: "Actions",
                        align: "end",
                        render: (agent) => (
                            <button
                                className="btn btn-danger btn-sm"
                                onClick={() => remove(agent)}
                            >
                                Delete
                            </button>
                        ),
                    },
                ]}
            />
        </>
    );
}
