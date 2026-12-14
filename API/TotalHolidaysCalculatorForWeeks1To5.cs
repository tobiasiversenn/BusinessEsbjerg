using Infrastructure.BE;

namespace API;

public class TotalHolidaysCalculatorForWeeks1To5
{
   public static int CalculateRequestedDays(DateOnly startDate, DateOnly endDate, List<DateOnly> publicHolidayDates)
    {
        int holidayDays = 0;

        for (var date = startDate; date <= endDate; date = date.AddDays(1))
        {
            if (date.DayOfWeek == DayOfWeek.Saturday || date.DayOfWeek == DayOfWeek.Sunday)
            {
                continue;
            }

            if (publicHolidayDates.Contains(date))
            {
                continue;
            }

            holidayDays++;
        }


        Console.WriteLine("Total holiday days: " + holidayDays);
        return holidayDays;
    }
}