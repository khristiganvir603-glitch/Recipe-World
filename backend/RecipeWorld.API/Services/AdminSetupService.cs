
using Microsoft.EntityFrameworkCore;
using RecipeWorld.API.Data;
using RecipeWorld.API.Models;

namespace RecipeWorld.API.Services;

public class AdminSetupService
{
    private readonly RecipeDbContext _db;

    public AdminSetupService(RecipeDbContext db)
    {
        _db = db;
    }

    public async Task CreateAdminAsync(
        string fullName,
        string email,
        string password)
    {
        email = email.Trim().ToLowerInvariant();

        if (string.IsNullOrWhiteSpace(fullName) ||
            string.IsNullOrWhiteSpace(email) ||
            string.IsNullOrWhiteSpace(password) ||
            password.Length < 12)
        {
            throw new ArgumentException(
                "Valid details and a password of at least 12 characters are required.");
        }

        if (await _db.Users.AnyAsync(u => u.Email == email))
        {
            throw new InvalidOperationException(
                "An account with this email already exists.");
        }

        var admin = new User
        {
            FullName = fullName.Trim(),
            Email = email,
            PasswordHash =
                BCrypt.Net.BCrypt.HashPassword(password),
            Role = "Admin"
        };

        _db.Users.Add(admin);
        await _db.SaveChangesAsync();
    }
}
