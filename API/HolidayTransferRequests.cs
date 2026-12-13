using System.Security.Claims;
using Infrastructure.BE;
using Infrastructure.Database;
using LinqToDB;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
namespace API;

public class HolidayTransferRequests(MyDatabaseConnection db) : ControllerBase
{
    [Authorize(Roles = "Employee, Accountant")]
    [HttpPost(nameof(PostHolidayTransfer))]
    public void PostHolidayTransfer(HolidayTransferRequest holidayTransferRequest)
    {
        
        holidayTransferRequest.Id = Guid.NewGuid().ToString();
        holidayTransferRequest.UserId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        holidayTransferRequest.CreatedAtUtc = DateOnly.FromDateTime(DateTime.UtcNow);
        holidayTransferRequest.HolidayAccount = "Week 5";
        
        db.Insert(holidayTransferRequest);
    }

    [Authorize(Roles = "Accountant")]
    [HttpGet(nameof(GetHolidayTransferRequests))]
        public List<HolidayTransferRequest> GetHolidayTransferRequests()
    {
        return db.HolidayTransferRequest().LoadWith(ht => ht.Employee).ToList();
    }
}