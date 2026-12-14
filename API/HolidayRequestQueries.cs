using System.Security.Claims;
using API;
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
    public IActionResult CreateHolidayRequest(HolidayRequest holidayRequest)
    {
        var userid = User.FindFirstValue(ClaimTypes.NameIdentifier);

        if (holidayRequest.EndDate < holidayRequest.StartDate)
        {
            return BadRequest("End date must come after start date");
        }
        
        var publicHolidayDates = db.PublicHolidays().Select(h => h.Date).ToList();

        int totalDaysRequested = TotalHolidaysCalculatorForWeeks1To5.CalculateRequestedDays(holidayRequest.StartDate, holidayRequest.EndDate, publicHolidayDates);
        if (totalDaysRequested == 0)
        {
            return BadRequest("You cannot only request holidays on weekends or public holidays");
        }
        
        if (holidayRequest.HolidayAccount == "Weeks 1-5")
        {
            var holidayBalance = db.HolidayWeek1to5Balance().FirstOrDefault(hb => hb.UserId == userid);

            var ExistingHolidaysWithStatusPendingSummedTogetherTotalDays = db.HolidayRequests()
                .Where(h => h.Status == "Pending" && h.UserId == userid && h.HolidayAccount == "Weeks 1-5")
                .Sum(h => h.RequestedDays);
            
            
            var availableHolidaysOnBalance = holidayBalance.availableDays - ExistingHolidaysWithStatusPendingSummedTogetherTotalDays;
            if (totalDaysRequested > availableHolidaysOnBalance)
            {
                return BadRequest("You don't have enough holiday available to use or you have holiday requests with status pending that summed up would exceed the available days to use you have from your holiday balance");
            }
        }

        else if (holidayRequest.HolidayAccount == "Week 6")
        {
            var holidayBalance = db.Week6Balance().FirstOrDefault(hb => hb.UserId == userid);
            
            var ExistingHolidaysWithStatusPendingSummedTogetherTotalHours = db.HolidayRequests()
                .Where(h => h.Status == "Pending" && h.UserId == userid && h.HolidayAccount == "Week 6")
                .Sum(h => h.RequestedHours);
            
            var availableHolidayHoursOnBalance = holidayBalance.availableHours - ExistingHolidaysWithStatusPendingSummedTogetherTotalHours;
            
            var workingSchedule = db.WorkingSchedule().FirstOrDefault(w => w.UserId == userid);
            
            var totalHoursRequested =
                TotalHolidayHoursCalculatorForWeek6.CalculateRequestedHours(holidayRequest.StartDate,
                    holidayRequest.EndDate, publicHolidayDates, workingSchedule);
            if (totalHoursRequested > availableHolidayHoursOnBalance)
            {
                return BadRequest("You don't have enough holiday available to use or you have holiday requests with status pending that summed up would exceed the available hours to use you have from your holiday balance");
            }

            holidayRequest.RequestedHours = totalHoursRequested;
        }


        holidayRequest.Id = Guid.NewGuid().ToString();
        
        holidayRequest.UserId = userid;
        
        holidayRequest.RequestedDays = totalDaysRequested;

        holidayRequest.CreatedAtUtc = DateOnly.FromDateTime(DateTime.UtcNow);

        holidayRequest.Status = "Pending";

        db.Insert(holidayRequest);
        return Ok();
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
        return db.HolidayRequests().LoadWith(h => h.Employee).Where(h =>
            h.UserId == userId && (h.Status == "Pending" || h.Status == "Approved" || h.Status == "Declined")).ToList();
    }


    [Authorize(Roles = "Accountant")]
    [HttpPost(nameof(AssignHolidayToEveryone))]
    public void AssignHolidayToEveryone()
    {
        var Employees = db.Employees().ToList();
        foreach (var employee in Employees)
        {
            var week1to5balance = db.HolidayWeek1to5Balance().FirstOrDefault(hb => hb.UserId == employee.Id);
            var week6balance = db.Week6Balance().FirstOrDefault(hb => hb.UserId == employee.Id);
            
                
            var today = DateOnly.FromDateTime(DateTime.Today);
            var monthlyHolidayAmountToIncreaseWeek1To5 = db.SystemSettings().Where(s => s.EffectiveFrom <= today).OrderByDescending(s => s.EffectiveFrom).FirstOrDefault().Week1To5MonthlyEarnings;
            week1to5balance.availableDays += monthlyHolidayAmountToIncreaseWeek1To5;
                
            var monthlyHolidayAmountToIncreaseWeek6 = db.SystemSettings().Where(s => s.EffectiveFrom <= today).OrderByDescending(s => s.EffectiveFrom).FirstOrDefault().Week6MonthlyEarnings;
            week6balance.availableHours += monthlyHolidayAmountToIncreaseWeek6;
                
            db.Update(week1to5balance);
            db.Update(week6balance);
        }


    }
    
    
    
    
    
    public Boolean DoesHolidayRequestExist(string holidayRequestId)
    {
        var holidayRequest = db.HolidayRequests().FirstOrDefault(h => h.Id == holidayRequestId);
        if (holidayRequest == null)
        {
            return false;
        }

        return true;
    }


    public Boolean DoesHolidayRequestExistForSpecificUser(string userId)
    {
        var holidayRequest = db.HolidayRequests().FirstOrDefault(h => h.UserId == userId);
        if (holidayRequest == null)
        {
            return false;
        }

        return true;

    }
    
    public Boolean CheckIfDeniedHolidayRequestExistsForSpecificUser(string userId)
    {
        var holidayRequest = db.HolidayRequests().FirstOrDefault(h => h.UserId == userId && h.Status == "Declined");
        if (holidayRequest == null)
        {
            return false;
        }

        return true;

    }
}