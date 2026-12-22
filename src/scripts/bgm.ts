const audio = document.querySelector<HTMLAudioElement>("#bgm")!;
const button = document.querySelector<HTMLButtonElement>(".bgm")!;
const label = button.querySelector("span")!;
const volume = 0.35;
const fadeInDuration = 1000;
const fadeOutDuration = 500;
let frame = 0;
let enabled = false;

audio.volume = 0;
button.hidden = false;

function setEnabled(value: boolean) {
    enabled = value;
    button.setAttribute("aria-pressed", String(value));
    label.textContent = value ? "ON" : "OFF";
}

// 連続で切り替えた場合は、現在の音量からフェードをやり直す。
function fadeVolume(target: number, duration: number) {
    cancelAnimationFrame(frame);
    const start = performance.now();
    const from = audio.volume;
    function tick() {
        const progress = Math.min((performance.now() - start) / duration, 1);
        audio.volume = from + (target - from) * progress;
        if (progress < 1) frame = requestAnimationFrame(tick);
        else if (target === 0) audio.pause();
    }
    tick();
}

function resetBgm() {
    cancelAnimationFrame(frame);
    audio.volume = 0;
    setEnabled(false);
}

export function playBgm() {
    cancelAnimationFrame(frame);
    setEnabled(true);
    audio.play().then(() => {
        if (enabled) fadeVolume(volume, fadeInDuration);
    }).catch(() => {
        if (audio.paused) resetBgm();
    });
}

function stopBgm() {
    setEnabled(false);
    fadeVolume(0, fadeOutDuration);
}

button.addEventListener("click", () => {
    if (enabled) stopBgm();
    else playBgm();
});

audio.addEventListener("pause", () => {
    if (audio.paused) resetBgm();
});

// サイト内の遷移では再生を続け、ページ自体を離れるときだけ即座に停止する。
window.addEventListener("pagehide", () => {
    audio.pause();
    resetBgm();
});
