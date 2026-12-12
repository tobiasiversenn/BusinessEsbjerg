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
}