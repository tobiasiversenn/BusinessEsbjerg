 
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
    db.CreateTable<HolidayWeek1to5Balance>(tableOptions: TableOptions.CreateIfNotExists);
    db.CreateTable<HolidayWeek6Balance>(tableOptions: TableOptions.CreateIfNotExists);
    db.CreateTable<SystemSettings>(tableOptions: TableOptions.CreateIfNotExists);
    db.CreateTable<SystemSettingChange>(tableOptions: TableOptions.CreateIfNotExists);
    db.CreateTable<HolidayWeek1to5Balance>(tableOptions: TableOptions.CreateIfNotExists);
    db.CreateTable<HolidayWeek6Balance>(tableOptions: TableOptions.CreateIfNotExists);
    db.CreateTable<PublicHolidays>(tableOptions: TableOptions.CreateIfNotExists);
    db.CreateTable<WorkingSchedule>(tableOptions: TableOptions.CreateIfNotExists);
    db.CreateTable<HolidayTransferRequest>(tableOptions: TableOptions.CreateIfNotExists);
    db.CreateTable<SicknessRequest>(tableOptions: TableOptions.CreateIfNotExists);

    if (!db.SystemSettings().Any())
    {
        db.Insert(new SystemSettings()
        {
            Id = Guid.NewGuid().ToString(),
            Week1To5MonthlyEarnings = 2.08,
            Week1To5EarningPeriodStartDate = "2026-9-1",
            Week1To5EarningPeriodEndDate = "2027-8-31",

            Week1To5UsuagePeriodStartDate = "2026-9-1",
            Week1To5UsuagePeriodEndDate = "2027-12-31",

            MainHolidayLength = 15,

            MainHolidayPeriodStartDate = "1/5",
            MainHolidayPeriodEndDate = "30/9",

            MainHolidayNotice = 3,
            OtherHolidayNotice = 1,
            Week6MonthlyEarnings = 3.083,

            Week6MonthlyEarningPeriodStartDate = "1/1",
            Week6MonthlyEarningPeriodEndDate = "31/12",

            Week6UsuagePeriodStartDate = "2026-5-1",
            Week6UsuagePeriodEndDate = "2027-4-30",


        });
    }




    if (!db.Employees().Any())
    {
        var charles = new Employee()
        {
            Id = Guid.NewGuid().ToString(),
            Name = "Charles",
            PasswordHash = passwordHasher.HashAndSaltPassword("mypassword"),
            Email = "charles@businessesbjerg.com"

        };
        db.Insert(charles);

        db.Insert(new HolidayWeek1to5Balance()
        {
            Id = Guid.NewGuid().ToString(),
            availableDays = 15.00,
            UserId = charles.Id,
        });

        db.Insert(new HolidayWeek6Balance()
        {
            Id = Guid.NewGuid().ToString(),
            availableHours = 25,
            UserId = charles.Id,
        });




        var anders = new Employee()
        {
            Id = Guid.NewGuid().ToString(),
            Name = "Anders",
            PasswordHash = passwordHasher.HashAndSaltPassword("mypassword"),
            Email = "anders@businessesbjerg.com"

        };
        db.Insert(anders);
        db.Insert(new HolidayWeek1to5Balance()
        {
            Id = Guid.NewGuid().ToString(),
            availableDays = 8,
            UserId = anders.Id
        });
        db.Insert(new HolidayWeek6Balance()
        {
            Id = Guid.NewGuid().ToString(),
            availableHours = 13,
            UserId = anders.Id

        });




        var sofia = new Employee()
        {
            Id = Guid.NewGuid().ToString(),
            Name = "Sofia",
            PasswordHash = passwordHasher.HashAndSaltPassword("mypassword"),
            Email = "Sofia@businessesbjerg.com"

        };
        db.Insert(sofia);
        db.Insert(new HolidayWeek1to5Balance()
        {
            Id = Guid.NewGuid().ToString(),
            availableDays = 18,
            UserId = sofia.Id
        });
        db.Insert(new HolidayWeek6Balance()
        {
            Id = Guid.NewGuid().ToString(),
            availableHours = 5,
            UserId = sofia.Id,

        });
        
        
        
        
        var testuserfortestinge2etests = new Employee()
        {
            Id = Guid.NewGuid().ToString(),
            Name = "testuser",
            PasswordHash = passwordHasher.HashAndSaltPassword("mypassword"),
            Email = "testuser@businessesbjerg.com"

        };
        db.Insert(testuserfortestinge2etests);
        db.Insert(new HolidayWeek1to5Balance()
        {
            Id = Guid.NewGuid().ToString(),
            availableDays = 1000,
            UserId = testuserfortestinge2etests.Id
        });
        db.Insert(new HolidayWeek6Balance()
        {
            Id = Guid.NewGuid().ToString(),
            availableHours = 1000,
            UserId = testuserfortestinge2etests.Id,

        });
        
        

    }

    

    if (!db.Accountants().Any())
    {
        db.Insert(new Accountant()
        {
            Id = Guid.NewGuid().ToString(),
            Name = "Laurits",
            PasswordHash = passwordHasher.HashAndSaltPassword("mypassword"),
            Email = "laurits@businessesbjerg.com"

        });
    }


if (!db.Admins().Any())
    {
        db.Insert(new Admin()
        {
            Id = Guid.NewGuid().ToString(),
            Name = "Michael",
            PasswordHash = passwordHasher.HashAndSaltPassword("mypassword"),
            Email = "michael@businessesbjerg.com"

        });

        

    }
        
    if (!db.PublicHolidays().Any())
        {
            db.Insert(new PublicHolidays()
            {
                Id = Guid.NewGuid().ToString(),
                Name = "New years day",
                Date = new DateOnly(2027, 1, 1)
            });

            db.Insert(new PublicHolidays()
            {
                Id = Guid.NewGuid().ToString(),
                Name = "Maundy Thursday",
                Date = new DateOnly(2027, 3, 25)


            });

            db.Insert(new PublicHolidays()
            {
                Id = Guid.NewGuid().ToString(),
                Name = "Good Friday",
                Date = new DateOnly(2027, 3, 26)
            });

            db.Insert(new PublicHolidays()
            {
                Id = Guid.NewGuid().ToString(),
                Name = "Easter Sunday",
                Date = new DateOnly(2027, 3, 28)
            });

            db.Insert(new PublicHolidays()
            {
                Id = Guid.NewGuid().ToString(),
                Name = "Easter Monday",
                Date = new DateOnly(2027, 3, 29)
            });

            db.Insert(new PublicHolidays()
            {
                Id = Guid.NewGuid().ToString(),
                Name = "Ascension day",
                Date = new DateOnly(2027, 5, 6)
            });

            db.Insert(new PublicHolidays()
            {
                Id = Guid.NewGuid().ToString(),
                Name = "Whit Sunday",
                Date = new DateOnly(2027, 5, 16)
            });

            db.Insert(new PublicHolidays()
            {
                Id = Guid.NewGuid().ToString(),
                Name = "Whit monday",
                Date = new DateOnly(2027, 5, 17)
            });

            db.Insert(new PublicHolidays()
            {
                Id = Guid.NewGuid().ToString(),
                Name = "Christmas day",
                Date = new DateOnly(2027, 12, 25)
            });

            db.Insert(new PublicHolidays()
            {
                Id = Guid.NewGuid().ToString(),
                Name = "2nd day of christmas",
                Date = new DateOnly(2027, 12, 26)
            });

        }


        var employees = db.Employees().ToList();
        var admins = db.Admins().ToList();
        var accountants = db.Accountants().ToList();
        var publicHolidays = db.PublicHolidays().ToList();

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

        foreach (var h in publicHolidays)
        {
            Console.WriteLine(h.Name);
            Console.WriteLine(h.Date);
        }
        
    }




app.UseCors("AllowFrontend");

app.UseAuthentication();
app.UseAuthorization();

app.UseOpenApi();
app.UseSwaggerUi();
app.MapControllers();

app.Run();
