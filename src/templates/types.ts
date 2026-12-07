export type HorizontalAlignment = "left" | "middle" | "right";
export type VerticalAlignment = "top" | "center" | "bottom";
export type FontEffect = "background" | "shadow" | "outline" | "none";
export type TextTransform = "upper" | "lower" | "alternate" | "none";

export interface Position {
    top: number;
    left: number;
    right: number;
    bottom: number;
    rotation: number;
}

export interface TextStyle {
    fontFamily: string;
    fontSize: number;
    fontColor: string;

    fontEffect: FontEffect;
    effectColor: string;
}

export interface Caption {
    label: string;
    content: string;

    visible: boolean;
    position: Position;

    horizontalAlignment: HorizontalAlignment;
    verticalAlignment: VerticalAlignment;

    textStyle: TextStyle;
    textTransform: TextTransform;
}

export interface Template {
    id: string;
    title: string;
    tags: string[];

    imageUrl: string;
    captions: Caption[];
}
