using System.Security.Claims;
using Infrastructure.BE;
using Infrastructure.Database;
using LinqToDB;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace API;

public class WorkingScheduleQueries(MyDatabaseConnection db) : ControllerBase
{
    [Authorize(Roles = "Admin")]
    [HttpPost(nameof(PostWorkingSchedule))]
    public void PostWorkingSchedule(WorkingSchedule workingSchedule)
    {
        workingSchedule.Id = Guid.NewGuid().ToString();
        
        
        db.Insert(workingSchedule);
        
    }

    [Authorize(Roles = "Employee, Accountant, Admin")]
    [HttpGet(nameof(GetWorkingScheduleForUser))]
    public WorkingSchedule GetWorkingScheduleForUser()
    {
        var userid = User.FindFirstValue(ClaimTypes.NameIdentifier);

        var workingSchedule = db.WorkingSchedule().LoadWith(w => w.Employee).FirstOrDefault(s => s.UserId == userid);

        return workingSchedule;
        
    }
}