// The static marketing sections keep their design; lifecycle cleanup makes repeat
// Inertia visits safe for the carousel and document-level listeners.
export default function setupLanding(root, Swiper, modules) {
    const cleanup = [];
    const on = (element, event, callback) => {
        if (!element) return;
        element.addEventListener(event, callback);
        cleanup.push(() => element.removeEventListener(event, callback));
    };
    const sidebar = root.querySelector("#light_sidebar");
    const overlay = root.querySelector("#light_overlay");
    const toggle = (open) => {
        sidebar?.classList.toggle("active", open);
        overlay?.classList.toggle("active", open);
        root.querySelector("#light_openSidebar")?.setAttribute(
            "aria-expanded",
            String(open),
        );
    };
    on(root.querySelector("#light_openSidebar"), "click", () => toggle(true));
    on(root.querySelector("#light_closeSidebar"), "click", () => toggle(false));
    on(overlay, "click", () => toggle(false));
    on(document, "keydown", (event) => {
        if (event.key === "Escape") toggle(false);
    });
    root.querySelectorAll(".light_sidebar_links a").forEach((link) =>
        on(link, "click", () => toggle(false)),
    );
    root.querySelectorAll(".faq-question").forEach((button) =>
        on(button, "click", () => {
            const item = button.closest(".faq-item");
            const open = !item.classList.contains("open");
            root.querySelectorAll(".faq-item").forEach((other) => {
                other.classList.remove("open");
                other
                    .querySelector(".faq-question")
                    ?.setAttribute("aria-expanded", "false");
            });
            item.classList.toggle("open", open);
            button.setAttribute("aria-expanded", String(open));
        }),
    );
    const carousel = root.querySelector(".howSwiper");
    if (carousel) {
        const swiper = new Swiper(carousel, {
            modules,
            loop: true,
            spaceBetween: 30,
            navigation: {
                nextEl: root.querySelector(".swiper-button-next"),
                prevEl: root.querySelector(".swiper-button-prev"),
            },
            pagination: {
                el: root.querySelector(".swiper-pagination"),
                clickable: true,
            },
        });
        cleanup.push(() => swiper.destroy(true, true));
    }
    on(root.querySelector("#demoBtn"), "click", () => {
        window.dispatchEvent(new Event("open-chat-demo"));
        root.querySelector("#chatBox")?.scrollIntoView({
            behavior: "smooth",
            block: "center",
        });
    });
    const blur = root.querySelector(".hero .blur3");
    if (blur) {
        blur.style.display = "block";
        blur.classList.add("active");
    }
    const backToTop = root.querySelector(".back-to-top");
    let timeout;
    const showBackToTop = () => {
        clearTimeout(timeout);
        backToTop?.classList.toggle("show", window.scrollY > 0);
        backToTop?.classList.remove("hide");
        timeout = setTimeout(() => backToTop?.classList.add("hide"), 5000);
    };
    on(window, "scroll", showBackToTop);
    on(document, "mousemove", showBackToTop);
    on(backToTop, "click", () =>
        window.scrollTo({ top: 0, behavior: "smooth" }),
    );
    cleanup.push(() => clearTimeout(timeout));
    return () => cleanup.forEach((dispose) => dispose());
}
