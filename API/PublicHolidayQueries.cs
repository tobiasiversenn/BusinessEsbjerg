using Infrastructure.BE;
using Infrastructure.Database;
using LinqToDB;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace API;

public class PublicHolidayQueries (MyDatabaseConnection db) : ControllerBase
{
    [Authorize(Roles = "Employee, Accountant, Admin")]
    [HttpGet(nameof(GetNext4UpcomingHolidays))]
    public List<PublicHolidays> GetNext4UpcomingHolidays()
    {
        var dateToday = DateOnly.FromDateTime(DateTime.Today);
        var allHolidays = db.PublicHolidays().ToList();
        return allHolidays.Where(h => h.Date >= dateToday).OrderBy(h => h.Date).Take(4).ToList();
    }

    [Authorize(Roles = "Employee, Accountant, Admin")]
    [HttpGet(nameof(GetAllPublicHolidays))]
    public List<PublicHolidays> GetAllPublicHolidays()
    {
        return db.PublicHolidays().ToList().GroupBy(h => h.Date).Select(g => g.First()).OrderBy(h => h.Date).ToList();
    }
}