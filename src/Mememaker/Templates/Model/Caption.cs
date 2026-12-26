namespace Mememaker.Templates.Model;

public sealed record Caption(
    string Label,
    string Content,
    bool Visible,
    Position Position,
    HorizontalAlignment HorizontalAlignment,
    VerticalAlignment VerticalAlignment,
    TextStyle TextStyle);
