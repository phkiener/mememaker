namespace Mememaker.Templates.Model;

public readonly record struct Position(
    decimal Top,
    decimal Left,
    decimal Right,
    decimal Bottom,
    decimal Rotation);
