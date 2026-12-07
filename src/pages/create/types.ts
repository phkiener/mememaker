import type { HorizontalAlignment, Position, TextStyle, TextTransform, VerticalAlignment } from "@/templates";

export interface CaptionInstance {
    label: string;
    content: string;

    visible: boolean;
    position: Position;

    horizontalAlignment: HorizontalAlignment;
    verticalAlignment: VerticalAlignment;

    textStyle: TextStyle;
    textTransform: TextTransform;
}

export interface TemplateInstance {
    title: string;

    imageUrl: string;
    captionIds: string[];
    captions: { [key: string]: CaptionInstance }
}
