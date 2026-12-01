import { Head, Link } from "@inertiajs/react";
import { useEffect, useMemo, useState } from "react";

export function Icon({ name, ...props }) {
    return (
        <i className={`fa-solid fa-${name}`} aria-hidden="true" {...props} />
    );
}
export function PageHeader({ title, eyebrow, description, children }) {
    return (
        <>
            <Head title={title} />
            <div className="page-header">
                <div>
                    <span className="eyebrow">{eyebrow}</span>
                    <h1>{title}</h1>
                    {description && <p>{description}</p>}
                </div>
                {children}
            </div>
        </>
    );
}
export function Badge({ status }) {
    const tone = ["open", "active", "human"].includes(status)
        ? "success"
        : status === "inactive"
          ? "danger"
          : "secondary";
    return (
        <span className={`badge bg-${tone}`}>
            {String(status || "—").replace(/^./, (c) => c.toUpperCase())}
        </span>
    );
}
export function Field({
    name,
    label,
    form,
    type = "text",
    hint,
    children,
    ...props
}) {
    return (
        <div className="mb-3">
            <label htmlFor={name}>{label}</label>
            {children || (
                <input
                    id={name}
                    name={name}
                    type={type}
                    className={`form-control ${form.errors[name] ? "is-invalid" : ""}`}
                    value={form.data[name] ?? ""}
                    onChange={(e) => form.setData(name, e.target.value)}
                    aria-invalid={!!form.errors[name]}
                    aria-describedby={
                        form.errors[name] ? `${name}-error` : undefined
                    }
                    {...props}
                />
            )}
            {form.errors[name] && (
                <div
                    id={`${name}-error`}
                    className="invalid-feedback d-block"
                    role="alert"
                >
                    {form.errors[name]}
                </div>
            )}
            {hint && <div className="form-hint">{hint}</div>}
        </div>
    );
}
export function FormActions({ form, cancel, label = "Save changes" }) {
    return (
        <div className="form-actions">
            <button className="btn btn-neon" disabled={form.processing}>
                {form.processing ? "Saving…" : label}
            </button>
            <Link className="btn btn-ghost" href={cancel}>
                Cancel
            </Link>
        </div>
    );
}
export function EmptyState({
    title = "Nothing here yet",
    description,
    icon = "comments",
}) {
    return (
        <div className="empty-state">
            <Icon name={icon} />
            <strong>{title}</strong>
            <p>{description}</p>
        </div>
    );
}
export function Person({ name = "Website visitor", email }) {
    return (
        <div className="person-cell">
            <span className="person-avatar">{name?.charAt(0) || "?"}</span>
            <div>
                <strong>{name || "Website visitor"}</strong>
                {email && <small className="text-muted">{email}</small>}
            </div>
        </div>
    );
}
export function DataTable({
    items,
    columns,
    searchText,
    emptyTitle,
    emptyDescription,
    pageSize = 10,
    children,
    serverPagination,
}) {
    const [query, setQuery] = useState("");
    const [page, setPage] = useState(1);
    const filtered = useMemo(
        () =>
            items.filter((item) =>
                searchText(item).toLowerCase().includes(query.toLowerCase()),
            ),
        [items, query, searchText],
    );
    const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
    const current = Math.min(page, pages);
    useEffect(() => {
        setPage(1);
    }, [query]);
    const visible = filtered.slice(
        (current - 1) * pageSize,
        current * pageSize,
    );
    return (
        <>
            <div className="toolbar">
                {children || (
                    <span className="text-muted small">
                        {items.length}{" "}
                        {items.length === 1 ? "record" : "records"}
                    </span>
                )}
                <div className="search-field">
                    <Icon name="magnifying-glass" />
                    <input
                        aria-label="Search records"
                        type="search"
                        className="form-control"
                        placeholder={
                            serverPagination ? "Search this page…" : "Search…"
                        }
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                </div>
            </div>
            <div className="panel">
                <div className="table-responsive">
                    <table className="table table-hover align-middle">
                        <thead>
                            <tr>
                                {columns.map((column, i) => (
                                    <th
                                        key={i}
                                        className={
                                            column.align
                                                ? `text-${column.align}`
                                                : undefined
                                        }
                                    >
                                        {column.label}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {visible.map((item) => (
                                <tr key={item.id}>
                                    {columns.map((column, i) => (
                                        <td
                                            key={i}
                                            className={
                                                column.align
                                                    ? `text-${column.align}`
                                                    : undefined
                                            }
                                        >
                                            {column.render(item)}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                            {!visible.length && (
                                <tr>
                                    <td colSpan={columns.length}>
                                        <EmptyState
                                            title={
                                                query
                                                    ? "No matching results"
                                                    : emptyTitle
                                            }
                                            description={
                                                query
                                                    ? "Try a different search."
                                                    : emptyDescription
                                            }
                                        />
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
                {pages > 1 && (
                    <div className="table-pagination">
                        <button
                            className="tp-btn"
                            disabled={current <= 1}
                            onClick={() => setPage(current - 1)}
                            aria-label="Previous page"
                        >
                            <Icon name="chevron-left" />
                        </button>
                        <span aria-live="polite">
                            {current} / {pages}
                        </span>
                        <button
                            className="tp-btn"
                            disabled={current >= pages}
                            onClick={() => setPage(current + 1)}
                            aria-label="Next page"
                        >
                            <Icon name="chevron-right" />
                        </button>
                    </div>
                )}
                {query && (
                    <div className="table-caption" role="status">
                        {filtered.length} matching results
                    </div>
                )}
                {serverPagination}
            </div>
        </>
    );
}
export function Pagination({ links }) {
    if (links.length <= 3) return null;
    return (
        <nav className="inertia-pagination" aria-label="Pagination">
            {links.map((link, index) =>
                link.url ? (
                    <Link
                        key={index}
                        href={link.url}
                        className={`btn btn-sm ${link.active ? "btn-neon" : "btn-ghost"}`}
                        preserveScroll
                        aria-current={link.active ? "page" : undefined}
                    >
                        {link.label
                            .replace(/&laquo;/g, "«")
                            .replace(/&raquo;/g, "»")}
                    </Link>
                ) : (
                    <span
                        className="btn btn-sm text-muted"
                        key={index}
                        aria-disabled="true"
                    >
                        {link.label
                            .replace(/&laquo;/g, "«")
                            .replace(/&raquo;/g, "»")}
                    </span>
                ),
            )}
        </nav>
    );
}
