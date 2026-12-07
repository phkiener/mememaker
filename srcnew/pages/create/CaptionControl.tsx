import type { Caption } from "../../templates";
import { SegmentedRadioButton } from "../../components/inputs/SegmentedRadioButton.tsx";
import classes from "./CaptionControl.module.css";

export interface CaptionProps {
    caption: Caption
}

export default function CaptionControl({ caption }: CaptionProps) {
    return (
        <details className={classes.captionControl}>
            <summary>
                <h4>{caption.label}</h4>
                <textarea>{caption.content}</textarea>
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
                                      { value: "left", label: (<>
                                              <svg viewBox="0 0 16 16" width="24px" height="24px">
                                                  <line x1="02" x2="14" y1="04" y2="04" stroke="black" strokeWidth="2px" />
                                                  <line x1="02" x2="10" y1="08" y2="08" stroke="black" strokeWidth="2px" />
                                                  <line x1="02" x2="14" y1="12" y2="12" stroke="black" strokeWidth="2px" />
                                              </svg>
                                          </>) },
                                      { value: "middle", label: (<>
                                              <svg viewBox="0 0 16 16" width="24px" height="24px">
                                                  <line x1="02" x2="14" y1="04" y2="04" stroke="black" strokeWidth="2px" />
                                                  <line x1="04" x2="12" y1="08" y2="08" stroke="black" strokeWidth="2px" />
                                                  <line x1="02" x2="14" y1="12" y2="12" stroke="black" strokeWidth="2px" />
                                              </svg>
                                          </>) },
                                      { value: "right", label: (<>
                                              <svg viewBox="0 0 16 16" width="24px" height="24px">
                                                  <line x1="02" x2="14" y1="04" y2="04" stroke="black" strokeWidth="2px" />
                                                  <line x1="06" x2="14" y1="08" y2="08" stroke="black" strokeWidth="2px" />
                                                  <line x1="02" x2="14" y1="12" y2="12" stroke="black" strokeWidth="2px" />
                                              </svg>
                                          </>) }]} />

            <SegmentedRadioButton label={"Vertical Alignment"}
                                  value={caption.verticalAlignment}
                                  onChange={() => {}}
                                  options={[
                                      { value: "top", label: (<>
                                              <svg viewBox="0 0 16 16" width="24px" height="24px">
                                                  <line x1="02" x2="14" y1="02" y2="02" stroke="black" strokeWidth="2px" />
                                                  <line x1="02" x2="10" y1="06" y2="06" stroke="black" strokeWidth="2px" />
                                              </svg>
                                          </>) },
                                      { value: "center", label: (<>
                                              <svg viewBox="0 0 16 16" width="24px" height="24px">
                                                  <line x1="02" x2="14" y1="06" y2="06" stroke="black" strokeWidth="2px" />
                                                  <line x1="02" x2="10" y1="10" y2="10" stroke="black" strokeWidth="2px" />
                                              </svg>
                                          </>) },
                                      { value: "bottom", label: (<>
                                              <svg viewBox="0 0 16 16" width="24px" height="24px">
                                                  <line x1="02" x2="14" y1="10" y2="10" stroke="black" strokeWidth="2px" />
                                                  <line x1="02" x2="10" y1="14" y2="14" stroke="black" strokeWidth="2px" />
                                              </svg>
                                          </>) }]} />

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
                                          { value: "shadow", label: (<>
                                                  <svg viewBox="0 0 16 16" width="24px" height="24px">
                                                      <text x="4" y="14" filter="drop-shadow(2px 2px 1px black)" fill="white" fontFamily="Impact">A</text>
                                                  </svg>
                                              </>) },
                                          { value: "outline", label: (<>
                                                  <svg viewBox="0 0 16 16" width="24px" height="24px">
                                                      <text x="4" y="14" stroke="black" fill="white" fontFamily="Impact">A</text>
                                                  </svg>
                                              </>) },
                                          { value: "none", label: (<>
                                                  <svg viewBox="0 0 16 16" width="24px" height="24px">
                                                      <text x="4" y="14" fontFamily="Impact">A</text>
                                                  </svg>
                                              </>) }]} />

                <label>
                    Effect Color
                    <input type="color" name={`${caption.label}-effectcolor`} value={caption.textStyle.effectColor}></input>
                </label>
            </fieldset>

            <SegmentedRadioButton label={"Text Transform"}
                                  value={caption.textTransform}
                                  onChange={() => {}}
                                  options={[
                                      { value: "upper", label: (<>
                                              <svg viewBox="0 0 32 16" width="48px" height="24px">
                                                  <text x="3" y="15" fontFamily="Impact">ABC</text>
                                              </svg>
                                          </>) },
                                      { value: "lower", label: (<>
                                              <svg viewBox="0 0 32 16" width="48px" height="24px">
                                                  <text x="3" y="15" fontFamily="Impact">abc</text>
                                              </svg>
                                          </>) },
                                      { value: "alternate", label: (<>
                                              <svg viewBox="0 0 32 16" width="48px" height="24px">
                                                  <text x="3" y="15" fontFamily="Impact">aBc</text>
                                              </svg>
                                          </>) },
                                      { value: "none", label: (<>
                                              <svg viewBox="0 0 32 16" width="48px" height="24px">
                                                  <text x="3" y="15" fontFamily="Impact">Abc</text>
                                              </svg>
                                          </>) }]} />

        </details>
    );
}
