using System.ComponentModel;
using Mememaker.Templates;
using Mememaker.Templates.Model;
using Microsoft.AspNetCore.Components;

namespace Mememaker.Pages.Caption;

public sealed partial class RenderedCaption : ComponentBase, IDisposable
{
    private const int containerMargin = 24;

    private CaptionViewModel? subscribedCaption;
    private Dictionary<string, object?> textAttributes = [];
    private Dictionary<string, object?> spanAttributes = [];
    private decimal[] spanOffsets = [];
    private string[] textSpans = [];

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

        PrepareTextContent();
    }

    private void OnCaptionChanged(object? sender, PropertyChangedEventArgs args)
    {
        PrepareTextContent();
        StateHasChanged();
    }

    private void PrepareTextContent()
    {
        Func<string, string> textTransform = Caption.TextTransform switch
        {
            TextTransform.Uppercase => static x => x.ToUpperInvariant(),
            TextTransform.Lowercase => static x => x.ToLowerInvariant(),
            TextTransform.AlternateCase => AlternateCase,
            _ => static x => x
        };

        textSpans = textTransform(Caption.Content).Split('\n');

        textAttributes = [];

        textAttributes["font-family"] = Caption.FontFamily;
        textAttributes["font-size"] = Caption.FontSize;
        textAttributes["fill"] = Caption.TextColor;
        textAttributes["stroke"] = "none";

        if (Caption.TextEffect is TextEffect.Outline)
        {
            textAttributes["stroke"] = Caption.EffectColor;
            textAttributes["stroke-width"] = "2px";
        }

        if (Caption.TextEffect is TextEffect.Shadow)
        {
            textAttributes["filter"] = $"drop-shadow(2px 2px 2px {Caption.EffectColor})";
        }

        spanAttributes = [];
        if (Caption.HorizontalAlignment is HorizontalAlignment.Center)
        {
            spanAttributes["text-anchor"] = "middle";
            spanAttributes["x"] = "50%";
        }

        if (Caption.HorizontalAlignment is HorizontalAlignment.Left)
        {
            spanAttributes["text-anchor"] = "start";
            spanAttributes["x"] = "0";
        }

        if (Caption.HorizontalAlignment is HorizontalAlignment.Right)
        {
            spanAttributes["text-anchor"] = "end";
            spanAttributes["x"] = "100%";
        }

        if (Caption.VerticalAlignment is VerticalAlignment.Center)
        {
            spanAttributes["dominant-baseline"] = "central";
            spanAttributes["y"] = "50%";

            spanOffsets = Enumerable.Range(0, textSpans.Length)
                .Select(i => i - (textSpans.Length - 1) / 2m)
                .ToArray();
        }

        if (Caption.VerticalAlignment is VerticalAlignment.Top)
        {
            spanAttributes["dominant-baseline"] = "text-before-edge";
            spanAttributes["y"] = "0";

            spanOffsets = Enumerable.Range(0, textSpans.Length)
                .Select(decimal.CreateSaturating)
                .ToArray();
        }

        if (Caption.VerticalAlignment is VerticalAlignment.Bottom)
        {
            spanAttributes["dominant-baseline"] = "text-after-edge";
            spanAttributes["y"] = "100%";

            spanOffsets = Enumerable.Range(0, textSpans.Length)
                .Select(i => 0m - (textSpans.Length - 1 - i))
                .ToArray();
        }


    }

    public void Dispose()
    {
        if (subscribedCaption is not null)
        {
            subscribedCaption.PropertyChanged -= OnCaptionChanged;
        }
    }

    private static string AlternateCase(string input)
    {
        var characters = input.ToCharArray();
        var upper = false;

        for (var i = 0; i < characters.Length; ++i)
        {
            ref var current = ref characters[i];
            if (char.IsWhiteSpace(current))
            {
                continue;
            }

            current = upper ? char.ToUpperInvariant(current) : char.ToLowerInvariant(current);
            upper = !upper;
        }

        return new string(characters);
    }
}
