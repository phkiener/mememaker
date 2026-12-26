using System.Diagnostics.CodeAnalysis;
using System.Text.Json;
using System.Text.Json.Serialization;

namespace Mememaker.Templates;

public sealed class TemplateRepository(HttpClient client)
{
    private static readonly JsonSerializerOptions serializerOptions = new()
    {
        PropertyNameCaseInsensitive = true,
        Converters = { new JsonStringEnumConverter(JsonNamingPolicy.CamelCase) }
    };

    private List<Template>? cachedTemplates;

    public async Task<Template?> GetTemplateAsync(string id, CancellationToken cancellationToken = default)
    {
        await LoadTemplatesAsync(cancellationToken);

        return cachedTemplates.SingleOrDefault(t => t.Id == id);
    }

    public async Task<IReadOnlyCollection<Template>> GetTemplatesAsync(CancellationToken cancellationToken = default)
    {
        await LoadTemplatesAsync(cancellationToken);

        return cachedTemplates;
    }

    [MemberNotNull(nameof(cachedTemplates))]
    private async ValueTask LoadTemplatesAsync(CancellationToken cancellationToken = default)
    {
        if (cachedTemplates is not null)
        {
            return;
        }

        var fetchedIndex = await client.GetFromJsonAsync<TemplateIndex>(
            requestUri: "memes/index.json",
            options: serializerOptions,
            cancellationToken: cancellationToken);

        if (fetchedIndex != null)
        {
            cachedTemplates = new List<Template>(capacity: fetchedIndex.Ids.Length);

            foreach (var id in fetchedIndex.Ids)
            {
                var fetchedTemplate = await client.GetFromJsonAsync<Template>(
                    requestUri: $"memes/{id}/manifest.json",
                    options: serializerOptions,
                    cancellationToken: cancellationToken);

                if (fetchedTemplate != null)
                {
                    cachedTemplates.Add(fetchedTemplate with { ImageUrl = $"{client.BaseAddress}memes/{id}/{fetchedTemplate.ImageUrl}" });
                }
            }
        }
        else
        {
            throw new InvalidOperationException("Could not fetch meme index file.");
        }
    }

    private sealed record TemplateIndex(string[] Ids);
}
