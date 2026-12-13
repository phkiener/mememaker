using System.ComponentModel;
using Mememaker.Templates;
using Microsoft.AspNetCore.Components;

namespace Mememaker.Pages.Caption;

public sealed partial class RenderedCaption : ComponentBase, IDisposable
{
    private const int containerMargin = 8;

    private CaptionViewModel? subscribedCaption;
    private Dictionary<string, object?> textAttributes = [];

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

        DetermineTextAttributes();
    }

    private void OnCaptionChanged(object? sender, PropertyChangedEventArgs args)
    {
        DetermineTextAttributes();
        StateHasChanged();
    }

    private void DetermineTextAttributes()
    {
        textAttributes = [];
        textAttributes["font-family"] = Caption.FontFamily;
        textAttributes["font-size"] = Caption.FontSize;
        textAttributes["fill"] = Caption.TextColor;

        if (Caption.HorizontalAlignment is HorizontalAlignment.Center)
        {
            textAttributes["text-anchor"] = "middle";
            textAttributes["x"] = "50%";
        }

        if (Caption.VerticalAlignment is VerticalAlignment.Center)
        {
            textAttributes["dominant-baseline"] = "middle";
            textAttributes["y"] = "50%";
        }

        if (Caption.TextEffect is TextEffect.Outline)
        {
            textAttributes["stroke"] = Caption.EffectColor;
            textAttributes["stroke-width"] = "2px";
        }
    }

    public void Dispose()
    {
        if (subscribedCaption is not null)
        {
            subscribedCaption.PropertyChanged -= OnCaptionChanged;
        }
    }
}
