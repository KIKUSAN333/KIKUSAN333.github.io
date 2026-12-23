import { playBgm } from "./bgm";

const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

function playIntro(element: HTMLElement) {
    if (motion.matches) return;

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
    document.addEventListener("astro:before-swap", finish, options);
    motion.addEventListener("change", finish, options);
    element.hidden = false;
}

function isFirstVisit() {
    try {
        if (sessionStorage.getItem("site-visited")) return false;
        sessionStorage.setItem("site-visited", "1");
        return true;
    } catch {
        // 保存できない場合は音声をオフのままにする。
        return false;
    }
}

function showSoundChoice(choice: HTMLDialogElement, intro: HTMLElement) {
    // ユーザー操作中に再生を開始し、ダイアログを閉じてから演出を始める。
    choice.querySelector("form")!.addEventListener("submit", (event) => {
        if (event.submitter?.getAttribute("value") === "on") playBgm();
    }, { once: true });
    choice.addEventListener("close", () => playIntro(intro), { once: true });
    choice.showModal();
}

function initHomeIntro() {
    // 作品詳細などから直接訪問した場合も、最初の訪問として記録する。
    const firstVisit = isFirstVisit();
    const intro = document.getElementById("home-intro");
    if (!intro || location.hash) return;

    const choice = document.querySelector<HTMLDialogElement>("#sound-choice");
    const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming;
    if (firstVisit && choice && navigation?.type === "navigate") {
        showSoundChoice(choice, intro);
    } else if (!choice?.open) {
        playIntro(intro);
    }
}

document.addEventListener("astro:page-load", initHomeIntro, { once: true });

// サイト内から戻るときはページ遷移だけで表示する。
document.addEventListener("astro:before-swap", ({ newDocument }) => {
    newDocument.querySelector(".home-hero")?.classList.add("returning");
});
