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
                        templates.Add(fetchedTemplate with { ImageUrl = $"{httpClient.BaseAddress}memes/{id}/{fetchedTemplate.ImageUrl}" });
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

        if (templates.Count >= 1)
        {
            for (var i = 0; i < 10; i++)
            {
                templates.Add(templates.Last());
            }
        }
    }

    private sealed record TemplateIndex(string[] Ids);

    private void SelectTemplate(Template template)
    {
        selectedTemplate = template;
    }
}
