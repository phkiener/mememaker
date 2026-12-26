using Mememaker.Templates;
using Microsoft.AspNetCore.Components;
using Microsoft.JSInterop;

namespace Mememaker.Pages.Caption;

public sealed partial class CaptionPage(
    TemplateRepository templateRepository,
    NavigationManager navigationManager,
    IJSRuntime browser) : ComponentBase
{
    private decimal imageHeight = 100;
    private decimal imageWidth = 100;

    private Template? template = null;

    [Parameter]
    [EditorRequired]
    public required string TemplateId { get; set; }

    [Parameter]
    [EditorRequired]
    public required EventCallback OnFinish { get; set; }

    private List<CaptionViewModel> captions = [];
    private ExportDialog? exportDialog;

    protected override async Task OnParametersSetAsync()
    {
        template = await templateRepository.GetTemplateAsync(TemplateId);
        captions = template?.Captions.Select(t => new CaptionViewModel(t)).ToList() ?? [];

        if (template is null)
        {
            navigationManager.NotFound();
        }
    }

    private async Task HandleImageLoaded()
    {
        try
        {
            var imageReference = await browser.InvokeAsync<IJSObjectReference>("document.querySelector", "#preview > img");
            imageWidth = await imageReference.GetValueAsync<decimal>("naturalWidth");
            imageHeight = await imageReference.GetValueAsync<decimal>("naturalHeight");
        }
        catch (Exception e)
        {
            Console.WriteLine(e);
        }
    }
}
