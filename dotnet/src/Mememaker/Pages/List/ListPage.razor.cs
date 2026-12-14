using Mememaker.Templates;
using Microsoft.AspNetCore.Components;

namespace Mememaker.Pages.List;

public sealed partial class ListPage : ComponentBase
{
    private static readonly string[] Subtitles = [
        "Dankin' Donuts",
        "Can I Haz Meme?",
        "All Your Meme Are Belong To Us",
        "Much Meme, Such Maker, Very Wow",
        "One Does Not Simply Make a Meme",
        "Never Gonna Meme You Up...",
        "You Know, I'm Something of a Memelord Myself",
        "This Bad Boy Can Fit So Many Memes!",
        "Where Meme?",
        "Everywhere I go... I See His Memes",
        "Meme Me Up, Scotty!"
    ];
    private IEnumerable<Template> filteredTemplates = [];
    private string searchFilter = string.Empty;

    [Parameter]
    [EditorRequired]
    public required IEnumerable<Template> Templates { get; set; }

    [Parameter]
    [EditorRequired]
    public EventCallback<Template> OnTemplateSelected { get; set; }

    protected override void OnInitialized()
    {
        filteredTemplates = Templates;
    }

    private void ApplyFilter()
    {
        if (searchFilter is "")
        {
            filteredTemplates = Templates;
            return;
        }

        filteredTemplates = Templates.Where(t => t.Title.Contains(searchFilter, StringComparison.OrdinalIgnoreCase)).ToList();
    }
}
