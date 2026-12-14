using Microsoft.AspNetCore.Components;

namespace Mememaker.Pages.List;

public sealed partial class TemplateGrid : ComponentBase
{
    [Parameter]
    [EditorRequired]
    public required RenderFragment ChildContent { get; set; }
}
