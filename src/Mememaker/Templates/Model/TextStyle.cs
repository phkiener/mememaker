namespace Mememaker.Templates.Model;

public sealed record TextStyle(
    string FontFamily,
    int FontSize,
    TextTransform TextTransform,
    TextEffect TextEffect,
    string TextColor,
    string EffectColor);
