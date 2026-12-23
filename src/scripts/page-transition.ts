// 一覧と詳細の間で、選択した作品の画像だけを共有する。
function findPicture(page: Document, other: URL) {
    const card = Array.from(page.querySelectorAll<HTMLAnchorElement>(".work-card"))
        .find(link => link.getAttribute("href") === other.pathname);
    return card?.querySelector<HTMLImageElement>("img")
        ?? page.querySelector<HTMLImageElement>(".gallery-main img");
}

document.addEventListener("astro:before-preparation", event => {
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const current = findPicture(document, event.to);
    if (!current) return;

    const load = event.loader;
    event.loader = async () => {
        await load();
        if (event.defaultPrevented || event.signal.aborted) return;
        const next = findPicture(event.newDocument, event.from);
        if (!next) return;

        // ギャラリー操作後の絶対URLと、移動先の相対URLを同じ基準で比較する。
        const currentUrl = new URL(current.getAttribute("src")!, event.from);
        const nextUrl = new URL(next.getAttribute("src")!, event.to);
        if (currentUrl.href !== nextUrl.href) return;

        const bounds = current.getBoundingClientRect();
        if (bounds.bottom <= 0 || bounds.top >= innerHeight) return;
        current.style.viewTransitionName = next.style.viewTransitionName = "artwork";
        event.newDocument.documentElement.dataset.artwork = "";
        event.signal.addEventListener("abort", () => current.style.removeProperty("view-transition-name"), { once: true });
    };
});

document.addEventListener("astro:before-swap", event => {
    const page = event.newDocument;
    if (!page.documentElement.hasAttribute("data-artwork")) return;
    const next = findPicture(page, event.from);
    event.viewTransition.finished.finally(() => {
        next?.style.removeProperty("view-transition-name");
        if (next?.isConnected) document.documentElement.removeAttribute("data-artwork");
    });
});
