using Microsoft.EntityFrameworkCore;
using TodoApi.Data;
using TodoApi.Models;

var builder = WebApplication.CreateBuilder(args);

// Configuration CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReact",
        policy => policy
            .WithOrigins("http://localhost:5173")
            .AllowAnyHeader()
            .AllowAnyMethod());
});

// Configuration PostgreSQL
var connectionString = "Host=db;Database=tododb;Username=postgres;Password=motdepasse123";
builder.Services.AddDbContext<TodoContext>(opt =>
    opt.UseNpgsql(connectionString));

var app = builder.Build();

app.UseCors("AllowReact");

// Attendre que PostgreSQL soit prêt
using (var scope = app.Services.CreateScope())
{
    var context = scope.ServiceProvider.GetRequiredService<TodoContext>();
    var retries = 10;
    while (retries > 0)
    {
        try
        {
            context.Database.CanConnect();
            Console.WriteLine("✓ Connexion à PostgreSQL réussie!");
            break;
        }
        catch
        {
            retries--;
            Console.WriteLine($"Tentative de connexion... ({10 - retries}/10)");
            Thread.Sleep(2000);
        }
    }
}

// Routes API
app.MapGet("/api/todos", async (TodoContext db) =>
{
    var todos = await db.Todos.OrderBy(t => t.Id).ToListAsync();
    return Results.Ok(todos);
});

app.MapGet("/api/todos/{id}", async (int id, TodoContext db) =>
{
    var todo = await db.Todos.FindAsync(id);
    return todo is not null ? Results.Ok(todo) : Results.NotFound();
});

app.MapPost("/api/todos", async (TodoItem todo, TodoContext db) =>
{
    todo.DateCreation = DateTime.UtcNow;
    db.Todos.Add(todo);
    await db.SaveChangesAsync();
    return Results.Created($"/api/todos/{todo.Id}", todo);
});

app.MapPut("/api/todos/{id}", async (int id, TodoItem inputTodo, TodoContext db) =>
{
    var todo = await db.Todos.FindAsync(id);
    if (todo is null) return Results.NotFound();

    todo.Titre = inputTodo.Titre;
    todo.Description = inputTodo.Description;
    todo.Complete = inputTodo.Complete;

    await db.SaveChangesAsync();
    return Results.Ok(todo);
});

app.MapDelete("/api/todos/{id}", async (int id, TodoContext db) =>
{
    var todo = await db.Todos.FindAsync(id);
    if (todo is null) return Results.NotFound();

    db.Todos.Remove(todo);
    await db.SaveChangesAsync();
    return Results.NoContent();
});

app.Run();