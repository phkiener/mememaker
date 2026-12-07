namespace Mememaker.Templates;

public sealed record Caption(
    string Label,
    string Content,
    Position Position,
    HorizontalAlignment HorizontalAlignment,
    VerticalAlignment VerticalAlignment,
    TextStyle TextStyle);
