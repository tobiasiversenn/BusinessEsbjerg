using System.Security.Claims;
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
        holidayRequest.Id = Guid.NewGuid().ToString();
        
        var userid = User.FindFirstValue(ClaimTypes.NameIdentifier);
        
        holidayRequest.UserId = userid;

         int calculateRequestedDays(DateTime startDate, DateTime endDate)
        {
            int totalDays = endDate.Subtract(startDate).Days;
            Console.WriteLine("Total holiday days: " + totalDays);
            return totalDays;
        }
         
         holidayRequest.RequestedDays =  calculateRequestedDays(holidayRequest.StartDate, holidayRequest.EndDate);

         holidayRequest.CreatedAtUtc = DateTime.UtcNow;

        db.Insert(holidayRequest);
    }
    
    
    [Authorize(Roles = "Accountant, Admin")]
    [HttpGet(nameof(GetHolidayRequests))]
    public List<HolidayRequest> GetHolidayRequests()
    {
        return db.HolidayRequests().LoadWith(h => h.Employee).ToList();
    }
    
    
}