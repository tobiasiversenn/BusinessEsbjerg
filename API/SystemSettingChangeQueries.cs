using Infrastructure.BE;
using Infrastructure.Database;
using LinqToDB;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace API;

public class SystemSettingChangeQueries(MyDatabaseConnection db) : ControllerBase
{
    [Authorize(Roles = "Admin")]
    [HttpGet(nameof(GetSystemSettingChanges))]
    public List<SystemSettingChange> GetSystemSettingChanges()
    {
        return db.SystemSettingChange().ToList();
    }

    [Authorize(Roles = "Admin")]
    [HttpPost(nameof(PostSystemSettingChange))]
    public void PostSystemSettingChange(SystemSettingChange systemSettingChange)
    {
        systemSettingChange.Id = Guid.NewGuid().ToString();
        db.Insert(systemSettingChange);
    }
}