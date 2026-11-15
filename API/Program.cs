 
using API.Security;
using Infrastructure;
using Infrastructure.BE;
using Infrastructure.Database;
using LinqToDB;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.Extensions.DependencyInjection;
using NSwag.AspNetCore;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using System.Text;


var builder = WebApplication.CreateBuilder(args);

var options = new DataOptions().UseSQLite(Environment.GetEnvironmentVariable("DB") ??"Data Source=dev.db");
builder.Services.AddSingleton(new DataOptions<MyDatabaseConnection>(options));

builder.Services.AddOpenApiDocument();


builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        policy
            .WithOrigins("http://localhost:3000")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});
builder.Services.AddControllers();


builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = false,
            ValidateAudience = false,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,

            IssuerSigningKey = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(
                    builder.Configuration["Jwt:Key"]!
                )
            )
        };
    });

builder.Services.AddAuthorization();


builder.Services.AddScoped<MyDatabaseConnection>();
builder.Services.AddScoped<IPasswordHasher, Argon2PasswordHasher>();

builder.WebHost.UseUrls("http://localhost:5000");

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<MyDatabaseConnection>();
    var passwordHasher = scope.ServiceProvider.GetRequiredService<IPasswordHasher>();

    db.CreateTable<Employee>(tableOptions: TableOptions.CreateIfNotExists);
    db.CreateTable<Admin>(tableOptions: TableOptions.CreateIfNotExists);
    db.CreateTable<Accountant>(tableOptions: TableOptions.CreateIfNotExists);
    db.CreateTable<HolidayRequest>(tableOptions: TableOptions.CreateIfNotExists);



    var employees = db.Employees().ToList();
    foreach (var e in employees)
    {
        db.Delete(e);
    }



    var admins = db.Admins().ToList();
    foreach (var a in admins)
    {
        db.Delete(a);
    }
    
    var accountants = db.Accountants().ToList();
    foreach (var a in accountants)
    {
        db.Delete(a);
    }

    var holidayrequests = db.HolidayRequests().ToList();
    foreach (var h in holidayrequests)
    {
        db.Delete(h);
    }


    if (!db.Employees().Any())
    {
        db.Insert(new Employee()
        {
            Id = Guid.NewGuid().ToString(),
            Name = "James",
            PasswordHash = passwordHasher.HashAndSaltPassword("mypassword"),
            Email = "user@gmail.com"

        });


        db.Insert(new Employee()
        {
            Id = Guid.NewGuid().ToString(),
            Name = "Michael",
            PasswordHash = passwordHasher.HashAndSaltPassword("mypassword"),
            Email = "user@gmail.com"

        });

        db.Insert(new Employee()
        {
            Id = Guid.NewGuid().ToString(),
            Name = "Henry",
            PasswordHash = passwordHasher.HashAndSaltPassword("mypassword"),
            Email = "User@gmail.com"

        });
    }


    if (!db.Admins().Any())
    {
        db.Insert(new Admin()
        {
            Id = Guid.NewGuid().ToString(),
            Name = "Xenia",
            PasswordHash = passwordHasher.HashAndSaltPassword("mypassword"),
            Email = "Admin@gmail.com"

        });
    }

    if (!db.Accountants().Any())
    {
        db.Insert(new Accountant()
        {
            Id = Guid.NewGuid().ToString(),
            Name = "Penny",
            PasswordHash = passwordHasher.HashAndSaltPassword("mypassword"),
            Email = "Accountant@gmail.com"

        });


        var james = db.Employees()
            .FirstOrDefault(u => u.Name == "James");

        if (!db.HolidayRequests().Any())
        {
            db.Insert(new HolidayRequest()
            {

                Id = Guid.NewGuid().ToString(),
                UserId = james.Id,
                StartDate = new DateTime(2026, 11, 11),
                EndDate = new DateTime(2026, 11, 14),
                HolidayAccount = "a",
                RequestedDays = 3,
                RequestedHours = 72,
                Status = "Pending",
                CreatedAtUtc = new DateTime(2026, 9, 13)
            });
        }
    }
    
    Console.WriteLine("BusinessEsbjerg program has been started");
    Console.WriteLine("Employee accounts: ");
    foreach (var e in employees)
    {
        Console.WriteLine(e.Name);
        Console.WriteLine(e.PasswordHash);
        Console.WriteLine("");
    }
    
    Console.WriteLine("");

    Console.WriteLine("Admin accounts: ");
    foreach (var a in admins)
    {
        Console.WriteLine(a.Name);
        Console.WriteLine(a.PasswordHash);
        Console.WriteLine("");

    }
    Console.WriteLine("");

    
    Console.WriteLine("Accountant accounts: ");
    foreach (var ac in accountants)
    {
        Console.WriteLine(ac.Name);
        Console.WriteLine(ac.PasswordHash);
        Console.WriteLine("");

    }
    Console.WriteLine("");
}




app.UseCors("AllowFrontend");

app.UseAuthentication();
app.UseAuthorization();

app.UseOpenApi();
app.UseSwaggerUi();
app.MapControllers();

app.Run();
