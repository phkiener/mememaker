export async function renderImage(imageSelector, captionSelector, canvasSelector) {
    /** @type HTMLImageElement | null */
    const imageElement = document.querySelector(imageSelector);

    /** @type HTMLOrSVGElement | null */
    const captionElement = document.querySelector(captionSelector);

    /** @type HTMLCanvasElement | null */
    const canvasElement = document.querySelector(canvasSelector);

    if (!imageElement || !captionElement || !canvasElement) {
        return;
    }

    const width = imageElement.naturalWidth;
    const height = imageElement.naturalHeight;

    canvasElement.width = width;
    canvasElement.height = height;

    const context = canvasElement.getContext("2d");
    context.drawImage(imageElement, 0, 0, width, height);

    const renderedCaptions = await renderSvg(captionElement, width, height);
    context.drawImage(renderedCaptions, 0, 0, width, height);

    canvasElement.closest("dialog").showModal();
}

async function renderSvg(element, width, height) {
    const clone = element.cloneNode(true);
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    clone.setAttribute("width", width);
    clone.setAttribute("height", height);

    const serialized = new XMLSerializer().serializeToString(clone);
    const dataUrl = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(serialized);

    const image = new Image(width, height);
    image.src = dataUrl;
    await image.decode();

    return image;
}
