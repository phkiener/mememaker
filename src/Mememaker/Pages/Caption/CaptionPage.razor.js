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

    const svgContainer = evt.currentTarget;
    const transformed = getTranslatedCoordinates(svgContainer, { x: evt.clientX, y: evt.clientY });

    currentHandle = { kind: "move", offset: { x: transformed.x - container.x.baseVal.value, y: transformed.y - container.y.baseVal.value }, caption: targetCaption };
}

async function dragElement(evt) {
    if (!currentHandle) {
        return;
    }

    const svgContainer = evt.currentTarget;
    const transformed = getTranslatedCoordinates(svgContainer, { x: evt.clientX, y: evt.clientY });

    if (currentHandle.kind === "resize") {
        await pageHandle.invokeMethodAsync("ResizeCaption", currentHandle.caption, currentHandle.anchor, transformed.x, transformed.y);
    }

    if (currentHandle.kind === "rotate") {
        await pageHandle.invokeMethodAsync("RotateCaption", currentHandle.caption, currentHandle.anchor, transformed.x, transformed.y);
    }

    if (currentHandle.kind === "move") {
        await pageHandle.invokeMethodAsync("MoveCaption", currentHandle.caption, currentHandle.offset.x, currentHandle.offset.y, transformed.x, transformed.y);
    }
}

function stopDragging() {
    currentHandle = null;
}

function getTranslatedCoordinates(svg, point) {
    const svgPoint = svg.createSVGPoint();
    svgPoint.x = point.x;
    svgPoint.y = point.y;

    return svgPoint.matrixTransform(svg.getScreenCTM().inverse());
}
