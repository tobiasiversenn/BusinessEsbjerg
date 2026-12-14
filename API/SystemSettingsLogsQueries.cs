using Infrastructure.BE;
using Infrastructure.Database;
using LinqToDB;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace API;

public class SystemSettingsLogsQueries(MyDatabaseConnection db) : ControllerBase
{
    [Authorize(Roles = "Admin")]
    [HttpGet(nameof(GetSystemSettingLogs))]
    public List<SystemSettingsLogs> GetSystemSettingLogs()
    {
        return db.SystemSettingsLogs().ToList();
    }

    [Authorize(Roles = "Admin")]
    [HttpPost(nameof(PostSystemSettingLog))]
    public void PostSystemSettingLog(SystemSettingsLogs systemSettingsLogs)
    {
        systemSettingsLogs.Id = Guid.NewGuid().ToString();
        db.Insert(systemSettingsLogs);
    }
}