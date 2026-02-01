namespace TodoApi.Models;

public class TodoItem
{
    public int Id { get; set; }
    public string Titre { get; set; } = string.Empty;
    public string? Description { get; set; }
    public bool Complete { get; set; }
    public DateTime DateCreation { get; set; }
}