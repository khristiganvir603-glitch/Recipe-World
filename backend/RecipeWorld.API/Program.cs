
using RecipeWorld.API.Services;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using System.Text;

using Microsoft.EntityFrameworkCore;
using RecipeWorld.API.Data;
var builder = WebApplication.CreateBuilder(args);
builder.Services.AddCors(options =>
{
    options.AddPolicy("FrontendPolicy", policy =>
    {
        policy.WithOrigins(
        "http://127.0.0.1:5500",
        "http://recipeworld-web.doasp.net",
        "https://recipeworld-web.doasp.net"
    )
    .AllowAnyHeader()
    .AllowAnyMethod();
    });
});
builder.Services.AddControllers();
builder.Services.AddScoped<AuthService>();
builder.Services.AddScoped<AdminSetupService>();
builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme =
        JwtBearerDefaults.AuthenticationScheme;

    options.DefaultChallengeScheme =
        JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = true,
        ValidateAudience = true,
        ValidateLifetime = true,
        ValidateIssuerSigningKey = true,

        ValidIssuer = builder.Configuration["Jwt:Issuer"],
        ValidAudience = builder.Configuration["Jwt:Audience"],

        IssuerSigningKey = new SymmetricSecurityKey(
            Encoding.UTF8.GetBytes(
                builder.Configuration["Jwt:Key"]!))
    };
});

builder.Services.AddAuthorization();
builder.Services.AddDbContext<RecipeDbContext>(options =>
    options.UseMySQL(
        builder.Configuration.GetConnectionString("DefaultConnection")!
    )
);
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(options =>
{
    options.AddSecurityDefinition("Bearer", new Microsoft.OpenApi.OpenApiSecurityScheme
    {
        Name = "Authorization",
        Type = Microsoft.OpenApi.SecuritySchemeType.Http,
        Scheme = "bearer",
        BearerFormat = "JWT",
        In = Microsoft.OpenApi.ParameterLocation.Header,
        Description = "Enter your JWT token"
    });

   options.AddSecurityRequirement(document =>
    new Microsoft.OpenApi.OpenApiSecurityRequirement
    {
        [new Microsoft.OpenApi.OpenApiSecuritySchemeReference(
            "Bearer", document)] = []
    });
});

var app = builder.Build();

app.UseCors("FrontendPolicy");

try
{
    using var scope = app.Services.CreateScope();
    var db = scope.ServiceProvider.GetRequiredService<RecipeDbContext>();

   Console.WriteLine("Creating database tables...");
db.Database.EnsureCreated();
Console.WriteLine("Database tables created successfully.");
    db.Database.EnsureCreated();

    Console.WriteLine("Database migrations applied successfully.");

    RecipeSeeder.Seed(db);

    Console.WriteLine("Recipe seeding completed.");
}
catch (Exception ex)
{
    Console.WriteLine($"Database initialization error: {ex}");
    throw;
}
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.MapGet("/", () => "Recipe World API is running!");

app.MapGet("/weatherforecast", () =>
{
    return Enumerable.Range(1, 5).Select(index =>
        new WeatherForecast(
            DateOnly.FromDateTime(DateTime.Now.AddDays(index)),
            Random.Shared.Next(-20, 55),
            "Sunny"
        ))
        .ToArray();
})
.WithName("GetWeatherForecast");
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();
if (args.Length > 0 && args[0] == "setup-admin")
{
    var name = Environment.GetEnvironmentVariable("RW_ADMIN_NAME");
    var email = Environment.GetEnvironmentVariable("RW_ADMIN_EMAIL");
    var password = Environment.GetEnvironmentVariable("RW_ADMIN_PASSWORD");

    if (string.IsNullOrWhiteSpace(name) ||
        string.IsNullOrWhiteSpace(email) ||
        string.IsNullOrWhiteSpace(password))
    {
        Console.WriteLine("Admin environment variables are missing.");
        return;
    }

    try
    {
        using var scope = app.Services.CreateScope();

        var setup = scope.ServiceProvider
            .GetRequiredService<AdminSetupService>();

        await setup.CreateAdminAsync(name, email, password);

        Console.WriteLine("Admin account created successfully!");
    }
    catch (Exception ex)
    {
        Console.WriteLine($"Admin setup failed: {ex.Message}");
    }

    return;
}
app.Run();

record WeatherForecast(DateOnly Date, int TemperatureC, string? Summary);