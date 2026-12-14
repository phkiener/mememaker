using Microsoft.AspNetCore.Components;

namespace Mememaker.Pages.List;

public sealed partial class PageHeader : ComponentBase
{
    private static readonly string[] Subtitles = [
        "Dankin' Donuts",
        "Can I Haz Meme?",
        "All Your Memes Are Belong To Us",
        "Much Meme, Such Maker, Very Wow",
        "One Does Not Simply Make a Meme",
        "Never Gonna Meme You Up...",
        "You Know, I'm Something of a Memelord Myself",
        "This Bad Boy Can Fit So Many Memes!",
        "Where Meme?",
        "Everywhere I go... I See His Memes",
        "Meme Me Up, Scotty!"
    ];

    private string title = "";
    private string chosenSubtitle = "";

    protected override void OnInitialized()
    {
        title = "mememaker";
        chosenSubtitle = Random.Shared.GetItems(Subtitles, 1).Single();
    }
}
