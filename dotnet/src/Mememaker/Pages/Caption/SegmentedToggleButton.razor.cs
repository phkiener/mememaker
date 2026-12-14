using System.Diagnostics.CodeAnalysis;
using Microsoft.AspNetCore.Components;
using Microsoft.AspNetCore.Components.Forms;

namespace Mememaker.Pages.Caption;

public sealed partial class SegmentedToggleButton<T> : InputBase<T> where T : struct, Enum
{
    [Parameter]
    public RenderFragment<T>? ChildContent { get; set; }

    protected override bool TryParseValueFromString(string? value, out T result, [NotNullWhen(false)] out string? validationErrorMessage)
    {
        if (Enum.TryParse<T>(value, ignoreCase: true, out var parsedEnum))
        {
            result = parsedEnum;
            validationErrorMessage = null;

            return true;
        }

        result = default;
        validationErrorMessage = $"{value} is not a valid {typeof(T).Name}";

        return false;
    }

    private void HandleChange(ChangeEventArgs changeEvent)
    {
        if (changeEvent.Value is string text)
        {
            CurrentValueAsString = text;
        }
    }
}
