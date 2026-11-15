using Infrastructure.BE;
using Infrastructure.Database;
using LinqToDB;
using Microsoft.AspNetCore.Authorization;

using Microsoft.AspNetCore.Mvc;

namespace Api;



public class HolidayRequestQueries(MyDatabaseConnection db) : ControllerBase
{
    [Authorize(Roles = "Employee")]
    [HttpPost(nameof(CreateHolidayRequest))]
    public void CreateHolidayRequest(HolidayRequest holidayRequest)
    {
        db.Insert(holidayRequest);
    }
    
    
    [Authorize(Roles = "Accountant, Admin")]
    [HttpGet(nameof(GetHolidayRequests))]
    public List<HolidayRequest> GetHolidayRequests()
    {
        return db.HolidayRequests().LoadWith(h => h.Employee).ToList();
    }
}