const xHandle = "kikukikukiku333";

export const site = {
    name: "KIKU",
    email: "soundofzero333@gmail.com",
    social: {
        github: "https://github.com/KIKUSAN333",
        x: {
            url: `https://x.com/${xHandle}`,
            label: `@${xHandle}`,
        },
        youtube: "https://www.youtube.com/@KIKUSAN333",
        note: "https://note.com/kikusan333",
    },
} as const;

// 定義順にヘッダーとフッターに表示する。
export const navigation = {
    about: { label: "About", href: "/about/" },
    works: { label: "Works", href: "/works/" },
    blog: { label: "Blog", href: "/blog/" },
    videos: { label: "Videos", href: "/videos/" },
} as const;
