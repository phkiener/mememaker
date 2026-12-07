import type { Caption } from "@/templates";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Separator } from "@/components/ui/separator.tsx";
import { Field, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field.tsx";
import * as Lucide from "lucide-react";
import { ButtonGroup } from "@/components/ui/button-group.tsx";
import { Toggle } from "@/components/ui/toggle.tsx";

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

                    <FieldGroup className="p-2">
                        <FieldSet>
                            <FieldLegend>Position</FieldLegend>
                            <FieldGroup className="grid grid-cols-[min-content_1fr] px-2 gap-y-3">
                                <Field className="grid col-span-full grid-cols-subgrid">
                                    <FieldLabel>Top</FieldLabel>
                                    <Input type="number" value={caption.position.top} step="0.1" />
                                </Field>

                                <Field className="grid col-span-full grid-cols-subgrid">
                                    <FieldLabel>Left</FieldLabel>
                                    <Input type="number" value={caption.position.left} step="0.1" />
                                </Field>

                                <Field className="grid col-span-full grid-cols-subgrid">
                                    <FieldLabel>Bottom</FieldLabel>
                                    <Input type="number" value={caption.position.bottom} step="0.1" />
                                </Field>

                                <Field className="grid col-span-full grid-cols-subgrid">
                                    <FieldLabel>Right</FieldLabel>
                                    <Input type="number" value={caption.position.right} step="0.1" />
                                </Field>

                                <Field className="grid col-span-full grid-cols-subgrid">
                                    <FieldLabel>Rotation</FieldLabel>
                                    <Input type="number" value={caption.position.rotation} step="0.1" />
                                </Field>
                            </FieldGroup>
                        </FieldSet>

                        <FieldSet>
                            <FieldLegend>Text</FieldLegend>

                            <Field className="grid col-span-full grid-cols-subgrid">
                                <FieldLabel>Horizontal Alignment</FieldLabel>
                                <ButtonGroup>
                                    <Toggle variant="outline" pressed={caption.horizontalAlignment === "left"}><Lucide.AlignStartVertical /></Toggle>
                                    <Toggle variant="outline" pressed={caption.horizontalAlignment === "middle"}><Lucide.AlignCenterVertical /></Toggle>
                                    <Toggle variant="outline" pressed={caption.horizontalAlignment === "right"}><Lucide.AlignEndVertical /></Toggle>
                                </ButtonGroup>
                            </Field>

                            <Field className="grid col-span-full grid-cols-subgrid">
                                <FieldLabel>Vertical Alignment</FieldLabel>
                                <ButtonGroup>
                                    <Toggle variant="outline" pressed={caption.verticalAlignment === "top"}><Lucide.AlignStartHorizontal /></Toggle>
                                    <Toggle variant="outline" pressed={caption.verticalAlignment === "center"}><Lucide.AlignCenterHorizontal /></Toggle>
                                    <Toggle variant="outline" pressed={caption.verticalAlignment === "bottom"}><Lucide.AlignEndHorizontal /></Toggle>
                                </ButtonGroup>
                            </Field>
                        </FieldSet>
                    </FieldGroup>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    );
}
