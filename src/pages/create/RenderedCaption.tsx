import type { Caption, TextTransform } from "@/templates";

export interface RenderedCaptionProps {
    caption: Caption
}

export default function RenderedCaption({ caption }: RenderedCaptionProps) {
    const renderedContent = applyTransform(caption.content, caption.textTransform);
    const lines = renderedContent.split('\n');

    const x = caption.position.left;
    const y = caption.position.top;
    const width = (caption.position.right - caption.position.left);
    const height = (caption.position.bottom - caption.position.top);

    return (
        <svg key={caption.label} x={x} y={y} width={width} height={height} className="select-none">
            <rect x="4" y="4" height={height - 8} width={width - 8} strokeWidth="4px" stroke="black" fill="none" />

            {caption.textStyle.fontEffect === "background" && <rect x="0" y="0" height="100%" width="100%" fill={caption.textStyle.effectColor} />}
            <text textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize={caption.textStyle.fontSize}
                  stroke={caption.textStyle.fontEffect === "outline" ? caption.textStyle.effectColor : "none"}
                  strokeWidth="2px"
                  fill={caption.textStyle.fontColor}
                  fontFamily={caption.textStyle.fontFamily}
                  transform={`rotate(${caption.position.rotation})`}
                  transform-origin="center">
                {lines.map((line, index) => <tspan key={index} x="50%" y={!index ? `50%` : undefined} dy={index ? "1em" : (lines.length - 1) * -0.5 + "em"}>{line}</tspan>)}
            </text>
        </svg>);
}

function applyTransform(content: string, transform: TextTransform): string {
    switch (transform) {
        case "upper":
            return content.toUpperCase();

        case "lower":
            return content.toLowerCase();

        case "alternate":
            const characters = content.toLowerCase().split("");
            for (let i = 1; i < characters.length; i += 2) {
                characters[i] = characters[i].toUpperCase();
            }

            return characters.join("");

        default:
            return content;
    }
}
