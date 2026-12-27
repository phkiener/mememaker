using Microsoft.AspNetCore.Components;
using Microsoft.JSInterop;

namespace Mememaker.Pages.Caption;

public sealed partial class ExportDialog(IJSRuntime js, ILogger<ExportDialog> logger) : ComponentBase, IAsyncDisposable
{
    private IJSObjectReference? module;
    private const string canvasId = "export";
    private const string dialogId = "exportdialog";

    [Parameter]
    [EditorRequired]
    public required string ImageSelector { get; set; }

    [Parameter]
    [EditorRequired]
    public required string CaptionSelector { get; set; }

    protected override async Task OnAfterRenderAsync(bool firstRender)
    {
        if (firstRender)
        {
            try
            {
                module = await js.InvokeAsync<IJSObjectReference>("import", "./Pages/Caption/ExportDialog.razor.js");
            }
            catch (Exception ex)
            {
                logger.LogError(ex, "Failed to import clientside script for export.");
            }
        }
    }

    public async Task ShowExportAsync()
    {
        if (module is null)
        {
            return;
        }

        try
        {
            await module.InvokeVoidAsync("renderImage", ImageSelector, CaptionSelector, $"#{canvasId}");
        }
        catch (Exception ex)
        {
            logger.LogError(ex, "Failed to render the full image.");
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
