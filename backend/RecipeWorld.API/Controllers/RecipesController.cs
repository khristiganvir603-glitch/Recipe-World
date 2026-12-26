
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using RecipeWorld.API.Data;
using RecipeWorld.API.Models;

namespace RecipeWorld.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class RecipesController : ControllerBase
{
    private readonly RecipeDbContext _db;

    public RecipesController(RecipeDbContext db)
    {
        _db = db;
    }

    // GET: api/recipes - View All Recipes
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var recipes = await _db.Recipes.ToListAsync();
        return Ok(recipes);
    }

    // GET: api/recipes/5 - Recipe Details
    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var recipe = await _db.Recipes.FindAsync(id);

        if (recipe == null)
            return NotFound(new { message = "Recipe not found" });

        return Ok(recipe);
    }

    // GET: api/recipes/category/Breakfast
    [HttpGet("category/{category}")]
    public async Task<IActionResult> GetByCategory(string category)
    {
        var recipes = await _db.Recipes
            .Where(r => r.Category.ToLower() == category.ToLower())
            .ToListAsync();

        return Ok(recipes);
    }

    // GET: api/recipes/search?name=poha
    [HttpGet("search")]
    public async Task<IActionResult> Search(string name)
    {
        if (string.IsNullOrWhiteSpace(name))
            return BadRequest(new { message = "Search name is required" });

        var recipes = await _db.Recipes
            .Where(r => r.Name.Contains(name))
            .ToListAsync();

        return Ok(recipes);
    }

    // POST: api/recipes - Add Recipe
    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> AddRecipe(Recipe recipe)
    {
        if (string.IsNullOrWhiteSpace(recipe.Name) ||
            string.IsNullOrWhiteSpace(recipe.Category))
        {
            return BadRequest(new
            {
                message = "Recipe name and category are required."
            });
        }

        recipe.Id = 0;

        _db.Recipes.Add(recipe);
        await _db.SaveChangesAsync();

        return CreatedAtAction(
            nameof(GetById),
            new { id = recipe.Id },
            recipe
        );
    }

    // PUT: api/recipes/5 - Edit Recipe
    [HttpPut("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> UpdateRecipe(
        int id, Recipe updatedRecipe)
    {
        var recipe = await _db.Recipes.FindAsync(id);

        if (recipe == null)
            return NotFound(new { message = "Recipe not found" });

        if (string.IsNullOrWhiteSpace(updatedRecipe.Name) ||
            string.IsNullOrWhiteSpace(updatedRecipe.Category))
        {
            return BadRequest(new
            {
                message = "Recipe name and category are required."
            });
        }

        recipe.Name = updatedRecipe.Name;
        recipe.Category = updatedRecipe.Category;
        recipe.Description = updatedRecipe.Description;
        recipe.Ingredients = updatedRecipe.Ingredients;
        recipe.Instructions = updatedRecipe.Instructions;
        recipe.PreparationTime = updatedRecipe.PreparationTime;
        recipe.CookingTime = updatedRecipe.CookingTime;
        recipe.Image = updatedRecipe.Image;

        await _db.SaveChangesAsync();

        return Ok(new
        {
            message = "Recipe updated successfully!",
            recipe
        });
    }

    // DELETE: api/recipes/5 - Delete Recipe
    [HttpDelete("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> DeleteRecipe(int id)
    {
        var recipe = await _db.Recipes.FindAsync(id);

        if (recipe == null)
            return NotFound(new { message = "Recipe not found" });

        _db.Recipes.Remove(recipe);
        await _db.SaveChangesAsync();

        return Ok(new
        {
            message = "Recipe deleted successfully!"
        });
    }
}
