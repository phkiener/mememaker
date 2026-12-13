using System.ComponentModel;
using Microsoft.AspNetCore.Components;

namespace Mememaker.Pages.Caption;

public sealed partial class RenderedCaption : ComponentBase, IDisposable
{
    private const int containerMargin = 8;

    private CaptionViewModel? subscribedCaption;

    [Parameter]
    [EditorRequired]
    public required CaptionViewModel Caption { get; set; }

    protected override void OnParametersSet()
    {
        if (!ReferenceEquals(Caption, subscribedCaption))
        {
            if (subscribedCaption is not null)
            {
                subscribedCaption.PropertyChanged -= OnCaptionChanged;
            }

            Caption.PropertyChanged += OnCaptionChanged;
            subscribedCaption = Caption;
        }
    }

    private void OnCaptionChanged(object? sender, PropertyChangedEventArgs args)
    {
        StateHasChanged();
    }

    public void Dispose()
    {
        if (subscribedCaption is not null)
        {
            subscribedCaption.PropertyChanged -= OnCaptionChanged;
        }
    }
}
