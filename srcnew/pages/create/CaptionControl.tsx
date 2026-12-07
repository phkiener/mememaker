import type { Caption } from "../../templates";
import {SegmentedRadioButton} from "../../components/inputs/SegmentedRadioButton.tsx";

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

            <SegmentedRadioButton label={"Horizontal Alignment"}
                                  value={caption.horizontalAlignment}
                                  onChange={() => {}}
                                  options={[
                                      { value: "left", label: "LEFT" },
                                      { value: "middle", label: "MIDDLE" },
                                      { value: "right", label: "RIGHT" }]} />

            <SegmentedRadioButton label={"Vertical Alignment"}
                                  value={caption.verticalAlignment}
                                  onChange={() => {}}
                                  options={[
                                      { value: "top", label: "TOP" },
                                      { value: "center", label: "CENTER" },
                                      { value: "bottom", label: "BOTTOM" }]} />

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

                <SegmentedRadioButton label={"Effect"}
                                      value={caption.textStyle.fontEffect}
                                      onChange={() => {}}
                                      options={[
                                          { value: "shadow", label: "SHADOW" },
                                          { value: "outline", label: "OUTLINE" },
                                          { value: "none", label: "NONE" }]} />

                <label>
                    Effect Color
                    <input type="color" name={`${caption.label}-effectcolor`} value={caption.textStyle.effectColor}></input>
                </label>
            </fieldset>

            <SegmentedRadioButton label={"Text Transform"}
                                  value={caption.textTransform}
                                  onChange={() => {}}
                                  options={[
                                      { value: "upper", label: "UPPER" },
                                      { value: "lower", label: "LOWER" },
                                      { value: "alternate", label: "ALTERNATE" },
                                      { value: "none", label: "ORIGINAL" }]} />

        </details>
    );
}
