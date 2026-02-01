using Microsoft.EntityFrameworkCore;
using TodoApi.Models;

namespace TodoApi.Data;

public class TodoContext : DbContext
{
    public TodoContext(DbContextOptions<TodoContext> options) : base(options) { }
    
    public DbSet<TodoItem> Todos { get; set; } = null!;

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<TodoItem>().ToTable("todos");
        modelBuilder.Entity<TodoItem>().Property(t => t.Id).HasColumnName("id");
        modelBuilder.Entity<TodoItem>().Property(t => t.Titre).HasColumnName("titre");
        modelBuilder.Entity<TodoItem>().Property(t => t.Description).HasColumnName("description");
        modelBuilder.Entity<TodoItem>().Property(t => t.Complete).HasColumnName("complete");
        modelBuilder.Entity<TodoItem>().Property(t => t.DateCreation).HasColumnName("date_creation");
    }
}