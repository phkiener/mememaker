using Microsoft.AspNetCore.Components;

namespace Mememaker.Pages.Caption;

public sealed partial class LabeledControl : ComponentBase
{
    [Parameter]
    [EditorRequired]
    public required string Label { get; set; }

    [Parameter]
    [EditorRequired]
    public required RenderFragment ChildContent { get; set; }
}
