import { Link, useForm } from "@inertiajs/react";
import { Field, FormActions, Icon, PageHeader } from "../../../Components/UI";

export default function SiteForm() {
    const form = useForm({ domain: "" });
    return (
        <>
            <PageHeader
                title="Connect a website"
                eyebrow="CHANNELS / NEW WEBSITE"
                description="Add your domain, then install the widget to start welcoming customers."
            >
                <Link className="btn btn-ghost" href="/company/sites">
                    <Icon name="arrow-left" />
                    Back
                </Link>
            </PageHeader>
            <div className="panel form-card p-4">
                <div className="form-intro">
                    <h2>Website details</h2>
                    <p>
                        Use the domain where your customers will see the chat
                        widget.
                    </p>
                </div>
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        form.post("/company/sites");
                    }}
                >
                    <Field
                        name="domain"
                        label="Domain"
                        placeholder="example.com"
                        hint="Enter the domain without https:// or a trailing path."
                        required
                        form={form}
                    />
                    <FormActions
                        form={form}
                        cancel="/company/sites"
                        label="Connect website"
                    />
                </form>
            </div>
        </>
    );
}
