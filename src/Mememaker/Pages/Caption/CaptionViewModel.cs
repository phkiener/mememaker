using System.ComponentModel;
using System.Runtime.CompilerServices;
using Mememaker.Templates;
using Mememaker.Templates.Model;

namespace Mememaker.Pages.Caption;

public class CaptionViewModel : INotifyPropertyChanged
{
    public CaptionViewModel(Templates.Model.Caption caption)
    {
        Label = caption.Label;
        Content = caption.Content;
        Visible = caption.Visible;
        Highlighted = false;

        Top = caption.Position.Top;
        Left = caption.Position.Left;
        Right = caption.Position.Right;
        Bottom = caption.Position.Bottom;
        Rotation = caption.Position.Rotation;

        HorizontalAlignment = caption.HorizontalAlignment;
        VerticalAlignment = caption.VerticalAlignment;

        FontFamily = caption.TextStyle.FontFamily;
        FontSize = caption.TextStyle.FontSize;
        TextTransform = caption.TextStyle.TextTransform;
        TextEffect = caption.TextStyle.TextEffect;
        TextColor = caption.TextStyle.TextColor;
        EffectColor = caption.TextStyle.EffectColor;
    }

    public string Label { get; }
    public string Content { get; set => SetField(ref field, value); }
    public bool Visible { get; set => SetField(ref field, value); }
    public bool Highlighted { get; set => SetField(ref field, value); }

    public decimal Top { get; set => SetField(ref field, value); }
    public decimal Left { get; set => SetField(ref field, value); }
    public decimal Right { get; set => SetField(ref field, value); }
    public decimal Bottom { get; set => SetField(ref field, value); }
    public decimal Rotation { get; set => SetField(ref field, value); }

    public HorizontalAlignment HorizontalAlignment { get; set => SetField(ref field, value); }
    public VerticalAlignment VerticalAlignment { get; set => SetField(ref field, value); }

    public string FontFamily { get; set => SetField(ref field, value); }
    public int FontSize { get; set => SetField(ref field, value); }
    public TextTransform TextTransform { get; set => SetField(ref field, value); }
    public TextEffect TextEffect { get; set => SetField(ref field, value); }
    public string TextColor { get; set => SetField(ref field, value); }
    public string EffectColor { get; set => SetField(ref field, value); }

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
