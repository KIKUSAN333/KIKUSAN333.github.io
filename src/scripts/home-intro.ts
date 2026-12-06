const intro = document.getElementById("home-intro");
const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

function play(element: HTMLElement) {
    if (motion.matches || window.location.hash) return;

    const listeners = new AbortController();
    const options = { signal: listeners.signal };
    const finish = () => {
        listeners.abort();
        window.clearTimeout(timeout);
        element.hidden = true;
    };
    const timeout = window.setTimeout(finish, 1600);

    element.addEventListener("animationend", (event) => {
        if (event.target === element) finish();
    }, options);
    element.addEventListener("click", finish, options);
    window.addEventListener("keydown", (event) => {
        if (event.key === "Escape" || event.key === "Tab") finish();
    }, options);
    window.addEventListener("pagehide", finish, options);
    motion.addEventListener("change", finish, options);
    element.hidden = false;
}

if (intro) {
    play(intro);
    window.addEventListener("pageshow", (event) => {
        if (event.persisted) play(intro);
    });
}
