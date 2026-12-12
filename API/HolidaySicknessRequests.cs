using System.Security.Claims;
using Infrastructure.BE;
using Infrastructure.Database;
using LinqToDB;
using Microsoft.AspNetCore.Authorization;

using Microsoft.AspNetCore.Mvc;

namespace API;

public class HolidaySicknessRequests(MyDatabaseConnection db) : ControllerBase
{
    [Authorize(Roles = "Employee")]
    [HttpPost(nameof(PostSicknessRequest))]
    public void PostSicknessRequest(SicknessRequest sicknessRequest)
    {
        sicknessRequest.Id = Guid.NewGuid().ToString();
        sicknessRequest.CreatedAtUtc = DateOnly.FromDateTime(DateTime.UtcNow);
        sicknessRequest.Status = "Pending";
        sicknessRequest.UserId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        db.Insert(sicknessRequest);
    }

    [Authorize(Roles = "Employee, Accountant")]
    [HttpGet(nameof(GetSicknessRequests))]
    public List<SicknessRequest> GetSicknessRequests()
    {
        return db.SicknessRequest().LoadWith(s => s.Employee)
            .LoadWith(s => s.HolidayRequest).
            Where(s => s.Status == "Pending").ToList();
    }

    [Authorize(Roles = "Employee, Accountant")]
    [HttpGet(nameof(GetSicknessRequestsForSpecificUser))]
    public List<SicknessRequest> GetSicknessRequestsForSpecificUser()
    {
        var userid = User.FindFirstValue(ClaimTypes.NameIdentifier);

        return db.SicknessRequest().LoadWith(s => s.Employee)
            .LoadWith(s => s.HolidayRequest)
            .Where(s => s.UserId == userid && (s.Status == "Pending" || s.Status == "Approved" && s.Status == "Denied")).ToList();
    }
    
    
    [Authorize(Roles = "Accountant")]
    [HttpPost(nameof(ApproveSicknessRequest))]
    public void ApproveSicknessRequest(string sicknessRequestId)
    {
        var sicknessRequest = db.SicknessRequest().FirstOrDefault(s => s.Id == sicknessRequestId);
        sicknessRequest.Status = "Approved";


        var holidayRequest = db.HolidayRequests().FirstOrDefault(h => h.Id == sicknessRequest.HolidayRequestId);

        var personWhoRequestedThatHoliday = holidayRequest.UserId;

        if (holidayRequest.HolidayAccount == "Weeks 1-5")
        {
            var totalHolidaysRequested = holidayRequest.RequestedDays;
            var holidayBalance = db.HolidayWeek1to5Balance().FirstOrDefault(h => h.UserId == personWhoRequestedThatHoliday);
            holidayBalance.availableDays += totalHolidaysRequested;
            
            db.Update(holidayBalance);
        }
        else if (holidayRequest.HolidayAccount == "Week 6")
        {
            var totalHoursRequested = holidayRequest.RequestedHours;
            var holidayBalance = db.Week6Balance().FirstOrDefault(h => h.UserId == personWhoRequestedThatHoliday);
            holidayBalance.availableHours += totalHoursRequested;
            
            db.Update(holidayBalance);
        }
        
        db.Update(sicknessRequest);
        
    }
    
    [Authorize(Roles = "Accountant")]
    [HttpPost(nameof(DenySicknessRequest))]
    public void DenySicknessRequest(SicknessRequest sicknessRequest)
    {
        sicknessRequest.Status = "Denied";
        db.Update(sicknessRequest);
    }
    
    
    [Authorize(Roles = "Employee")]
    [HttpGet(nameof(GetApprovedHolidaysReadyToBeUsed))]
    public List<HolidayRequest> GetApprovedHolidaysReadyToBeUsed()
    {
        var userid = User.FindFirstValue(ClaimTypes.NameIdentifier);

        var dateToday = DateOnly.FromDateTime(DateTime.Today);

        var holidayRequests = db.HolidayRequests().LoadWith(h => h.Employee).Where(h => h.Status == "Approved" && h.EndDate >= dateToday && h.UserId == userid).ToList();
        var sicknessRequests = db.SicknessRequest().Where(s => s.UserId == userid).Select(s => s.HolidayRequestId).ToList();
        var holidaysToBeReturnedForUser = holidayRequests.Where(h => !sicknessRequests.Contains(h.Id)).ToList();
        
        
        return holidaysToBeReturnedForUser;
    }



    public Boolean DoesSicknessRequestExistForSpecificUser(string userId)
    {
        var sicknessRequest = db.SicknessRequest().FirstOrDefault(s => s.UserId == userId);
        if (sicknessRequest == null)
        {
            return false;
        }

        return true;

    }
}