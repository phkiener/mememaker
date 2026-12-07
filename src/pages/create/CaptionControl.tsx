import type { Caption } from "@/templates";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Separator } from "@/components/ui/separator.tsx";
import { Field, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field.tsx";
import * as Lucide from "lucide-react";
import { ButtonGroup } from "@/components/ui/button-group.tsx";
import { Toggle } from "@/components/ui/toggle.tsx";
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox.tsx";

export interface CaptionProps {
    caption: Caption
}

export default function CaptionControl({ caption }: CaptionProps) {
    return (
        <Accordion className="w-full rounded-md border">
            <AccordionItem>
                <AccordionTrigger className="flex flex-row items-center gap-4 px-2">
                    <h4>{caption.label}</h4>
                    <Input className="w-full resize-y" value={caption.content} />
                </AccordionTrigger>
                <AccordionContent>
                    <Separator />

                    <FieldGroup className="p-3 grid grid-cols-5">
                        <Field>
                            <FieldLabel>Top</FieldLabel>
                            <Input type="number" value={caption.position.top} step="0.1" />
                        </Field>

                        <Field>
                            <FieldLabel>Left</FieldLabel>
                            <Input type="number" value={caption.position.left} step="0.1" />
                        </Field>

                        <Field>
                            <FieldLabel>Buttom</FieldLabel>
                            <Input type="number" value={caption.position.bottom} step="0.1" />
                        </Field>

                        <Field>
                            <FieldLabel>Right</FieldLabel>
                            <Input type="number" value={caption.position.right} step="0.1" />
                        </Field>

                        <Field>
                            <FieldLabel>Rotation</FieldLabel>
                            <Input type="number" value={caption.position.rotation} step="0.1" />
                        </Field>
                    </FieldGroup>

                    <FieldGroup className="p-3 grid grid-cols-2">
                        <Field>
                            <FieldLabel>Font</FieldLabel>

                            <div className="w-full flex flex-row items-center gap-4">
                                <Combobox value={caption.textStyle.fontFamily} items={["Impact", "Arial", "Comic Sans MS", "monospace"]}>
                                    <ComboboxInput className="w-full" />
                                    <ComboboxContent>
                                        <ComboboxEmpty>No fonts found.</ComboboxEmpty>
                                        <ComboboxList>
                                            {item => <ComboboxItem key={item} value={item} style={ { fontFamily: item } }>{item}</ComboboxItem>}
                                        </ComboboxList>
                                    </ComboboxContent>
                                </Combobox>

                                <Input type="number" value={caption.textStyle.fontSize} step="1" className="w-3xs" />

                                <Input type="color" value={caption.textStyle.fontColor} className="w-3xs" />
                            </div>
                        </Field>

                        <Field>
                            <FieldLabel>Effect</FieldLabel>

                            <div className="w-full flex flex-row items-center gap-4">
                                <ButtonGroup>
                                    <Toggle variant="outline" pressed={caption.textStyle.fontEffect === "background"}>Background</Toggle>
                                    <Toggle variant="outline" pressed={caption.textStyle.fontEffect === "shadow"}>Shadow</Toggle>
                                    <Toggle variant="outline" pressed={caption.textStyle.fontEffect === "outline"}>Outline</Toggle>
                                    <Toggle variant="outline" pressed={caption.textStyle.fontEffect === "none"}>None</Toggle>
                                </ButtonGroup>

                                <Input type="color" value={caption.textStyle.effectColor} className="w-3xs" />
                            </div>
                        </Field>
                    </FieldGroup>

                    <FieldGroup className="p-3 grid grid-cols-4">
                        <Field>
                            <FieldLabel>Alignment</FieldLabel>

                            <div className="w-full flex flex-row items-center gap-2">
                                <ButtonGroup>
                                    <Toggle variant="outline" pressed={caption.horizontalAlignment === "left"}><Lucide.AlignStartVertical /></Toggle>
                                    <Toggle variant="outline" pressed={caption.horizontalAlignment === "middle"}><Lucide.AlignCenterVertical /></Toggle>
                                    <Toggle variant="outline" pressed={caption.horizontalAlignment === "right"}><Lucide.AlignEndVertical /></Toggle>
                                </ButtonGroup>

                                <ButtonGroup>
                                    <Toggle variant="outline" pressed={caption.verticalAlignment === "top"}><Lucide.AlignStartHorizontal /></Toggle>
                                    <Toggle variant="outline" pressed={caption.verticalAlignment === "center"}><Lucide.AlignCenterHorizontal /></Toggle>
                                    <Toggle variant="outline" pressed={caption.verticalAlignment === "bottom"}><Lucide.AlignEndHorizontal /></Toggle>
                                </ButtonGroup>
                            </div>
                        </Field>

                        <Field>
                            <FieldLabel>Transform</FieldLabel>

                            <div className="w-full flex flex-row items-center gap-2">
                                <ButtonGroup>
                                    <Toggle variant="outline" pressed={caption.textTransform === "upper"}>ABC</Toggle>
                                    <Toggle variant="outline" pressed={caption.textTransform === "lower"}>abc</Toggle>
                                    <Toggle variant="outline" pressed={caption.textTransform === "alternate"}>aBc</Toggle>
                                    <Toggle variant="outline" pressed={caption.textTransform === "none"}>Keep</Toggle>
                                </ButtonGroup>
                            </div>
                        </Field>
                    </FieldGroup>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    );
}
