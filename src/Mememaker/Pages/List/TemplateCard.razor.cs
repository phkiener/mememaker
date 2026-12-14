using Mememaker.Templates;
using Microsoft.AspNetCore.Components;

namespace Mememaker.Pages.List;

public sealed partial class TemplateCard : ComponentBase
{
    [Parameter]
    [EditorRequired]
    public required Template Template { get; set; }

    [Parameter]
    public EventCallback<Template> OnClick { get; set; }

    private Task OnCaptionButtonClicked()
    {
        return OnClick.InvokeAsync(Template);
    }
}
