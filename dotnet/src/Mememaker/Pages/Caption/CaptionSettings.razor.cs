using Microsoft.AspNetCore.Components;

namespace Mememaker.Pages.Caption;

public sealed partial class CaptionSettings : ComponentBase
{
    [Parameter]
    [EditorRequired]
    public required CaptionViewModel Caption { get; set; }
}
