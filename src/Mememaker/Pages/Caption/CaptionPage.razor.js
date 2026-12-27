let currentHandle = null;
let pageHandle = null;

export function register(handle) {
    pageHandle = handle;

    const previewContainer = document.querySelector("#preview > svg");
    previewContainer.addEventListener("mousedown", startDragging, { passive: true });
    previewContainer.addEventListener("mousemove", dragElement, { passive: true });
    previewContainer.addEventListener("mouseleave", stopDragging, { passive: true });
    previewContainer.addEventListener("mouseup", stopDragging, { passive: true });
}

function startDragging(evt) {
    const container = evt.target.closest("[data-captionid]");
    if (!container) {
        return;
    }

    const targetCaption = container.dataset.captionid;
    if (evt.target.matches(".resize")) {
        currentHandle = { kind: "resize", anchor: evt.target.dataset.anchor, caption: targetCaption };
        return;
    }

    if (evt.target.matches(".rotate")) {
        currentHandle = { kind: "rotate", anchor: evt.target.dataset.anchor, caption: targetCaption };
        return;
    }

    currentHandle = { kind: "move", caption: targetCaption };
}

async function dragElement(evt) {
    if (!currentHandle) {
        return;
    }

    const svgContainer = evt.currentTarget;
    const point = svgContainer.createSVGPoint();
    point.x = evt.clientX;
    point.y = evt.clientY;

    const transformed = point.matrixTransform(svgContainer.getScreenCTM().inverse());

    if (currentHandle.kind === "resize") {
        await pageHandle.invokeMethodAsync("ResizeCaption", currentHandle.caption, currentHandle.anchor, transformed.x, transformed.y);
    }

    if (currentHandle.kind === "rotate") {
        await pageHandle.invokeMethodAsync("RotateCaption", currentHandle.caption, currentHandle.anchor, transformed.x, transformed.y);
    }

    if (currentHandle.kind === "move") {
        await pageHandle.invokeMethodAsync("MoveCaption", currentHandle.caption, transformed.x, transformed.y);
    }
}

function stopDragging() {
    currentHandle = null;
}
