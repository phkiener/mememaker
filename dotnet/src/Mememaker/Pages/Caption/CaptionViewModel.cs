using System.ComponentModel;
using System.Runtime.CompilerServices;

namespace Mememaker.Pages.Caption;

public class CaptionViewModel(string label) : INotifyPropertyChanged
{
    public CaptionViewModel(Templates.Caption caption) : this(caption.Label)
    {
        Content = caption.Content;
        Visible = true;
    }

    public string Label { get; } = label;
    public string Content { get; set => SetField(ref field, value); } = "";
    public bool Visible { get; set => SetField(ref field, value); } = true;

    public event PropertyChangedEventHandler? PropertyChanged;

    private void SetField<T>(ref T field, T value, [CallerMemberName] string? propertyName = null)
    {
        if (EqualityComparer<T>.Default.Equals(field, value))
        {
            return;
        }

        field = value;
        PropertyChanged?.Invoke(this, new PropertyChangedEventArgs(propertyName));
    }
}
