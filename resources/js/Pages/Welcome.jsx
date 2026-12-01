import { Head, Link } from "@inertiajs/react";
import { useEffect, useRef } from "react";
import Swiper from "swiper";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import landingStyles from "../../css/landing.css?raw";
import DemoChat from "../Components/DemoChat";
import setupLanding from "../landing";

export default function Welcome() {
    const root = useRef(null);
    useEffect(
        () => setupLanding(root.current, Swiper, [Navigation, Pagination]),
        [],
    );
    return (
        <div ref={root} className="landing-page">
            <Head title="AI-Powered Customer Support" />
            <style>{landingStyles}</style>

            <header className="light_header">
                <div className="container">
                    <div className="light_nav">
                        <div className="light_brand">
                            <Link href="/" className="light_logo">
                                <img
                                    src="https://eze.pics/ezead-chat-images/logo2.png"
                                    width="224"
                                    height="63"
                                    loading="eager"
                                    alt="Logo"
                                />
                            </Link>
                        </div>

                        <nav className="light_nav_links">
                            <a href="#features">
                                <span className="dot" aria-hidden="true"></span>
                                Features
                            </a>
                            <a href="#pricing">
                                <span className="dot" aria-hidden="true"></span>{" "}
                                Pricing
                            </a>
                            <Link href="/company/login">
                                <span className="dot" aria-hidden="true"></span>{" "}
                                Company Login
                            </Link>
                            <Link href="/admin/login">
                                <span className="dot" aria-hidden="true"></span>{" "}
                                Admin Login
                            </Link>
                            <Link href="/agent/login">
                                <span className="dot" aria-hidden="true"></span>{" "}
                                Agent Login
                            </Link>
                            <a
                                href="#get-started"
                                className="light_btn_primary"
                            >
                                <span className="dot" aria-hidden="true"></span>
                                Get Started
                            </a>
                        </nav>

                        <button
                            className="light_toggle"
                            id="light_openSidebar"
                            aria-label="Open Sidebar"
                        >
                            <i className="fa-solid fa-bars"></i>
                        </button>
                    </div>
                </div>

                <aside className="light_sidebar" id="light_sidebar">
                    <div className="light_sidebar_top">
                        <img
                            src="https://eze.pics/ezead-chat-images/logo2.png"
                            width="224"
                            height="63"
                            loading="eager"
                            alt="Logo"
                        />
                        <button
                            id="light_closeSidebar"
                            aria-label="Close Sidebar"
                        >
                            <i className="fa-solid fa-xmark"></i>
                        </button>
                    </div>
                    <nav className="light_sidebar_links">
                        <a href="#features">
                            <span className="dot" aria-hidden="true"></span>{" "}
                            Features
                        </a>
                        <a href="#pricing">
                            <span className="dot" aria-hidden="true"></span>{" "}
                            Pricing
                        </a>
                        <Link href="/company/login">
                            <span className="dot" aria-hidden="true"></span>{" "}
                            Company Login
                        </Link>
                        <Link href="/admin/login">
                            <span className="dot" aria-hidden="true"></span>{" "}
                            Admin Login
                        </Link>
                        <Link href="/agent/login">
                            <span className="dot" aria-hidden="true"></span>{" "}
                            Agent Login
                        </Link>
                        <a href="#get-started" className="light_btn_primary">
                            <span className="dot" aria-hidden="true"></span> Get
                            Started
                        </a>
                    </nav>
                </aside>

                <div className="light_overlay" id="light_overlay"></div>
            </header>
            <main id="LandMark">
                <section className="hero">
                    <div className="blur1 blurry"></div>
                    <div className="blur2 blurry"></div>
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-7">
                                <div className="saas">
                                    <div className="kicker">
                                        <span className="pill">
                                            <i className="fa-solid fa-robot"></i>{" "}
                                            AI + Human Hybrid
                                        </span>
                                        <span className="instant">
                                            <i className="fa-solid fa-circle"></i>{" "}
                                            Instant replies • Smart routing •
                                            Analytics • Automation
                                        </span>
                                    </div>
                                    <h1>AI-Powered SaaS Support Chat System</h1>
                                    <p className="subhead">
                                        Deliver lightning-fast customer support
                                        with an AI Agent that resolves FAQs,
                                        triages requests, and escalates to the
                                        right human agent automatically—while
                                        admins get full analytics and control.
                                    </p>
                                    <ul className="feature_list">
                                        <li>
                                            <i className="fa-solid fa-circle"></i>{" "}
                                            Real-time chat + conversation
                                            history
                                        </li>
                                        <li>
                                            <i className="fa-solid fa-circle"></i>{" "}
                                            AI Agent with knowledge-base answers
                                        </li>
                                        <li>
                                            <i className="fa-solid fa-circle"></i>{" "}
                                            Role-based access (Company / Admin /
                                            Agent)
                                        </li>
                                    </ul>

                                    <div className="ctaRow" id="get-started">
                                        <a
                                            className="btn1"
                                            href="#roles"
                                            role="button"
                                            aria-label="Launch portals"
                                        >
                                            <span>Launch Portals</span>
                                            <span aria-hidden="true">
                                                <i className="fa-solid fa-arrow-right"></i>
                                            </span>
                                        </a>
                                        <button
                                            className="btn2"
                                            id="demoBtn"
                                            type="button"
                                        >
                                            Run Interactive Demo
                                        </button>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-5">
                                <div className="parentbox">
                                    <div className="blur3 blurry"></div>
                                    <DemoChat />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="explanatory" id="features">
                    <div className="container">
                        <div className="content">
                            <h2>Everything you built, made self-explanatory</h2>
                            <p>
                                A complete support platform: real-time chat, AI
                                automation, role dashboards, secure access, and
                                data-driven optimization, wrapped in an
                                interactive UI.
                            </p>
                        </div>
                        <div className="row">
                            <div className="col-lg-4 col-md-4 col-sm-6 col-6">
                                <div className="ai_box">
                                    <span className="icon">
                                        <i className="fa-solid fa-clock"></i>
                                    </span>
                                    <p className="title">Live Chat + History</p>
                                    <p>
                                        Real-time messaging, transcripts,
                                        internal notes, tags, and customer
                                        timeline built for fast resolution.
                                    </p>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-4 col-sm-6 col-6">
                                <div className="ai_box">
                                    <span className="icon">
                                        <i className="fa-solid fa-bolt"></i>
                                    </span>
                                    <p className="title">Enterprise Security</p>
                                    <p>
                                        Role-based permissions, audit-friendly
                                        actions, and safe-by-default design for
                                        SaaS multi-tenant usage.
                                    </p>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-4 col-sm-6 col-6">
                                <div className="ai_box">
                                    <span className="icon">
                                        <i className="fa-solid fa-gear"></i>
                                    </span>
                                    <p className="title">AI Agent Layer</p>
                                    <p>
                                        Instant answers, intent detection,
                                        knowledge-based responses, and smart
                                        escalation to human agents.
                                    </p>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-4 col-sm-6 col-6">
                                <div className="ai_box">
                                    <span className="icon">
                                        <i className="fa-solid fa-chart-column"></i>
                                    </span>
                                    <p className="title">Analytics Dashboard</p>
                                    <p>
                                        Measure CSAT, response time, AI
                                        resolution rate, agent performance, and
                                        conversation trends.
                                    </p>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-4 col-sm-6 col-6">
                                <div className="ai_box">
                                    <span className="icon">
                                        <i className="fa-solid fa-diagram-project"></i>
                                    </span>
                                    <p className="title">
                                        Automation Workflows
                                    </p>
                                    <p>
                                        Auto-assign, route by skill, trigger
                                        follow-ups, escalate rules, and
                                        integrate webhooks hands-free ops.
                                    </p>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-4 col-sm-6 col-6">
                                <div className="ai_box">
                                    <span className="icon">
                                        <i className="fa-brands fa-battle-net"></i>
                                    </span>
                                    <p className="title">Multi-Channel Ready</p>
                                    <p>
                                        Embed on websites, apps, portals, single
                                        unified inbox. Consistent branding +
                                        customizable widget.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="how_it_works" id="get-started">
                    <div className="container">
                        <div className="swiper howSwiper">
                            <div className="swiper-wrapper">
                                <div className="swiper-slide">
                                    <div className="how-grid">
                                        <div className="how-image">
                                            <img
                                                src="images/how1.png"
                                                width="500"
                                                height="333"
                                                loading="lazy"
                                                alt="AI Chat"
                                            />
                                        </div>
                                        <div className="how-content">
                                            <h2>How It Works</h2>
                                            <p className="sub">
                                                From first message to
                                                resolution—AI handles the first
                                                layer, humans handle the edge
                                                cases, and analytics improve
                                                everything.
                                            </p>
                                            <div className="step-box">
                                                <span className="step-num">
                                                    1
                                                </span>
                                                <div>
                                                    <h3>
                                                        Customer Initiates Chat
                                                    </h3>
                                                    <p>
                                                        Widget loads instantly
                                                        on your site/app.
                                                        Conversations start with
                                                        minimal friction.
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="step-box">
                                                <span className="step-num">
                                                    2
                                                </span>
                                                <div>
                                                    <h3>
                                                        AI Responds In Seconds
                                                    </h3>
                                                    <p>
                                                        AI answers FAQs,
                                                        collects structured
                                                        info, and detects intent
                                                        + urgency.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="swiper-slide">
                                    <div className="how-grid">
                                        <div className="how-image">
                                            <img
                                                src="images/how2.png"
                                                width="500"
                                                height="333"
                                                loading="lazy"
                                                alt="Human Support"
                                            />
                                        </div>
                                        <div className="how-content">
                                            <h2>Smart Escalation</h2>
                                            <p className="sub">
                                                When automation reaches limits,
                                                conversations move smoothly to
                                                human agents.
                                            </p>
                                            <div className="step-box">
                                                <span className="step-num">
                                                    3
                                                </span>
                                                <div>
                                                    <h3>Seamless Handoff</h3>
                                                    <p>
                                                        AI transfers chat with
                                                        full context so
                                                        customers never repeat
                                                        themselves.
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="step-box">
                                                <span className="step-num">
                                                    4
                                                </span>
                                                <div>
                                                    <h3>
                                                        Resolution &amp;
                                                        Insights
                                                    </h3>
                                                    <p>
                                                        Analytics capture
                                                        insights to continuously
                                                        improve support quality.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="swiper-button-prev">
                                <i className="fa-solid fa-chevron-left"></i>
                            </div>
                            <div className="swiper-button-next">
                                <i className="fa-solid fa-chevron-right"></i>
                            </div>

                            <div className="swiper-pagination"></div>
                        </div>
                    </div>
                </section>
                <section className="pricing" id="pricing">
                    <div className="container">
                        <div className="content">
                            <h2>Pricing</h2>
                            <p>
                                Dummy pricing you can replace later. Structured
                                for SaaS tiers (Starter → Pro → Enterprise).
                            </p>
                        </div>
                        <div className="wrapper">
                            <div className="box_wrapper">
                                <div className="card">
                                    <h3>Starter</h3>
                                    <div className="price">
                                        <h4>
                                            $29<sub>/Month</sub>
                                        </h4>
                                    </div>
                                    <ul>
                                        <li>
                                            <i className="fa-solid fa-check"></i>
                                            1 admin workspace
                                        </li>
                                        <li>
                                            <i className="fa-solid fa-check"></i>
                                            Up to 3 agents
                                        </li>
                                        <li>
                                            <i className="fa-solid fa-check"></i>
                                            Basic AI replies
                                        </li>
                                    </ul>
                                    <a href="#" className="btn">
                                        Get Started
                                    </a>
                                </div>
                            </div>
                            <div className="box_wrapper">
                                <div className="card">
                                    <div className="badge">Most popular ✦</div>
                                    <h3>Pro</h3>
                                    <div className="price">
                                        <h4>
                                            $79<sub>/Month</sub>
                                        </h4>
                                    </div>
                                    <ul>
                                        <li>
                                            <i className="fa-solid fa-check"></i>
                                            Multiple teams / inboxes
                                        </li>
                                        <li>
                                            <i className="fa-solid fa-check"></i>
                                            Up to 15 agents
                                        </li>
                                        <li>
                                            <i className="fa-solid fa-check"></i>
                                            Advanced AI training
                                        </li>
                                        <li>
                                            <i className="fa-solid fa-check"></i>
                                            Automation workflows
                                        </li>
                                        <li>
                                            <i className="fa-solid fa-check"></i>
                                            Priority support
                                        </li>
                                    </ul>
                                    <a href="#" className="btn">
                                        Get Started
                                    </a>
                                </div>
                            </div>
                            <div className="box_wrapper">
                                <div className="card">
                                    <h3>Enterprise</h3>
                                    <div className="price">
                                        <h4>
                                            $199<sub>/Month</sub>
                                        </h4>
                                    </div>
                                    <ul>
                                        <li>
                                            <i className="fa-solid fa-check"></i>
                                            Unlimited agents
                                        </li>
                                        <li>
                                            <i className="fa-solid fa-check"></i>
                                            Dedicated infrastructure
                                        </li>
                                        <li>
                                            <i className="fa-solid fa-check"></i>
                                            Custom AI model + policies
                                        </li>
                                    </ul>
                                    <a href="#" className="btn">
                                        Get Started
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="portals">
                    <div className="container">
                        <div className="content">
                            <h2>Portals</h2>
                            <p>
                                Three entry points (as you requested): Company
                                portal, Admin console, and Agent desk.
                            </p>
                        </div>
                        <div className="row g-4">
                            <div className="col-md-4">
                                <div className="portal_card">
                                    <figure>
                                        <img
                                            src="images/portal1.webp"
                                            alt="company image"
                                            loading="lazy"
                                        />
                                    </figure>
                                    <h3>Company</h3>
                                    <p>
                                        Manage organization profile, channels,
                                        team structure, branding, billing, and
                                        support policies.
                                    </p>
                                    <div className="btns">
                                        <a href="#">
                                            Open Company Portal{" "}
                                            <i className="fa-solid fa-arrow-right"></i>
                                        </a>
                                        <a href="#">
                                            View Features{" "}
                                            <i className="fa-solid fa-arrow-right"></i>
                                        </a>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4">
                                <div className="portal_card">
                                    <figure>
                                        <img
                                            src="images/portal2.webp"
                                            alt="admin image"
                                            loading="lazy"
                                        />
                                    </figure>
                                    <h3>Admin</h3>
                                    <p>
                                        Configure AI knowledge, routing rules,
                                        automation workflows, analytics, and
                                        compliance settings.
                                    </p>
                                    <div className="btns">
                                        <a href="#">
                                            Open Admin Console{" "}
                                            <i className="fa-solid fa-arrow-right"></i>
                                        </a>
                                        <a href="#">
                                            See Process{" "}
                                            <i className="fa-solid fa-arrow-right"></i>
                                        </a>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4">
                                <div className="portal_card">
                                    <figure>
                                        <img
                                            src="images/portal3.webp"
                                            alt="agent image"
                                            loading="lazy"
                                        />
                                    </figure>
                                    <h3>Agent</h3>
                                    <p>
                                        Manage organization profile, channels,
                                        team structure, branding, billing, and
                                        support policies.
                                    </p>
                                    <div className="btns">
                                        <a href="#">
                                            Open Agent Desk
                                            <i className="fa-solid fa-arrow-right"></i>
                                        </a>
                                        <a href="#">
                                            Try Agent Model{" "}
                                            <i className="fa-solid fa-arrow-right"></i>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="testimonials">
                    <div className="container">
                        <div className="tes_header">
                            <h2>
                                What people are saying about
                                <br />
                                Chatbot
                            </h2>
                            <p>
                                See why users love Chatbot, with over 100,000
                                reviews averaging 4.9 stars. Our chatbot
                                delivers satisfaction, reliability, and powerful
                                assistance that users trust worldwide. Discover
                                what makes Chatbot a top choice in AI
                                assistance!
                            </p>
                        </div>
                    </div>
                    <div className="marquee-wrapper">
                        <div className="marquee-row row-ltr">
                            <div className="marquee-track">
                                <div className="testimonial-card">
                                    <div className="card-top">
                                        <img
                                            src="images/tes1.png"
                                            width="49"
                                            height="49"
                                            loading="lazy"
                                            alt="Sarah K."
                                        />
                                        <div className="info">
                                            <h3>Sarah K.</h3>
                                            <div className="stars">
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="card-text">
                                        Free tool that generates dummy text
                                        containing a customizable set of words
                                        and phrases.
                                    </p>
                                </div>
                                <div className="testimonial-card">
                                    <div className="card-top">
                                        <img
                                            src="images/tes2.png"
                                            width="49"
                                            height="49"
                                            loading="lazy"
                                            alt="John Doe"
                                        />
                                        <div className="info">
                                            <h3>John Doe</h3>
                                            <div className="stars">
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="card-text">
                                        Free tool that generates dummy text
                                        containing a customizable set of phrases
                                        and data.
                                    </p>
                                </div>
                                <div className="testimonial-card">
                                    <div className="card-top">
                                        <img
                                            src="images/tes3.png"
                                            width="49"
                                            height="49"
                                            loading="lazy"
                                            alt="Mira Thompson"
                                        />
                                        <div className="info">
                                            <h3>Mira Thompson</h3>
                                            <div className="stars">
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-regular fa-star"></i>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="card-text">
                                        Free tool that generates dummy text
                                        containing a customizable set of data
                                        entries.
                                    </p>
                                </div>
                                <div className="testimonial-card">
                                    <div className="card-top">
                                        <img
                                            src="images/tes4.png"
                                            width="49"
                                            height="49"
                                            loading="lazy"
                                            alt="Robert Johnson"
                                        />
                                        <div className="info">
                                            <h3>Robert Johnson</h3>
                                            <div className="stars">
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="card-text">
                                        Free tool that generates dummy text
                                        containing a customizable set of content
                                        types.
                                    </p>
                                </div>
                                <div className="testimonial-card">
                                    <div className="card-top">
                                        <img
                                            src="images/tes5.png"
                                            width="49"
                                            height="49"
                                            loading="lazy"
                                            alt="Kim Jin"
                                        />
                                        <div className="info">
                                            <h3>Kim Jin</h3>
                                            <div className="stars">
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="card-text">
                                        Free tool that generates dummy text
                                        containing a customizable set of options
                                        and more.
                                    </p>
                                </div>
                                <div className="testimonial-card">
                                    <div className="card-top">
                                        <img
                                            src="images/tes1.png"
                                            width="49"
                                            height="49"
                                            loading="lazy"
                                            alt="Sarah K."
                                        />
                                        <div className="info">
                                            <h3>Sarah K.</h3>
                                            <div className="stars">
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="card-text">
                                        Free tool that generates dummy text
                                        containing a customizable set of words
                                        and phrases.
                                    </p>
                                </div>
                                <div className="testimonial-card">
                                    <div className="card-top">
                                        <img
                                            src="images/tes2.png"
                                            width="49"
                                            height="49"
                                            loading="lazy"
                                            alt="John Doe"
                                        />
                                        <div className="info">
                                            <h3>John Doe</h3>
                                            <div className="stars">
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="card-text">
                                        Free tool that generates dummy text
                                        containing a customizable set of phrases
                                        and data.
                                    </p>
                                </div>
                                <div className="testimonial-card">
                                    <div className="card-top">
                                        <img
                                            src="images/tes3.png"
                                            width="49"
                                            height="49"
                                            loading="lazy"
                                            alt="Mira Thompson"
                                        />
                                        <div className="info">
                                            <h3>Mira Thompson</h3>
                                            <div className="stars">
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-regular fa-star"></i>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="card-text">
                                        Free tool that generates dummy text
                                        containing a customizable set of data
                                        entries.
                                    </p>
                                </div>
                                <div className="testimonial-card">
                                    <div className="card-top">
                                        <img
                                            src="images/tes4.png"
                                            width="49"
                                            height="49"
                                            loading="lazy"
                                            alt="Robert Johnson"
                                        />
                                        <div className="info">
                                            <h3>Robert Johnson</h3>
                                            <div className="stars">
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="card-text">
                                        Free tool that generates dummy text
                                        containing a customizable set of content
                                        types.
                                    </p>
                                </div>
                                <div className="testimonial-card">
                                    <div className="card-top">
                                        <img
                                            src="images/tes5.png"
                                            width="49"
                                            height="49"
                                            loading="lazy"
                                            alt="Kim Jin"
                                        />
                                        <div className="info">
                                            <h3>Kim Jin</h3>
                                            <div className="stars">
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="card-text">
                                        Free tool that generates dummy text
                                        containing a customizable set of options
                                        and more.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="marquee-row row-rtl">
                            <div className="marquee-track">
                                <div className="testimonial-card">
                                    <div className="card-top">
                                        <img
                                            src="images/tes6.png"
                                            width="49"
                                            height="49"
                                            loading="lazy"
                                            alt="Nadia Abdullah"
                                        />
                                        <div className="info">
                                            <h3>Nadia Abdullah</h3>
                                            <div className="stars">
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="card-text">
                                        Free tool that generates dummy text
                                        containing a customizable set of layouts
                                        and grids.
                                    </p>
                                </div>
                                <div className="testimonial-card">
                                    <div className="card-top">
                                        <img
                                            src="images/tes7.png"
                                            width="49"
                                            height="49"
                                            loading="lazy"
                                            alt="Mike Miller"
                                        />
                                        <div className="info">
                                            <h3>Mike Miller</h3>
                                            <div className="stars">
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="card-text">
                                        Free tool that generates dummy text
                                        containing a customizable set of
                                        templates.
                                    </p>
                                </div>
                                <div className="testimonial-card">
                                    <div className="card-top">
                                        <img
                                            src="images/tes8.png"
                                            width="49"
                                            height="49"
                                            loading="lazy"
                                            alt="Deepika Sharma"
                                        />
                                        <div className="info">
                                            <h3>Deepika Sharma</h3>
                                            <div className="stars">
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="card-text">
                                        Free tool that generates dummy text
                                        containing a customizable set of
                                        modules.
                                    </p>
                                </div>
                                <div className="testimonial-card">
                                    <div className="card-top">
                                        <img
                                            src="images/tes6.png"
                                            width="49"
                                            height="49"
                                            loading="lazy"
                                            alt="Sofia Martinez"
                                        />
                                        <div className="info">
                                            <h3>Sofia Martinez</h3>
                                            <div className="stars">
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-regular fa-star"></i>
                                                <i className="fa-regular fa-star"></i>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="card-text">
                                        Free tool that generates dummy text
                                        containing a customizable set of
                                        components.
                                    </p>
                                </div>
                                <div className="testimonial-card">
                                    <div className="card-top">
                                        <img
                                            src="images/tes1.png"
                                            width="49"
                                            height="49"
                                            loading="lazy"
                                            alt="Alex Chen"
                                        />
                                        <div className="info">
                                            <h3>Alex Chen</h3>
                                            <div className="stars">
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="card-text">
                                        Free tool that generates dummy text
                                        containing a customizable set of
                                        variables.
                                    </p>
                                </div>
                                <div className="testimonial-card">
                                    <div className="card-top">
                                        <img
                                            src="images/tes6.png"
                                            width="49"
                                            height="49"
                                            loading="lazy"
                                            alt="Nadia Abdullah"
                                        />
                                        <div className="info">
                                            <h3>Nadia Abdullah</h3>
                                            <div className="stars">
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="card-text">
                                        Free tool that generates dummy text
                                        containing a customizable set of layouts
                                        and grids.
                                    </p>
                                </div>
                                <div className="testimonial-card">
                                    <div className="card-top">
                                        <img
                                            src="images/tes7.png"
                                            width="49"
                                            height="49"
                                            loading="lazy"
                                            alt="Mike Miller"
                                        />
                                        <div className="info">
                                            <h3>Mike Miller</h3>
                                            <div className="stars">
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="card-text">
                                        Free tool that generates dummy text
                                        containing a customizable set of
                                        templates.
                                    </p>
                                </div>
                                <div className="testimonial-card">
                                    <div className="card-top">
                                        <img
                                            src="images/tes8.png"
                                            width="49"
                                            height="49"
                                            loading="lazy"
                                            alt="Deepika Sharma"
                                        />
                                        <div className="info">
                                            <h3>Deepika Sharma</h3>
                                            <div className="stars">
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="card-text">
                                        Free tool that generates dummy text
                                        containing a customizable set of
                                        modules.
                                    </p>
                                </div>
                                <div className="testimonial-card">
                                    <div className="card-top">
                                        <img
                                            src="images/tes6.png"
                                            width="49"
                                            height="49"
                                            loading="lazy"
                                            alt="Sofia Martinez"
                                        />
                                        <div className="info">
                                            <h3>Sofia Martinez</h3>
                                            <div className="stars">
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-regular fa-star"></i>
                                                <i className="fa-regular fa-star"></i>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="card-text">
                                        Free tool that generates dummy text
                                        containing a customizable set of
                                        components.
                                    </p>
                                </div>
                                <div className="testimonial-card">
                                    <div className="card-top">
                                        <img
                                            src="images/tes1.png"
                                            width="49"
                                            height="49"
                                            loading="lazy"
                                            alt="Alex Chen"
                                        />
                                        <div className="info">
                                            <h3>Alex Chen</h3>
                                            <div className="stars">
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="card-text">
                                        Free tool that generates dummy text
                                        containing a customizable set of
                                        variables.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="marquee-row row-ltr row-slow">
                            <div className="marquee-track track-slow">
                                <div className="testimonial-card">
                                    <div className="card-top">
                                        <img
                                            src="images/tes2.png"
                                            width="49"
                                            height="49"
                                            loading="lazy"
                                            alt="Priya Patel"
                                        />
                                        <div className="info">
                                            <h3>Priya Patel</h3>
                                            <div className="stars">
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="card-text">
                                        Free tool that generates dummy text
                                        containing a customizable set of
                                        elements.
                                    </p>
                                </div>
                                <div className="testimonial-card">
                                    <div className="card-top">
                                        <img
                                            src="images/tes3.png"
                                            width="49"
                                            height="49"
                                            loading="lazy"
                                            alt="Lucas Brown"
                                        />
                                        <div className="info">
                                            <h3>Lucas Brown</h3>
                                            <div className="stars">
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="card-text">
                                        Free tool that generates dummy text
                                        containing a customizable set of text
                                        blocks.
                                    </p>
                                </div>
                                <div className="testimonial-card">
                                    <div className="card-top">
                                        <img
                                            src="images/tes4.png"
                                            width="49"
                                            height="49"
                                            loading="lazy"
                                            alt="Amina Hassan"
                                        />
                                        <div className="info">
                                            <h3>Amina Hassan</h3>
                                            <div className="stars">
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="card-text">
                                        Free tool that generates dummy text
                                        containing a customizable set of
                                        patterns.
                                    </p>
                                </div>
                                <div className="testimonial-card">
                                    <div className="card-top">
                                        <img
                                            src="images/tes5.png"
                                            width="49"
                                            height="49"
                                            loading="lazy"
                                            alt="Tom Wilson"
                                        />
                                        <div className="info">
                                            <h3>Tom Wilson</h3>
                                            <div className="stars">
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-regular fa-star"></i>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="card-text">
                                        Free tool that generates dummy text
                                        containing a customizable set of styles.
                                    </p>
                                </div>
                                <div className="testimonial-card">
                                    <div className="card-top">
                                        <img
                                            src="images/tes6.png"
                                            width="49"
                                            height="49"
                                            loading="lazy"
                                            alt="Yuki Tanaka"
                                        />
                                        <div className="info">
                                            <h3>Yuki Tanaka</h3>
                                            <div className="stars">
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="card-text">
                                        Free tool that generates dummy text
                                        containing a customizable set of themes.
                                    </p>
                                </div>
                                <div className="testimonial-card">
                                    <div className="card-top">
                                        <img
                                            src="images/tes2.png"
                                            width="49"
                                            height="49"
                                            loading="lazy"
                                            alt="Priya Patel"
                                        />
                                        <div className="info">
                                            <h3>Priya Patel</h3>
                                            <div className="stars">
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="card-text">
                                        Free tool that generates dummy text
                                        containing a customizable set of
                                        elements.
                                    </p>
                                </div>
                                <div className="testimonial-card">
                                    <div className="card-top">
                                        <img
                                            src="images/tes3.png"
                                            width="49"
                                            height="49"
                                            loading="lazy"
                                            alt="Lucas Brown"
                                        />
                                        <div className="info">
                                            <h3>Lucas Brown</h3>
                                            <div className="stars">
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="card-text">
                                        Free tool that generates dummy text
                                        containing a customizable set of text
                                        blocks.
                                    </p>
                                </div>
                                <div className="testimonial-card">
                                    <div className="card-top">
                                        <img
                                            src="images/tes4.png"
                                            width="49"
                                            height="49"
                                            loading="lazy"
                                            alt="Amina Hassan"
                                        />
                                        <div className="info">
                                            <h3>Amina Hassan</h3>
                                            <div className="stars">
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="card-text">
                                        Free tool that generates dummy text
                                        containing a customizable set of
                                        patterns.
                                    </p>
                                </div>
                                <div className="testimonial-card">
                                    <div className="card-top">
                                        <img
                                            src="images/tes5.png"
                                            width="49"
                                            height="49"
                                            loading="lazy"
                                            alt="Tom Wilson"
                                        />
                                        <div className="info">
                                            <h3>Tom Wilson</h3>
                                            <div className="stars">
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-regular fa-star"></i>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="card-text">
                                        Free tool that generates dummy text
                                        containing a customizable set of styles.
                                    </p>
                                </div>
                                <div className="testimonial-card">
                                    <div className="card-top">
                                        <img
                                            src="images/tes6.png"
                                            width="49"
                                            height="49"
                                            loading="lazy"
                                            alt="Yuki Tanaka"
                                        />
                                        <div className="info">
                                            <h3>Yuki Tanaka</h3>
                                            <div className="stars">
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="card-text">
                                        Free tool that generates dummy text
                                        containing a customizable set of themes.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="faqs">
                    <div className="container">
                        <div className="section-header">
                            <h2>Have Questions?</h2>
                            <p>
                                Our FAQ section covers everything you need to
                                know about Chatbot, from setup and customization
                                to troubleshooting and support. Find quick,
                                helpful answers to make integrating Chatbot into
                                your website seamless and hassle-free.
                            </p>
                        </div>
                        <div className="row g-4">
                            <div className="col-12 col-md-6">
                                <div className="faq-wrapper">
                                    <div className="faq-item open">
                                        <button
                                            className="faq-question"
                                            aria-expanded="true"
                                        >
                                            <span>
                                                How do I get started with
                                                Chatbot?
                                            </span>
                                            <div className="faq-icon">
                                                <i className="fa-solid fa-plus"></i>
                                                <i className="fa-solid fa-minus"></i>
                                            </div>
                                        </button>
                                        <div className="faq-answer">
                                            <p>
                                                Simply download the app from
                                                Google Play or the App Store,
                                                follow the setup guide, and
                                                start using Chatbot instantly.
                                            </p>
                                        </div>
                                    </div>
                                    <div className="faq-item">
                                        <button
                                            className="faq-question"
                                            aria-expanded="false"
                                        >
                                            <span>
                                                Is Chatbot available in multiple
                                                languages?
                                            </span>
                                            <div className="faq-icon">
                                                <i className="fa-solid fa-plus"></i>
                                                <i className="fa-solid fa-minus"></i>
                                            </div>
                                        </button>
                                        <div className="faq-answer">
                                            <p>
                                                Absolutely. Chatbot supports
                                                over 50 languages, enabling you
                                                to serve a global audience
                                                without any additional
                                                configuration.
                                            </p>
                                        </div>
                                    </div>
                                    <div className="faq-item">
                                        <button
                                            className="faq-question"
                                            aria-expanded="false"
                                        >
                                            <span>
                                                Can AI cancel my subscription?
                                            </span>
                                            <div className="faq-icon">
                                                <i className="fa-solid fa-plus"></i>
                                                <i className="fa-solid fa-minus"></i>
                                            </div>
                                        </button>
                                        <div className="faq-answer">
                                            <p>
                                                No. Only account administrators
                                                can manage or cancel
                                                subscriptions. All billing
                                                actions require human
                                                authorization through your
                                                account settings.
                                            </p>
                                        </div>
                                    </div>
                                    <div className="faq-item">
                                        <button
                                            className="faq-question"
                                            aria-expanded="false"
                                        >
                                            <span>
                                                Is my data secure with Chatbot?
                                            </span>
                                            <div className="faq-icon">
                                                <i className="fa-solid fa-plus"></i>
                                                <i className="fa-solid fa-minus"></i>
                                            </div>
                                        </button>
                                        <div className="faq-answer">
                                            <p>
                                                Yes. We use end-to-end
                                                encryption and comply with GDPR,
                                                HIPAA, and SOC 2 standards to
                                                ensure your data remains private
                                                and secure.
                                            </p>
                                        </div>
                                    </div>
                                    <div className="faq-item">
                                        <button
                                            className="faq-question"
                                            aria-expanded="false"
                                        >
                                            <span>
                                                How does Chatbot integrate with
                                                my website?
                                            </span>
                                            <div className="faq-icon">
                                                <i className="fa-solid fa-plus"></i>
                                                <i className="fa-solid fa-minus"></i>
                                            </div>
                                        </button>
                                        <div className="faq-answer">
                                            <p>
                                                Integration is simple — just
                                                paste a single line of
                                                JavaScript into your website's
                                                HTML, and Chatbot will appear as
                                                a widget automatically.
                                            </p>
                                        </div>
                                    </div>
                                    <div className="faq-item">
                                        <button
                                            className="faq-question"
                                            aria-expanded="false"
                                        >
                                            <span>
                                                Can I try Chatbot before
                                                purchasing?
                                            </span>
                                            <div className="faq-icon">
                                                <i className="fa-solid fa-plus"></i>
                                                <i className="fa-solid fa-minus"></i>
                                            </div>
                                        </button>
                                        <div className="faq-answer">
                                            <p>
                                                Of course! We offer a 14-day
                                                free trial with full access to
                                                all features. No credit card
                                                required to get started.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-12 col-md-6">
                                <div className="faq-wrapper">
                                    <div className="faq-item">
                                        <button
                                            className="faq-question"
                                            aria-expanded="false"
                                        >
                                            <span>
                                                Can I customize Chatbot's
                                                responses to fit my needs?
                                            </span>
                                            <div className="faq-icon">
                                                <i className="fa-solid fa-plus"></i>
                                                <i className="fa-solid fa-minus"></i>
                                            </div>
                                        </button>
                                        <div className="faq-answer">
                                            <p>
                                                Yes! You can train Chatbot with
                                                your own data, set custom tones,
                                                and define response rules to
                                                match your brand's voice
                                                perfectly.
                                            </p>
                                        </div>
                                    </div>
                                    <div className="faq-item">
                                        <button
                                            className="faq-question"
                                            aria-expanded="false"
                                        >
                                            <span>
                                                What types of tasks can Chatbot
                                                assist with?
                                            </span>
                                            <div className="faq-icon">
                                                <i className="fa-solid fa-plus"></i>
                                                <i className="fa-solid fa-minus"></i>
                                            </div>
                                        </button>
                                        <div className="faq-answer">
                                            <p>
                                                Chatbot can handle customer
                                                support, lead generation,
                                                appointment booking, FAQs,
                                                product recommendations, and
                                                much more.
                                            </p>
                                        </div>
                                    </div>
                                    <div className="faq-item">
                                        <button
                                            className="faq-question"
                                            aria-expanded="false"
                                        >
                                            <span>
                                                What kind of support is
                                                available if I encounter issues?
                                            </span>
                                            <div className="faq-icon">
                                                <i className="fa-solid fa-plus"></i>
                                                <i className="fa-solid fa-minus"></i>
                                            </div>
                                        </button>
                                        <div className="faq-answer">
                                            <p>
                                                We offer 24/7 live chat support,
                                                a detailed knowledge base, email
                                                support, and dedicated account
                                                managers for enterprise plans.
                                            </p>
                                        </div>
                                    </div>
                                    <div className="faq-item">
                                        <button
                                            className="faq-question"
                                            aria-expanded="false"
                                        >
                                            <span>
                                                Can Chatbot generate images?
                                            </span>
                                            <div className="faq-icon">
                                                <i className="fa-solid fa-plus"></i>
                                                <i className="fa-solid fa-minus"></i>
                                            </div>
                                        </button>
                                        <div className="faq-answer">
                                            <p>
                                                Yes, with our Pro plan Chatbot
                                                can generate images using AI.
                                                Simply describe what you need
                                                and it will create visuals
                                                instantly.
                                            </p>
                                        </div>
                                    </div>
                                    <div className="faq-item">
                                        <button
                                            className="faq-question"
                                            aria-expanded="false"
                                        >
                                            <span>
                                                Does Chatbot work with
                                                third-party platforms?
                                            </span>
                                            <div className="faq-icon">
                                                <i className="fa-solid fa-plus"></i>
                                                <i className="fa-solid fa-minus"></i>
                                            </div>
                                        </button>
                                        <div className="faq-answer">
                                            <p>
                                                Yes! Chatbot integrates with
                                                Slack, HubSpot, Zapier, Shopify,
                                                WordPress, and dozens of other
                                                popular platforms out of the
                                                box.
                                            </p>
                                        </div>
                                    </div>
                                    <div className="faq-item">
                                        <button
                                            className="faq-question"
                                            aria-expanded="false"
                                        >
                                            <span>
                                                How often is Chatbot updated
                                                with new features?
                                            </span>
                                            <div className="faq-icon">
                                                <i className="fa-solid fa-plus"></i>
                                                <i className="fa-solid fa-minus"></i>
                                            </div>
                                        </button>
                                        <div className="faq-answer">
                                            <p>
                                                We ship new features and
                                                improvements every two weeks.
                                                All updates are automatic — you
                                                never need to reinstall or
                                                reconfigure anything.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="cta_section">
                    <div className="container">
                        <div className="content">
                            <h2>Ready to Transform Your Communication?</h2>
                            <p>
                                Join the exclusive early access program and be
                                among the first enterprises to deploy Ezead Al.
                            </p>
                            <div className="cta_btns">
                                <a href="#" className="btn1">
                                    Request Early Access
                                </a>
                                <a href="#" className="btn2">
                                    Talk to Sales
                                </a>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <footer className="footer">
                <div className="container">
                    <hr className="topLine" />
                    <div className="row">
                        <div className="col-lg-3 col-md-6 order-1">
                            <div className="Part_A">
                                <figure className="eze-logo">
                                    <Link href="/">
                                        <img
                                            className="F_Logo"
                                            src="https://eze.pics/ezead-chat-images/logo2.png"
                                            width="191"
                                            height="50"
                                            alt="Footer Logo"
                                        />
                                    </Link>
                                </figure>
                                <p>
                                    EzeAD - Your trusted platform for free
                                    classified and auction listings. Buy, sell
                                    and connect globally with ease.
                                </p>

                                <div className="social">
                                    <a
                                        href="#"
                                        target="_blank"
                                        rel="noopener"
                                        title="Facebook"
                                    >
                                        <i className="fa-brands fa-facebook"></i>
                                        <span className="sr-only">
                                            Facebook
                                        </span>
                                    </a>
                                    <a
                                        href="#"
                                        target="_blank"
                                        rel="noopener"
                                        title="Twitter"
                                    >
                                        <i className="fa-brands fa-twitter"></i>
                                        <span className="sr-only">twitter</span>
                                    </a>
                                    <a
                                        href="#"
                                        target="_blank"
                                        rel="noopener"
                                        title="Instagram"
                                    >
                                        <i className="fa-brands fa-instagram"></i>
                                        <span className="sr-only">
                                            instagram
                                        </span>
                                    </a>
                                    <a
                                        href="#"
                                        target="_blank"
                                        rel="noopener"
                                        title="Pinterest"
                                    >
                                        <i className="fa-brands fa-pinterest"></i>
                                        <span className="sr-only">
                                            pinterest
                                        </span>
                                    </a>
                                    <a
                                        href="#"
                                        target="_blank"
                                        rel="noopener"
                                        title="LinkedIn"
                                    >
                                        <i className="fa-brands fa-linkedin"></i>
                                        <span className="sr-only">
                                            linkedin
                                        </span>
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-6 col-md-12 order-3 order-lg-2">
                            <div className="Part_B d-flex justify-content-between">
                                <div className="footer-menu">
                                    <h3 id="communityHeading">Community</h3>
                                    <ul aria-labelledby="communityHeading">
                                        <li>
                                            <a href="#">Home</a>
                                        </li>
                                        <li>
                                            <a href="#">Services</a>
                                        </li>
                                        <li>
                                            <a href="#">Testimonials</a>
                                        </li>
                                        <li>
                                            <a href="/blog">Gallery</a>
                                        </li>
                                    </ul>
                                </div>

                                <div className="footer-menu">
                                    <h3 id="aboutHeading">About Us</h3>
                                    <ul aria-labelledby="aboutHeading">
                                        <li>
                                            <a
                                                href="https://ezeadmedia.com/ezead-insight/"
                                                target="_blank"
                                                rel="noopener"
                                            >
                                                Insights
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#">How it Works</a>
                                        </li>
                                        <li>
                                            <a href="#">Faqs</a>
                                        </li>
                                        <li>
                                            <a href="#">Anti-Scam</a>
                                        </li>
                                    </ul>
                                </div>

                                <div className="footer-menu">
                                    <h3 id="sitemapHeading">Support</h3>
                                    <ul aria-labelledby="sitemapHeading">
                                        <li>
                                            <a href="#">Help &amp; Support</a>
                                        </li>
                                        <li>
                                            <a href="#">
                                                Terms &amp; Conditions
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#">Privacy Policy</a>
                                        </li>
                                        <li>
                                            <a href="#">Help</a>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-3 col-md-6 order-2 order-lg-3">
                            <div className="Part_C">
                                <form id="newsletterForm">
                                    <label htmlFor="sub_email">
                                        Newsletter
                                    </label>
                                    <input
                                        type="email"
                                        id="sub_email"
                                        name="email"
                                        autoComplete="email"
                                        placeholder="Your Email"
                                        required
                                    />
                                    <button type="submit" title="Subscribe">
                                        Subscribe
                                    </button>
                                    <span id="newsletterMsg"></span>
                                </form>
                                <p>
                                    Free classifieds platform to buy, sell, and
                                    bid worldwide. Join EzeAD and expand your
                                    reach!
                                </p>
                            </div>
                        </div>
                    </div>
                    <hr />
                    <div className="footer_text text-center">
                        <p>
                            Free classifieds platform to buy, sell, and bid
                            worldwide. Join EzeAD and expand your reach! @EzeAd
                            2003-2025
                        </p>
                    </div>
                </div>

                <button className="back-to-top" aria-label="Back to top">
                    <i className="fa-solid fa-chevron-up"></i>
                </button>
            </footer>
            <script src="http://127.0.0.1:8001/widget/ezead-chat.js" data-widget-key="56d1bbca-c726-42ca-a700-3145737761e6"></script>
        </div>
    );
}
