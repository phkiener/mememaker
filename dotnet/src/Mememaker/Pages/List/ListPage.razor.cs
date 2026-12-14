using Mememaker.Templates;
using Microsoft.AspNetCore.Components;

namespace Mememaker.Pages.List;

public sealed partial class ListPage : ComponentBase
{
    private List<Template> filteredTemplates = [];
    private string searchFilter = string.Empty;

    [Parameter]
    [EditorRequired]
    public required IEnumerable<Template> Templates { get; set; }

    [Parameter]
    [EditorRequired]
    public EventCallback<Template> OnTemplateSelected { get; set; }

    protected override void OnParametersSet()
    {
        ApplyFilter();
    }

    private void ApplyFilter()
    {
        if (searchFilter is "")
        {
            filteredTemplates = Templates.ToList();
            return;
        }

        filteredTemplates = Templates.Where(IsMatch).ToList();
    }

    private bool IsMatch(Template template)
    {
        return searchFilter is "" || template.Title.Contains(searchFilter, StringComparison.OrdinalIgnoreCase);
    }
}
