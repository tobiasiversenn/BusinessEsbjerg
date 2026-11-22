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

         int calculateRequestedDays(DateOnly startDate, DateOnly endDate)
        {
            int totalDays = endDate.DayNumber  - startDate.DayNumber;
            Console.WriteLine("Total holiday days: " + totalDays);
            return totalDays;
        }
         
         holidayRequest.RequestedDays = calculateRequestedDays(holidayRequest.StartDate, holidayRequest.EndDate);

         holidayRequest.CreatedAtUtc = DateOnly.FromDateTime(DateTime.UtcNow);
         
         holidayRequest.Status = "Pending";

        db.Insert(holidayRequest);
    }
    
    
    [Authorize(Roles = "Accountant, Admin")]
    [HttpGet(nameof(GetHolidayRequests))]
    public List<HolidayRequest> GetHolidayRequests()
    {
        return db.HolidayRequests().Where(h => h.Status == "Pending").LoadWith(h => h.Employee).ToList();
    }


    [Authorize(Roles = "Accountant")]
    [HttpPut(nameof(ApproveHolidayRequest))]
    public void ApproveHolidayRequest(string holidayRequestId)
    {
        var holidayRequest = db.HolidayRequests().FirstOrDefault(h => h.Id == holidayRequestId);
        holidayRequest.Status = "Approved";
        db.Update(holidayRequest);
    }

    [Authorize(Roles = "Accountant")]
    [HttpPut(nameof(DeclineHolidayRequest))]
    public void DeclineHolidayRequest(string holidayRequestId)
    {
        var holidayRequest = db.HolidayRequests().FirstOrDefault(h => h.Id == holidayRequestId);
        holidayRequest.Status = "Declined";
        db.Update(holidayRequest);
    }

    [Authorize(Roles = "Employee")]
    [HttpGet(nameof(GetHolidayRequestsForUser))]
    public List<HolidayRequest> GetHolidayRequestsForUser()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        return db.HolidayRequests().LoadWith(h => h.Employee).Where(h => h.UserId == userId && (h.Status == "Pending" || h.Status == "Approved" || h.Status == "Declined")).ToList();
    }
    
}