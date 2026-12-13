using System.Text.Json;
using System.Text.Json.Serialization;
using Mememaker.Templates;
using Microsoft.AspNetCore.Components;

namespace Mememaker;

public sealed partial class App(HttpClient httpClient) : ComponentBase
{
    private readonly List<Template> templates = [];
    private static readonly JsonSerializerOptions serializerOptions = new()
    {
        PropertyNameCaseInsensitive = true,
        Converters = { new JsonStringEnumConverter(JsonNamingPolicy.CamelCase) }
    };

    private Exception? fetchingFailed;
    private Template? selectedTemplate;

    protected override async Task OnInitializedAsync()
    {
        try
        {
            var fetchedIndex = await httpClient.GetFromJsonAsync<TemplateIndex>("memes/index.json", serializerOptions);
            if (fetchedIndex != null)
            {
                templates.Clear();

                foreach (var id in fetchedIndex.Ids)
                {
                    var fetchedTemplate = await httpClient.GetFromJsonAsync<Template>($"memes/{id}/manifest.json", serializerOptions);
                    if (fetchedTemplate != null)
                    {
                        templates.Add(fetchedTemplate with { ImageUrl = $"{httpClient.BaseAddress}memes/{id}/{fetchedTemplate.ImageUrl}" });
                    }
                }
            }
            else
            {
                fetchingFailed = new InvalidOperationException("Could not fetch meme index file.");
                return;
            }
        }
        catch (Exception exception)
        {
            fetchingFailed = exception;
            return;
        }

        fetchingFailed = null;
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
