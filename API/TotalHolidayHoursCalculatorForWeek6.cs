using Infrastructure.BE;

namespace API;

public class TotalHolidayHoursCalculatorForWeek6
{
    public static double CalculateRequestedHours(DateOnly startDate, DateOnly endDate, List<DateOnly> publicHolidayDates, WorkingSchedule workingSchedule)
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

            if (date.DayOfWeek == DayOfWeek.Monday)
            {
                totalHolidayHours += (workingSchedule.EndTimeMonday - workingSchedule.StartTimeMonday).TotalHours;
            }

            if (date.DayOfWeek == DayOfWeek.Tuesday)
            {
                totalHolidayHours += (workingSchedule.EndTimeTuesday - workingSchedule.StartTimeTuesday).TotalHours;
            }

            if (date.DayOfWeek == DayOfWeek.Wednesday)
            {
                totalHolidayHours += (workingSchedule.EndTimeWednesday - workingSchedule.StartTimeWednesday).TotalHours;
            }

            if (date.DayOfWeek == DayOfWeek.Thursday)
            {
                totalHolidayHours += (workingSchedule.EndTimeThursday - workingSchedule.StartTimeThursday).TotalHours;
            }

            if (date.DayOfWeek == DayOfWeek.Friday)
            {
                totalHolidayHours += (workingSchedule.EndTimeFriday - workingSchedule.StartTimeFriday).TotalHours;
            }
        }

        return totalHolidayHours;

    }
}