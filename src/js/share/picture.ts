// Turns the desk into a PNG without any library: the desk's markup and the
// page's own CSS are wrapped in an SVG <foreignObject>, which the browser then
// renders exactly like the page, and that image is drawn onto a canvas.

const MAX_SCALE = 2;

// Freezes the picture in a sensible state and hides what is only there for
// editing. Components opt in with data attributes.
const PICTURE_CSS = `
    * { animation: none !important; transition: none !important; }
    [data-picture="hide"] { display: none !important; }
    [data-picture="show"] { opacity: 1 !important; }
    [data-picture="fill"] { width: 100% !important; }
`;

interface Picture {
    svg: string;
    width: number;
    height: number;
}

// styled-components inserts its rules straight into the stylesheet, so they
// are read from there and not from the text of the <style> tags.
function collectCss() {
    let css = "";
    for (const sheet of Array.from(document.styleSheets)) {
        let rules: CSSRuleList;
        try {
            rules = sheet.cssRules;
        } catch {
            // A stylesheet from another origin cannot be read; skip it.
            continue;
        }
        for (const rule of Array.from(rules)) {
            css += `${rule.cssText}\n`;
        }
    }
    return css + PICTURE_CSS;
}

// An SVG used as an image cannot load other files, so images are embedded.
async function toDataUrl(url: string) {
    if (url.startsWith("data:")) {
        return url;
    }
    const blob = await (await fetch(url)).blob();
    return new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = reject;
        reader.readAsDataURL(blob);
    });
}

// A <video> is empty in a copy of the page: swap it for its current frame.
function freezeVideos(element: HTMLElement, clone: HTMLElement) {
    const videos = element.querySelectorAll("video");
    const copies = clone.querySelectorAll("video");
    videos.forEach((video, index) => {
        const frame = document.createElement("div");
        frame.style.cssText = "width:100%;height:100%;background:#000 center / cover no-repeat;transform:scaleX(-1)";
        if (video.videoWidth) {
            const canvas = document.createElement("canvas");
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            canvas.getContext("2d")?.drawImage(video, 0, 0);
            frame.style.backgroundImage = `url(${canvas.toDataURL("image/jpeg", 0.85)})`;
        }
        copies[index].replaceWith(frame);
    });
}

function embedImages(element: HTMLElement, clone: HTMLElement) {
    const images = element.querySelectorAll("img");
    const copies = clone.querySelectorAll("img");
    return Promise.all(Array.from(images).map(async (image, index) => {
        copies[index].setAttribute("src", await toDataUrl(image.src));
    }));
}

async function buildSvg(element: HTMLElement): Promise<Picture> {
    // The size it is laid out at: on a small screen the desk is shown scaled
    // down, but its picture is taken at full size.
    const width = element.offsetWidth;
    const height = element.offsetHeight;
    const clone = element.cloneNode(true) as HTMLElement;
    freezeVideos(element, clone);
    await embedImages(element, clone);

    const page = document.createElement("div");
    const style = document.createElement("style");
    style.textContent = collectCss();
    page.style.width = `${width}px`;
    page.append(style, clone);

    const markup = new XMLSerializer().serializeToString(page);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">`
        + `<foreignObject x="0" y="0" width="100%" height="100%">${markup}</foreignObject></svg>`;
    return { svg, width, height };
}

function toPng({ svg, width, height }: Picture) {
    return new Promise<Blob>((resolve, reject) => {
        const image = new Image();
        image.onload = () => {
            try {
                const scale = Math.min(MAX_SCALE, window.devicePixelRatio || 1);
                const canvas = document.createElement("canvas");
                canvas.width = width * scale;
                canvas.height = height * scale;
                const context = canvas.getContext("2d");
                if (!context) {
                    throw new Error("no canvas");
                }
                context.scale(scale, scale);
                context.drawImage(image, 0, 0);
                canvas.toBlob(blob => (blob ? resolve(blob) : reject(new Error("empty picture"))), "image/png");
            } catch (error) {
                reject(error);
            }
        };
        image.onerror = () => reject(new Error("the picture could not be rendered"));
        image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
    });
}

function download(blob: Blob, fileName: string) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
}

// Downloads a picture of the element. Resolves with the file type that was
// saved: "png", or "svg" in browsers that refuse to read such a canvas back.
export default async function downloadPicture(element: HTMLElement, name = "my-desk"): Promise<"png" | "svg"> {
    const picture = await buildSvg(element);
    try {
        download(await toPng(picture), `${name}.png`);
        return "png";
    } catch {
        download(new Blob([picture.svg], { type: "image/svg+xml" }), `${name}.svg`);
        return "svg";
    }
}
