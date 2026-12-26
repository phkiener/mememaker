using Mememaker.Templates;
using Microsoft.AspNetCore.Components;

namespace Mememaker.Pages.List;

public sealed partial class ListPage(TemplateRepository templateRepository) : ComponentBase
{
    private IReadOnlyCollection<Template> allTemplates = [];
    private List<Template> filteredTemplates = [];
    private string searchFilter = string.Empty;

    [Parameter]
    [EditorRequired]
    public EventCallback<Template> OnTemplateSelected { get; set; }

    protected override async Task OnInitializedAsync()
    {
        allTemplates = await templateRepository.GetTemplatesAsync();
        ApplyFilter();
    }

    private void ApplyFilter()
    {
        if (searchFilter is "")
        {
            filteredTemplates = allTemplates.ToList();
            return;
        }

        filteredTemplates = allTemplates.Where(IsMatch).ToList();
    }

    private bool IsMatch(Template template)
    {
        return searchFilter is "" || template.Title.Contains(searchFilter, StringComparison.OrdinalIgnoreCase);
    }
}
