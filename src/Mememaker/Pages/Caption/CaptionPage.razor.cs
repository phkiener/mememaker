using Mememaker.Templates;
using Microsoft.AspNetCore.Components;
using Microsoft.JSInterop;

namespace Mememaker.Pages.Caption;

public sealed partial class CaptionPage(
    TemplateRepository templateRepository,
    NavigationManager navigationManager,
    IJSRuntime browser,
    ILogger<CaptionPage> logger) : ComponentBase, IAsyncDisposable
{

    private Template? template = null;
    private decimal imageHeight = 100;
    private decimal imageWidth = 100;

    private IJSObjectReference? module;

    [Parameter]
    [EditorRequired]
    public required string TemplateId { get; set; }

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

    protected override async Task OnAfterRenderAsync(bool firstRender)
    {
        if (module is null && template is not null)
        {
            try
            {

                module = await browser.InvokeAsync<IJSObjectReference>("import", "./Pages/Caption/CaptionPage.razor.js");
                await module.InvokeVoidAsync("register", DotNetObjectReference.Create(this));
            }
            catch (Exception ex)
            {
                logger.LogError(ex, "Failed to import clientside script for drag'n'drop.");
            }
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

    [JSInvokable]
    public void ResizeCaption(string captionId, string anchor, decimal x, decimal y)
    {
        var caption = captions.SingleOrDefault(c => c.Label == captionId);
        if (caption is null)
        {
            return;
        }

        switch (anchor)
        {
            case "n" or "nw" or "ne":
                caption.Top = Math.Clamp(0, y, caption.Bottom);
                break;

            case "s" or "sw" or "se":
                caption.Bottom = Math.Clamp(caption.Top, y, imageHeight);
                break;
        }

        switch (anchor)
        {
            case "w" or "nw" or "sw":
                caption.Left = Math.Clamp(0, x, caption.Right);
                break;

            case "e" or "ne" or "se":
                caption.Right = Math.Clamp(caption.Left, x, imageWidth);
                break;
        }
    }

    public async ValueTask DisposeAsync()
    {
        if (module is not null)
        {
            await module.DisposeAsync();
        }
    }
}
