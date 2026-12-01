import { Link, router } from "@inertiajs/react";
import {
    Badge,
    DataTable,
    Icon,
    PageHeader,
    Pagination,
    Person,
} from "../../../Components/UI";

export default function Companies({ companies }) {
    const remove = (company) => {
        if (
            confirm(
                `Delete ${company.name}? This also removes its team, websites, and conversations.`,
            )
        )
            router.delete(`/admin/companies/${company.id}`);
    };
    return (
        <>
            <PageHeader
                title="Companies"
                eyebrow="PLATFORM MANAGEMENT"
                description="Manage the teams and businesses on your platform."
            >
                <Link className="btn btn-neon" href="/admin/companies/create">
                    <Icon name="plus" />
                    Add company
                </Link>
            </PageHeader>
            <DataTable
                items={companies.data}
                searchText={(item) => `${item.name} ${item.email} ${item.plan}`}
                emptyTitle="No companies yet"
                emptyDescription="Add your first company to get started."
                serverPagination={<Pagination links={companies.links} />}
                columns={[
                    {
                        label: "Company",
                        render: (item) => <Person name={item.name} />,
                    },
                    { label: "Email", render: (item) => item.email },
                    {
                        label: "Plan",
                        render: (item) => (
                            <span className="badge badge-soft">
                                {item.plan}
                            </span>
                        ),
                    },
                    {
                        label: "Status",
                        render: (item) => (
                            <Badge
                                status={item.is_active ? "active" : "inactive"}
                            />
                        ),
                    },
                    {
                        label: "Actions",
                        align: "end",
                        render: (item) => (
                            <div className="d-flex gap-2 justify-content-end">
                                <Link
                                    className="btn btn-ghost btn-sm"
                                    href={`/admin/companies/${item.id}/edit`}
                                >
                                    Edit
                                </Link>
                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() => remove(item)}
                                >
                                    Delete
                                </button>
                            </div>
                        ),
                    },
                ]}
            />
        </>
    );
}
