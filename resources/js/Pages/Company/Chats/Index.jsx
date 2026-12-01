import { Badge, DataTable, PageHeader, Person } from "../../../Components/UI";

export default function Conversations({ conversations }) {
    return (
        <>
            <PageHeader
                title="Conversation history"
                eyebrow="CONVERSATIONS"
                description="A complete view of the conversations across your websites."
            />
            <DataTable
                items={conversations}
                searchText={(item) =>
                    `${item.id} ${item.visitor_name || ""} ${item.visitor_email || ""} ${item.status}`
                }
                emptyTitle="No conversations yet"
                emptyDescription="Conversations will appear as customers reach out through your widget."
                columns={[
                    { label: "Conversation", render: (item) => `#${item.id}` },
                    {
                        label: "Status",
                        render: (item) => <Badge status={item.status} />,
                    },
                    {
                        label: "Visitor",
                        render: (item) => (
                            <Person
                                name={item.visitor_name || "Website visitor"}
                                email={item.visitor_email}
                            />
                        ),
                    },
                ]}
            />
        </>
    );
}
