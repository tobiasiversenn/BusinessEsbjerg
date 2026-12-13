namespace API;

public class TotalHolidayHoursCalculatorForWeek6
{
    public static double CalculateRequestedHours(DateOnly startDate, DateOnly endDate, List<DateOnly> publicHolidayDates)
    {
        double totalHolidayHours = 0;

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

            if (date.DayOfWeek == DayOfWeek.Friday)
            {
                totalHolidayHours += 7;
            }
            else
            {
                totalHolidayHours += 7.5;
            }
            
        }

        return totalHolidayHours;

    }
}