using Mememaker.Templates;
using Microsoft.AspNetCore.Components;

namespace Mememaker.Pages;

public sealed partial class CaptionPage : ComponentBase
{
    [Parameter]
    [EditorRequired]
    public required Template Template { get; set; }

    [Parameter]
    [EditorRequired]
    public required EventCallback OnFinish { get; set; }
}
