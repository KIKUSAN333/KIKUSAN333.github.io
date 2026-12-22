function selectFeaturedWorks() {
    const featuredWorks = document.querySelector("#featured-works");
    if (!featuredWorks) return;

    const cards = Array.from(featuredWorks.querySelectorAll<HTMLAnchorElement>(".featured-work"));

    // 静的サイトでも、ページを開くたびに重複なしの3作品を選びます。
    for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];
    }

    const selectedCards = cards.slice(0, 3);
    selectedCards.forEach((card) => {
        card.hidden = false;
    });
    featuredWorks.replaceChildren(...selectedCards);
}

document.addEventListener("astro:page-load", selectFeaturedWorks);
