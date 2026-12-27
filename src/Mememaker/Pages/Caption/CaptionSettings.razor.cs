using System.ComponentModel;
using Microsoft.AspNetCore.Components;

namespace Mememaker.Pages.Caption;

public sealed partial class CaptionSettings : ComponentBase, IDisposable
{
    private static readonly string[] ObservedProperties = [
        nameof(Caption.Top),
        nameof(Caption.Left),
        nameof(Caption.Right),
        nameof(Caption.Bottom),
        nameof(Caption.Rotation),
    ];

    [Parameter]
    [EditorRequired]
    public required CaptionViewModel Caption { get; set; }

    [Parameter]
    public EventCallback<CaptionViewModel> OnDelete { get; set; }

    protected override void OnAfterRender(bool firstRender)
    {
        if (firstRender)
        {
            Caption.PropertyChanged += OnPropertyChanged;
        }
    }

    private void OnPropertyChanged(object? sender, PropertyChangedEventArgs args)
    {
        if (ObservedProperties.Contains(args.PropertyName))
        {
            StateHasChanged();
        }
    }

    public void Dispose()
    {
        Caption.PropertyChanged -= OnPropertyChanged;
    }

    private Task DeleteClicked()
    {
        return OnDelete.InvokeAsync(Caption);
    }
}
