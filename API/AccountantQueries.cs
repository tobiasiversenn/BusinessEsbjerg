using API.DTOs;
using API.Security;
using Infrastructure.BE;
using Infrastructure.Database;
using LinqToDB;
using Microsoft.AspNetCore.Authorization;

using Microsoft.AspNetCore.Mvc;

namespace Api;


public class AccountantQueries(MyDatabaseConnection db, IPasswordHasher passwordHasher) : ControllerBase
{
    [Authorize(Roles = "Accountant, Admin")]
    [HttpGet(nameof(GetAllAccountants))]
    public List<Accountant> GetAllAccountants()
    {
        return db.Accountants().ToList();
    }

    [Authorize(Roles = "Admin")]
    [HttpPost(nameof(PostAccountant))]
    public void PostAccountant(CreateAccountantRequest createAccountantRequest)
    {
        Accountant accountant = new Accountant()
        {
            Id = Guid.NewGuid().ToString(),
            Name = createAccountantRequest.Name,
            Email = $"{createAccountantRequest.Name}@businessesbjerg.com",
            PasswordHash = passwordHasher.HashAndSaltPassword(createAccountantRequest.Password)

        };
        db.Insert(accountant);
    }

    [Authorize(Roles = "Admin")]
    [HttpDelete(nameof(DeleteAccountant))]

    public void DeleteAccountant(string accountantId)
    {
        var accountant = db.Accountants().FirstOrDefault(ac => ac.Id == accountantId);
        if (accountant != null)
            db.Delete(accountant);
    }

    [Authorize(Roles = "Admin")]
    [HttpPut(nameof(EditAccountant))]
    public void EditAccountant(string accountantId, string newUsername, string newPassword)

    {
        var accountant = db.Accountants().FirstOrDefault(ac => ac.Id == accountantId);
        accountant.Name = newUsername;
        accountant.PasswordHash = passwordHasher.HashAndSaltPassword(newPassword);
        accountant.Email = $"{newUsername}@businessesbjerg.com";

        db.Update(accountant);
    }

}