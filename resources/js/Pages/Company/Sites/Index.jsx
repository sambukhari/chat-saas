import { Link, router } from "@inertiajs/react";
import { useRef, useState, useEffect } from "react";
import { DataTable, Icon, PageHeader } from "../../../Components/UI";

function InstallScript({ site }) {
    const [copied, setCopied] = useState(false);
    const [error, setError] = useState("");
    const timer = useRef();
    const script = `<script src="${location.origin}/widget/ezead-chat.js" data-widget-key="${site.widget_key}"></script>`;
    useEffect(() => () => clearTimeout(timer.current), []);
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(script);
            setCopied(true);
            setError("");
            clearTimeout(timer.current);
            timer.current = setTimeout(() => setCopied(false), 2000);
        } catch {
            setError("Select the script and copy it manually.");
        }
    };
    return (
        <div className="copy-script">
            <textarea
                className="form-control"
                rows={2}
                readOnly
                value={script}
                aria-label={`Installation script for ${site.domain}`}
            />
            <button className="btn btn-ghost btn-sm mt-2" onClick={copy}>
                <Icon name={copied ? "check" : "copy"} />
                {copied ? "Copied!" : "Copy script"}
            </button>
            {error && (
                <p className="form-hint" role="status">
                    {error}
                </p>
            )}
        </div>
    );
}
export default function Sites({ sites }) {
    const remove = (site) => {
        if (confirm(`Delete ${site.domain}?`))
            router.delete(`/company/sites/${site.id}`);
    };
    return (
        <>
            <PageHeader
                title="Connected websites"
                eyebrow="CHANNELS"
                description="Bring your customer conversations into one workspace."
            >
                <Link className="btn btn-neon" href="/company/sites/create">
                    <Icon name="plus" />
                    Connect website
                </Link>
            </PageHeader>
            <DataTable
                items={sites}
                searchText={(site) => `${site.domain} ${site.widget_key}`}
                emptyTitle="Your next connection starts here"
                emptyDescription="Connect a website to start chatting with customers."
                columns={[
                    {
                        label: "Domain",
                        render: (site) => (
                            <strong>
                                <Icon name="globe" /> {site.domain}
                            </strong>
                        ),
                    },
                    {
                        label: "Widget key",
                        render: (site) => (
                            <code
                                className="widget-key"
                                title={site.widget_key}
                            >
                                {site.widget_key}
                            </code>
                        ),
                    },
                    {
                        label: "Installation script",
                        render: (site) => <InstallScript site={site} />,
                    },
                    {
                        label: "Actions",
                        align: "end",
                        render: (site) => (
                            <button
                                className="btn btn-danger btn-sm"
                                onClick={() => remove(site)}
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
