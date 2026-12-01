import { Link, useForm } from "@inertiajs/react";
import { Field, FormActions, Icon, PageHeader } from "../../../Components/UI";

export default function AgentForm() {
    const form = useForm({ name: "", email: "", password: "" });
    const submit = (event) => {
        event.preventDefault();
        form.post("/company/agents", {
            onSuccess: (page) => {
                if (page.props.flash?.success) form.reset();
            },
            onFinish: () => form.reset("password"),
        });
    };
    return (
        <>
            <PageHeader
                title="Invite a team member"
                eyebrow="PEOPLE / NEW TEAM MEMBER"
                description="Give your support team a place to do their best work."
            >
                <Link className="btn btn-ghost" href="/company/agents">
                    <Icon name="arrow-left" />
                    Back
                </Link>
            </PageHeader>
            <div className="panel form-card p-4">
                <div className="form-intro">
                    <h2>Member details</h2>
                    <p>
                        Create credentials for your new support team member.
                        They will receive an email with their login details.
                    </p>
                </div>
                <form onSubmit={submit}>
                    <Field name="name" label="Name" form={form} required />
                    <Field
                        name="email"
                        label="Email address"
                        type="email"
                        form={form}
                        required
                    />
                    <Field
                        name="password"
                        label="Password"
                        type="password"
                        form={form}
                        required
                        minLength={6}
                        autoComplete="new-password"
                    />
                    <FormActions
                        form={form}
                        cancel="/company/agents"
                        label="Create team member"
                    />
                </form>
            </div>
        </>
    );
}
