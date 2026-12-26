
using Microsoft.EntityFrameworkCore;
using RecipeWorld.API.Models;

namespace RecipeWorld.API.Data;

public class RecipeDbContext : DbContext
{
    public RecipeDbContext(DbContextOptions<RecipeDbContext> options)
        : base(options)
    {
    }

    public DbSet<User> Users { get; set; }

    public DbSet<Recipe> Recipes { get; set; }
}
