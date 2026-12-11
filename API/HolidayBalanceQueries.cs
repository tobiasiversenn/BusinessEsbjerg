using System.Security.Claims;
using Infrastructure.BE;
using Infrastructure.Database;
using LinqToDB;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace API;

public class HolidayBalanceQueries(MyDatabaseConnection db) : ControllerBase
{
    [Authorize(Roles = "Employee, Accountant, Admin")]
    [HttpGet(nameof(GetWeek1To5HolidayBalance))]
    public HolidayWeek1to5Balance? GetWeek1To5HolidayBalance()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        var holidayWeek1To5BalanceForUser = db.HolidayWeek1to5Balance().FirstOrDefault(hb => hb.UserId == userId);
        return holidayWeek1To5BalanceForUser;

    }

    [Authorize(Roles = "Accountant")]
    [HttpGet(nameof(SubtractHolidayBalance))]
    public void SubtractHolidayBalance(string holidayRequestId)
    {
        var holidayRequest = db.HolidayRequests().FirstOrDefault(hr => hr.Id == holidayRequestId);
        var userId = holidayRequest.UserId;

        if (holidayRequest.HolidayAccount == "Weeks 1-5")
        {
            var holidayBalance = db.HolidayWeek1to5Balance().FirstOrDefault(hb => hb.UserId == userId);
            holidayBalance.availableDays -= holidayRequest.RequestedDays;
            db.Update(holidayBalance);
        }
        else if (holidayRequest.HolidayAccount == "Week 6")
        {
            var holidayBalance = db.Week6Balance().FirstOrDefault(hb => hb.UserId == userId);
            holidayBalance.availableHours -= holidayRequest.RequestedHours;
            db.Update(holidayBalance);
        }
        else
        {
            return;
        }
    }
    
    
    [Authorize(Roles = "Employee, Accountant, Admin")]
    [HttpGet(nameof(GetWeek6HolidayBalance))]
    public HolidayWeek6Balance? GetWeek6HolidayBalance()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        var holidayWeek6BalanceForUser = db.Week6Balance().FirstOrDefault(hb => hb.UserId == userId);
        return holidayWeek6BalanceForUser;

    }

    [Authorize(Roles = "Employee, Accountant")]
    [HttpGet(nameof(GetApprovedHolidays))]
    public List<HolidayRequest> GetApprovedHolidays()
    {
        var holidays = db.HolidayRequests().Where(h => h.Status == "Approved").LoadWith(h => h.Employee).ToList();
        return holidays;
    }


    [Authorize(Roles = "Employee, Accountant, Admin")]
    [HttpGet(nameof(GetAvailableDaysOnHolidayBalance))]
    public double GetAvailableDaysOnHolidayBalance(string userId)
    {
        var holidayWeek1To5Balance = db.HolidayWeek1to5Balance().FirstOrDefault(hb => hb.UserId == userId);
        var availableDaysForUser = holidayWeek1To5Balance.availableDays;
        return availableDaysForUser;
    }
    
}