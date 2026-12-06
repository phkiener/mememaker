import type { Caption } from "../../templates";

export interface CaptionProps {
    caption: Caption
}

export default function CaptionControl({ caption }: CaptionProps) {
    return (
        <details>
            <summary>
                <fieldset>
                    <legend>{caption.label}</legend>

                    <label>
                        Visible:
                        <input type="checkbox" name={`${caption.label}-visible`} checked={caption.visible}></input>
                    </label>

                    <label>
                        Content:
                        <textarea>{caption.content}</textarea>
                    </label>
                </fieldset>
            </summary>

            <fieldset>
                <legend>Position</legend>

                <label>
                    Top
                    <input type="number" name={`${caption.label}-position-top`} value={caption.position.top}></input>
                </label>

                <label>
                    Left
                    <input type="number" name={`${caption.label}-position-left`} value={caption.position.left}></input>
                </label>

                <label>
                    Bottom
                    <input type="number" name={`${caption.label}-position-bottom`} value={caption.position.bottom}></input>
                </label>

                <label>
                    Right
                    <input type="number" name={`${caption.label}-position-right`} value={caption.position.right}></input>
                </label>

                <label>
                    Rotation
                    <input type="number" name={`${caption.label}-position-rotation`} value={caption.position.rotation}></input>
                </label>
            </fieldset>

            <fieldset>
                <legend>Horizontal Alignment</legend>

                <label>
                    Left
                    <input type="radio" name={`${caption.label}-horizontal`} value="left" checked={caption.horizontalAlignment === "left"}></input>
                </label>

                <label>
                    Middle
                    <input type="radio" name={`${caption.label}-horizontal`} value="middle" checked={caption.horizontalAlignment === "middle"}></input>
                </label>

                <label>
                    Right
                    <input type="radio" name={`${caption.label}-horizontal`} value="right" checked={caption.horizontalAlignment === "right"}></input>
                </label>
            </fieldset>

            <fieldset>
                <legend>Vertical Alignment</legend>

                <label>
                    Top
                    <input type="radio" name={`${caption.label}-vertical`} value="top" checked={caption.verticalAlignment === "top"}></input>
                </label>

                <label>
                    Center
                    <input type="radio" name={`${caption.label}-vertical`} value="center" checked={caption.verticalAlignment === "center"}></input>
                </label>

                <label>
                    Bottom
                    <input type="radio" name={`${caption.label}-vertical`} value="bottom" checked={caption.verticalAlignment === "bottom"}></input>
                </label>
            </fieldset>

            <fieldset>
                <legend>Text Style</legend>

                <label>
                    Font Family
                    <select name={`${caption.label}-fontfamily`}>
                        <option>Impact</option>
                        <option>Arial</option>
                        <option>Comic Sans</option>
                    </select>
                </label>

                <label>
                    Font Size
                    <input type="number" name={`${caption.label}-fontsize`} value={caption.textStyle.fontSize}></input>
                </label>

                <label>
                    Font Color
                    <input type="color" name={`${caption.label}-fontcolor`} value={caption.textStyle.fontColor}></input>
                </label>

                <fieldset>
                    <legend>Font Effect</legend>

                    <label>
                        Shadow
                        <input type="radio" name={`${caption.label}-fonteffect`} value="top" checked={caption.textStyle.fontEffect === "shadow"}></input>
                    </label>

                    <label>
                        Outline
                        <input type="radio" name={`${caption.label}-fonteffect`} value="outline" checked={caption.textStyle.fontEffect === "outline"}></input>
                    </label>

                    <label>
                        None
                        <input type="radio" name={`${caption.label}-fonteffect`} value="none" checked={caption.textStyle.fontEffect === "none"}></input>
                    </label>
                </fieldset>

                <label>
                    Effect Color
                    <input type="color" name={`${caption.label}-effectcolor`} value={caption.textStyle.effectColor}></input>
                </label>
            </fieldset>

            <fieldset>
                <legend>Text Transform</legend>

                <label>
                    Uppercase
                    <input type="radio" name={`${caption.label}-texttransform`} value="upper" checked={caption.textTransform === "upper"}></input>
                </label>

                <label>
                    Lowercase
                    <input type="radio" name={`${caption.label}-texttransform`} value="lower" checked={caption.textTransform === "lower"}></input>
                </label>

                <label>
                    Alternating
                    <input type="radio" name={`${caption.label}-texttransform`} value="alternate" checked={caption.textTransform === "alternate"}></input>
                </label>

                <label>
                    Original
                    <input type="radio" name={`${caption.label}-texttransform`} value="none" checked={caption.textTransform === "none"}></input>
                </label>
            </fieldset>
        </details>
    );
}
