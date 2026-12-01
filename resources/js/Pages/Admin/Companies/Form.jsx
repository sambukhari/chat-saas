import { Link, useForm } from "@inertiajs/react";
import { Field, FormActions, Icon, PageHeader } from "../../../Components/UI";

export default function CompanyForm({ company }) {
    const editing = !!company;
    const form = useForm({
        name: company?.name || "",
        email: company?.email || "",
        password: "",
        plan: company?.plan || "free",
        is_active: Boolean(company?.is_active ?? true),
    });
    const submit = (event) => {
        event.preventDefault();
        if (editing) form.put(`/admin/companies/${company.id}`);
        else
            form.post("/admin/companies", {
                onFinish: () => form.reset("password"),
            });
    };
    const remove = () => {
        if (
            confirm(
                "Delete this company and all its agents, sites, and conversations?",
            )
        )
            form.delete(`/admin/companies/${company.id}`);
    };
    return (
        <>
            <PageHeader
                title={editing ? "Company settings" : "Create a company"}
                eyebrow={
                    editing
                        ? "COMPANIES / WORKSPACE DETAILS"
                        : "COMPANIES / NEW WORKSPACE"
                }
                description={
                    editing
                        ? "Manage company details, access, and subscription plan."
                        : "Set up a dedicated workspace for a new company."
                }
            >
                <Link className="btn btn-ghost" href="/admin/companies">
                    <Icon name="arrow-left" />
                    Back
                </Link>
            </PageHeader>
            <div className="panel form-card p-4">
                <form onSubmit={submit}>
                    <div className="row g-3">
                        <div className="col-md-6">
                            <Field
                                name="name"
                                label="Company name"
                                form={form}
                                required
                            />
                        </div>
                        <div className="col-md-6">
                            <Field
                                name="email"
                                label="Email address"
                                type="email"
                                form={form}
                                required
                            />
                        </div>
                        {!editing && (
                            <div className="col-md-6">
                                <Field
                                    name="password"
                                    label="Password"
                                    type="password"
                                    form={form}
                                    required
                                    minLength={6}
                                    autoComplete="new-password"
                                />
                            </div>
                        )}
                        <div className="col-md-6">
                            <Field
                                name="plan"
                                label="Subscription plan"
                                form={form}
                            >
                                <select
                                    id="plan"
                                    name="plan"
                                    value={form.data.plan}
                                    onChange={(e) =>
                                        form.setData("plan", e.target.value)
                                    }
                                    className="form-select"
                                >
                                    {["free", "pro", "enterprise"].map(
                                        (plan) => (
                                            <option key={plan} value={plan}>
                                                {plan.charAt(0).toUpperCase() +
                                                    plan.slice(1)}
                                            </option>
                                        ),
                                    )}
                                </select>
                            </Field>
                        </div>
                        {editing && (
                            <div className="col-md-6">
                                <label
                                    htmlFor="is_active"
                                    className="d-flex gap-2 align-items-center mt-4"
                                >
                                    <input
                                        type="checkbox"
                                        name="is_active"
                                        id="is_active"
                                        checked={form.data.is_active}
                                        onChange={(e) =>
                                            form.setData(
                                                "is_active",
                                                e.target.checked,
                                            )
                                        }
                                    />{" "}
                                    Company active
                                </label>
                                <p className="form-hint">
                                    Disable to block company login.
                                </p>
                            </div>
                        )}
                    </div>
                    <FormActions
                        form={form}
                        cancel="/admin/companies"
                        label={editing ? "Save changes" : "Create company"}
                    />
                </form>
                {editing && (
                    <button
                        className="btn btn-danger mt-4"
                        type="button"
                        onClick={remove}
                        disabled={form.processing}
                    >
                        Delete company
                    </button>
                )}
            </div>
        </>
    );
}
