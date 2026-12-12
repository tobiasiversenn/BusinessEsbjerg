using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using API.Security;
using Infrastructure;
using Infrastructure.Database;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;


namespace API;



[ApiController]
[Route("[controller]")]
public class LoginController(MyDatabaseConnection db, IConfiguration configuration, IPasswordHasher passwordHasher) : ControllerBase
{

    [HttpPost]
    public ActionResult<LoginResponse> Login([FromBody] LoginRequest loginRequest)
    {
        var employee = db.Employees().FirstOrDefault(e => e.Name == loginRequest.username);
        if (employee != null)
        {
            var savedpasswordHash = employee.PasswordHash;
            bool isEmployeePasswordCorrect = passwordHasher.VerifyHashedPassword(loginRequest.password, savedpasswordHash);

            if (!isEmployeePasswordCorrect)
            {
                return Unauthorized();
            }
        }
        
        
        
        var admin = db.Admins().FirstOrDefault(a => a.Name == loginRequest.username);
        if (admin != null)
        {
            var savedpasswordHashForAdmin = admin.PasswordHash;
            bool isAdminPasswordCorrect = passwordHasher.VerifyHashedPassword(loginRequest.password, savedpasswordHashForAdmin);

            if (!isAdminPasswordCorrect)
            {
                return Unauthorized();
            }
        }
        


        var accountant = db.Accountants().FirstOrDefault(ac => ac.Name == loginRequest.username);
        if (accountant != null)
        {
            var savedpasswordHashForAccountant = accountant.PasswordHash;
            bool isAccountantPasswordCorrect = passwordHasher.VerifyHashedPassword(loginRequest.password, savedpasswordHashForAccountant);

            if (!isAccountantPasswordCorrect)
            {
                return Unauthorized();
            }
        }
        
        
        
        

        var key = configuration["Jwt:Key"];

        if (string.IsNullOrEmpty(key))
        {
            throw new InvalidOperationException("JWT key is missing.");
        }

        var securityKey = new SymmetricSecurityKey(
            Encoding.UTF8.GetBytes(key));

        var credentials = new SigningCredentials(
            securityKey,
            SecurityAlgorithms.HmacSha256);

        var id = employee?.Id ?? admin?.Id ?? accountant!.Id;
        var username = employee?.Name ?? admin?.Name ?? accountant!.Name;
        var role = employee != null ? "Employee" : admin != null ? "Admin" : accountant != null ? "Accountant" : null;

        if (username == null || role == null)
        {
            return Unauthorized();
        }
        
        var claims = new[]
        {
            new Claim(ClaimTypes.NameIdentifier, id),
            new Claim(ClaimTypes.Name, username),
            new Claim(ClaimTypes.Role, role)
        };

        var token = new JwtSecurityToken(
            claims: claims,
            expires: DateTime.UtcNow.AddHours(5),
            signingCredentials: credentials
        );

        var tokenString = new JwtSecurityTokenHandler()
            .WriteToken(token);

        return Ok(new LoginResponse()
        {
            token = tokenString,
            role = role,
            username = username
        });
    }
    
}