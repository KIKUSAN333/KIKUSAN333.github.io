const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
const easingTime = 75;
const maxFrameInterval = 32;
let frame = 0;
let target = 0;
let position = 0;
let lastPosition = 0;
let lastTime = 0;

function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
}

function animate(time: number) {
    // フレーム間でスクロール位置が変わった場合はブラウザの操作を優先する。
    if (Math.abs(window.scrollY - lastPosition) > 1) {
        stop();
        return;
    }

    const remaining = target - position;
    const finished = Math.abs(remaining) <= 0.5;
    const elapsed = Math.max(0, Math.min(time - lastTime, maxFrameInterval));
    const progress = 1 - Math.exp(-elapsed / easingTime);
    position = finished ? target : position + remaining * progress;
    window.scrollTo({ top: position, behavior: "instant" });
    lastPosition = window.scrollY;
    lastTime = time;
    frame = finished ? 0 : requestAnimationFrame(animate);
}

function canScrollInsidePage(event: WheelEvent) {
    return event.composedPath().some((node) => {
        if (!(node instanceof HTMLElement) || node === document.scrollingElement) return false;
        return node.scrollHeight > node.clientHeight
            && /^(auto|scroll)$/.test(getComputedStyle(node).overflowY);
    });
}

window.addEventListener("wheel", (event) => {
    const unit = event.deltaMode;
    const delta = event.deltaY;
    const pixelWheelStep = Number.isInteger(delta) && Math.abs(delta) >= 48;

    if (motionPreference.matches || !event.cancelable || event.defaultPrevented
        || event.ctrlKey || event.metaKey || event.shiftKey || event.deltaX !== 0 || delta === 0
        || (unit === WheelEvent.DOM_DELTA_PIXEL && !pixelWheelStep)
        || canScrollInsidePage(event)) {
        stop();
        return;
    }

    const root = document.scrollingElement;
    if (!root) return;

    const multiplier = unit === WheelEvent.DOM_DELTA_LINE ? 16
        : unit === WheelEvent.DOM_DELTA_PAGE ? window.innerHeight : 1.25;
    const start = frame && Math.sign(target - window.scrollY) === Math.sign(delta) ? target : window.scrollY;
    const end = Math.min(root.scrollHeight - root.clientHeight, Math.max(0, start + delta * multiplier));
    if (end === start) return;

    event.preventDefault();
    target = end;
    if (!frame) {
        position = lastPosition = window.scrollY;
        lastTime = performance.now();
        frame = requestAnimationFrame(animate);
    }
}, { passive: false });

motionPreference.addEventListener("change", stop);
window.addEventListener("keydown", stop);
window.addEventListener("pointerdown", stop);
window.addEventListener("resize", stop);
window.addEventListener("pagehide", stop);
document.addEventListener("astro:before-swap", stop);
