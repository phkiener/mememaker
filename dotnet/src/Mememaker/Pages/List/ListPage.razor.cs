using Mememaker.Templates;
using Microsoft.AspNetCore.Components;

namespace Mememaker.Pages.List;

public sealed partial class ListPage : ComponentBase
{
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
