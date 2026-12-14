using Microsoft.AspNetCore.Components;

namespace Mememaker.Pages.Caption;

public sealed partial class PageHeader : ComponentBase
{
    [Parameter]
    [EditorRequired]
    public required string Title { get; set; }

    [Parameter]
    public EventCallback OnBackClick { get; set; }
}
