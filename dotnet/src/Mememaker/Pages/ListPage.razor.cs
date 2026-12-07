using Mememaker.Templates;
using Microsoft.AspNetCore.Components;

namespace Mememaker.Pages;

public sealed partial class ListPage : ComponentBase
{
    [Parameter]
    [EditorRequired]
    public required IEnumerable<Template> Templates { get; set; }

    [Parameter]
    [EditorRequired]
    public EventCallback<Template> OnTemplateSelected { get; set; }
}
