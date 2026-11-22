using Infrastructure.BE;
using Infrastructure.Database;
using LinqToDB;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;


namespace API;

public class SystemSettingQueries(MyDatabaseConnection db) : ControllerBase
{
    [Authorize(Roles = "Employee")]
    [HttpGet(nameof(GetSystemSettings))]
    public void GetSystemSettings()
    {
    }
    
}