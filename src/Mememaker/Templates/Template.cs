namespace Mememaker.Templates;

public sealed record Template(
    string Id,
    string Title,
    string[] Tags,
    string ImageUrl,
    Caption[] Captions);
