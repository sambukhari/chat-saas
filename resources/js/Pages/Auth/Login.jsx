import workspaceStyles from "../../../css/workspace.css?raw";
import { Head, Link, useForm } from "@inertiajs/react";
import { useState } from "react";
import { Field, Icon } from "../../Components/UI";

export default function Login({ role }) {
    const form = useForm({ email: "", password: "", remember: false });
    const [visible, setVisible] = useState(false);
    const label = role.charAt(0).toUpperCase() + role.slice(1);
    const submit = (event) => {
        event.preventDefault();
        form.post(`/${role}/login`, { onFinish: () => form.reset("password") });
    };
    return (
        <div className="login-shell">
            <style>{workspaceStyles}</style>
            <Head title={`${label} Login`} />
            <section className="login-card">
                <Link className="login-brand" href="/">
                    <span className="brand-icon">
                        <Icon name="comment-dots" />
                    </span>
                    ezead<span className="brand-ai">AI</span>
                </Link>
                <h1>{label} Console</h1>
                <p>
                    Sign in to your{" "}
                    {role === "admin"
                        ? "platform"
                        : role === "company"
                          ? "company"
                          : "support"}{" "}
                    workspace.
                </p>
                <form onSubmit={submit}>
                    <Field
                        name="email"
                        label="Email address"
                        type="email"
                        autoComplete="username"
                        required
                        form={form}
                        autoFocus
                        placeholder={`${role}@company.com`}
                    />
                    <Field name="password" label="Password" form={form}>
                        <div className="password-field">
                            <input
                                id="password"
                                name="password"
                                type={visible ? "text" : "password"}
                                value={form.data.password}
                                onChange={(e) =>
                                    form.setData("password", e.target.value)
                                }
                                className="form-control"
                                autoComplete="current-password"
                                required
                                aria-invalid={!!form.errors.password}
                            />
                            <button
                                type="button"
                                aria-label={
                                    visible ? "Hide password" : "Show password"
                                }
                                onClick={() => setVisible(!visible)}
                            >
                                <Icon name={visible ? "eye-slash" : "eye"} />
                            </button>
                        </div>
                    </Field>
                    <label className="login-remember">
                        <input
                            type="checkbox"
                            name="remember"
                            checked={form.data.remember}
                            onChange={(e) =>
                                form.setData("remember", e.target.checked)
                            }
                        />{" "}
                        Keep me signed in
                    </label>
                    <button
                        className="btn btn-neon w-100"
                        disabled={form.processing}
                    >
                        {form.processing ? "Signing in…" : "Sign in"}
                        <Icon name="arrow-right" />
                    </button>
                </form>
                <div className="portal-switch">
                    <p>SWITCH PORTAL</p>
                    <div>
                        {["admin", "company", "agent"]
                            .filter((item) => item !== role)
                            .map((item) => (
                                <Link
                                    key={item}
                                    className="btn btn-ghost btn-sm"
                                    href={`/${item}/login`}
                                >
                                    {item.charAt(0).toUpperCase() +
                                        item.slice(1)}{" "}
                                    login
                                </Link>
                            ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
