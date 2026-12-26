namespace RecipeWorld.API.Models;

public class Recipe
{
    public int Id { get; set; }

    public string Name { get; set; } = string.Empty;

    public string Category { get; set; } = string.Empty;

    public string Description { get; set; } = string.Empty;

    public string Ingredients { get; set; } = string.Empty;

    public string Instructions { get; set; } = string.Empty;

    public int PreparationTime { get; set; }

    public int CookingTime { get; set; }

    public string Image { get; set; } = string.Empty;
}