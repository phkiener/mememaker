using Mememaker.Templates;
using Microsoft.AspNetCore.Components;

namespace Mememaker;

public sealed partial class App(HttpClient httpClient) : ComponentBase
{
    private readonly List<Template> templates = [];

    private bool fetchingFailed = false;
    private Template? selectedTemplate;

    protected override async Task OnInitializedAsync()
    {
        try
        {
            var fetchedIndex = await httpClient.GetFromJsonAsync<TemplateIndex>("memes/index.json");
            if (fetchedIndex != null)
            {
                templates.Clear();

                foreach (var id in fetchedIndex.Ids)
                {
                    var fetchedTemplate = await httpClient.GetFromJsonAsync<Template>($"memes/{id}/manifest.json");
                    if (fetchedTemplate != null)
                    {
                        templates.Add(fetchedTemplate);
                    }
                }
            }
            else
            {
                fetchingFailed = true;
            }
        }
        catch (Exception)
        {
            fetchingFailed = true;
        }
    }

    private sealed record TemplateIndex(string[] Ids);

    private void SelectTemplate(Template template)
    {
        selectedTemplate = template;
    }
}
