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
    private string imageUrl = "";
    private ExportDialog? exportDialog;

    protected override async Task OnParametersSetAsync()
    {
        template = await templateRepository.GetTemplateAsync(TemplateId);
        if (template is null)
        {
            navigationManager.NotFound();
            return;
        }

        imageUrl = template.ImageUrl;
        captions = template.Captions.Select(t => new CaptionViewModel(t)).ToList();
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
    public void ResizeCaption(string captionId, string anchor, double x, double y)
    {
        var caption = captions.SingleOrDefault(c => c.Label == captionId);
        if (caption is null)
        {
            return;
        }

        // TODO: Do sum maths. When the caption is rotated, we need to adjust the position a bit so that the handle stays on the cursor.

        switch (anchor)
        {
            case "n" or "nw" or "ne":
                caption.Top = Math.Clamp(0, decimal.CreateSaturating(y), caption.Bottom);
                break;

            case "s" or "sw" or "se":
                caption.Bottom = Math.Clamp(caption.Top, decimal.CreateSaturating(y), imageHeight);
                break;
        }

        switch (anchor)
        {
            case "w" or "nw" or "sw":
                caption.Left = Math.Clamp(0, decimal.CreateSaturating(x), caption.Right);
                break;

            case "e" or "ne" or "se":
                caption.Right = Math.Clamp(caption.Left, decimal.CreateSaturating(x), imageWidth);
                break;
        }
    }

    [JSInvokable]
    public void RotateCaption(string captionId, string anchor, double x, double y)
    {
        var caption = captions.SingleOrDefault(c => c.Label == captionId);
        if (caption is null)
        {
            return;
        }

        var centerY = double.CreateSaturating(caption.Top + (caption.Bottom - caption.Top) / 2);
        var centerX = double.CreateSaturating(caption.Left + (caption.Right - caption.Left) / 2);

        var rotation = Math.Atan2(y - centerY, x - centerX);

        // Using atan2 computes the angle to the x-axis.
        // Depending on the anchor we're holding, this is not exactly what we need - so we add an offset
        // to the actual rotation, in incremental 90° steps counter-clockwise.
        // This way, we get the rotation to the best matching axis based on the anchor we're holding.
        var offset = anchor switch
        {
            "e" => 0 * Math.PI,
            "n" => 0.5 * Math.PI,
            "w" => 1 * Math.PI,
            "s" => 1.5 * Math.PI,
            _ => 0
        };

        caption.Rotation = decimal.CreateSaturating(double.RadiansToDegrees(offset + rotation));
    }

    [JSInvokable]
    public void MoveCaption(string captionId, double offsetX, double offsetY, double x, double y)
    {
        var caption = captions.SingleOrDefault(c => c.Label == captionId);
        if (caption is null)
        {
            return;
        }

        var height = caption.Bottom - caption.Top;
        var width = caption.Right - caption.Left;

        caption.Top = Math.Clamp(0, decimal.CreateSaturating(y), imageHeight) - decimal.CreateSaturating(offsetY);
        caption.Bottom = Math.Clamp(0, decimal.CreateSaturating(y), imageHeight) - decimal.CreateSaturating(offsetY) + height;

        caption.Left = Math.Clamp(0, decimal.CreateSaturating(x), imageWidth) - decimal.CreateSaturating(offsetX);
        caption.Right = Math.Clamp(0, decimal.CreateSaturating(x), imageWidth) - decimal.CreateSaturating(offsetX) + width;
    }

    public async ValueTask DisposeAsync()
    {
        if (module is not null)
        {
            await module.DisposeAsync();
        }
    }
}
