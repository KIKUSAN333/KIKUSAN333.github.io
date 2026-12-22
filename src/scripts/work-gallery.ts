const swipeThreshold = 45;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

class WorkGallery extends HTMLElement {
    private main = this.querySelector<HTMLButtonElement>(".gallery-main")!;
    private image = this.main.querySelector("img")!;
    private dialog = this.querySelector("dialog")!;
    private zoomImage = this.dialog.querySelector("img")!;
    private thumbnails = this.querySelectorAll<HTMLButtonElement>(".gallery-strip button");
    private currentIndex = 0;

    connectedCallback() {
        this.main.onclick = () => this.openZoom();
        this.dialog.onclick = () => this.dialog.close();

        // 画像が1枚の作品では拡大表示だけを使う。
        if (this.thumbnails.length === 0) return;

        this.bindControls();
        this.bindSwipe(this.main);
        this.bindSwipe(this.zoomImage);
    }

    private openZoom() {
        this.zoomImage.src = this.image.src;
        this.zoomImage.alt = this.image.alt;
        this.dialog.showModal();
    }

    private selectImage(index: number) {
        const count = this.thumbnails.length;
        this.thumbnails[this.currentIndex].setAttribute("aria-pressed", "false");

        // 先頭から戻ると末尾へ、末尾から進むと先頭へ移動する。
        this.currentIndex = (index + count) % count;
        const selected = this.thumbnails[this.currentIndex];
        selected.setAttribute("aria-pressed", "true");
        selected.scrollIntoView({ block: "nearest", inline: "nearest" });

        const source = selected.querySelector("img")!;
        this.image.src = source.src;
        this.image.alt = source.alt;

        if (this.dialog.open) {
            this.zoomImage.src = source.src;
            this.zoomImage.alt = source.alt;
        }

        if (!reducedMotion.matches) {
            const visibleImage = this.dialog.open ? this.zoomImage : this.image;
            visibleImage.animate({ opacity: [0.5, 1] }, 180);
        }
    }

    private bindControls() {
        this.thumbnails.forEach((button, index) => {
            button.onclick = () => this.selectImage(index);
        });

        this.querySelectorAll<HTMLButtonElement>("[data-step]").forEach(button => {
            const step = Number(button.dataset.step);
            button.onclick = () => this.selectImage(this.currentIndex + step);
        });

        this.onkeydown = event => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

            event.preventDefault();
            const step = event.key === "ArrowRight" ? 1 : -1;
            this.selectImage(this.currentIndex + step);

            if (event.target instanceof Element && event.target.matches(".gallery-strip button")) {
                this.thumbnails[this.currentIndex].focus();
            }
        };
    }

    private bindSwipe(surface: HTMLElement) {
        let start: Touch | undefined;

        surface.ontouchstart = event => {
            start = event.touches.length === 1 ? event.touches[0] : undefined;
        };

        surface.ontouchend = event => {
            if (!start) return;

            const end = event.changedTouches[0];
            const dx = end.clientX - start.clientX;
            const dy = end.clientY - start.clientY;
            start = undefined;

            // 短いタップと縦スクロールはブラウザに任せる。
            if (Math.abs(dx) <= swipeThreshold || Math.abs(dx) <= Math.abs(dy)) return;

            event.preventDefault();
            this.selectImage(this.currentIndex + (dx < 0 ? 1 : -1));
        };
    }
}

customElements.define("work-gallery", WorkGallery);
