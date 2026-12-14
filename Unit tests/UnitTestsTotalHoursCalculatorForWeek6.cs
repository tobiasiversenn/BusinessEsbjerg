using API;
using Infrastructure.BE;

namespace Unit_tests;
using Xunit;
using LinqToDB;

public class UnitTestsTotalHoursCalculatorForWeek6
{
    
    private WorkingSchedule CreateWorkingSchedule()
    {
        return new WorkingSchedule
        {
            StartTimeMonday = new TimeOnly(8, 0),
            EndTimeMonday = new TimeOnly(15, 30),

            StartTimeTuesday = new TimeOnly(8, 0),
            EndTimeTuesday = new TimeOnly(15, 30),

            StartTimeWednesday = new TimeOnly(8, 0),
            EndTimeWednesday = new TimeOnly(15, 30),

            StartTimeThursday = new TimeOnly(8, 0),
            EndTimeThursday = new TimeOnly(15, 30),

            StartTimeFriday = new TimeOnly(8, 0),
            EndTimeFriday = new TimeOnly(15, 0)
        };
    }
    
    [Fact]
    public void CalculateFourHolidays()
    {
        //Arrange 
        var startDate = new DateOnly(2027, 1, 5);
        var endDate = new DateOnly(2027, 1, 7);
        var publicHolidays = new List<DateOnly>();
        var workingSchedule = CreateWorkingSchedule();

        
        

        //Act 
        var totalHolidays = TotalHolidayHoursCalculatorForWeek6.CalculateRequestedHours(startDate, endDate, publicHolidays, workingSchedule);
        
        
        //Assert
        Assert.Equal(22.5, totalHolidays);
        //The fifth to seventh January is from a tuesday to a thursday
        //Mondays to thursdays working hours are 7.5 hours and friday 7 hours so the result should be 22.5 as 3 * 7.5 = 22.5
    }

    
    [Fact]
    public void CalculateHolidaysWhereAWeekendIsIncluded()
    {
        //Arrange 
        var startDate = new DateOnly(2027, 3, 8);
        var endDate = new DateOnly(2027, 3, 14);
        var publicHolidays = new List<DateOnly>();
        var workingSchedule = CreateWorkingSchedule();


        //Act 
        var totalHolidays = TotalHolidayHoursCalculatorForWeek6.CalculateRequestedHours(startDate, endDate, publicHolidays, workingSchedule);
        

        //Assert
        Assert.Equal(37, totalHolidays);
        //A full week is 37 hours, saturdays and sundays are counted off
    }


    [Fact]
    public void CalculateOnlyAWeekend()
    {
        //Arrange 
        var startDate = new DateOnly(2027, 9, 18);
        var endDate = new DateOnly(2027, 9, 19);
        var publicHolidays = new List<DateOnly>();
        var workingSchedule = CreateWorkingSchedule();

        //Act 
        var totalHolidays = TotalHolidayHoursCalculatorForWeek6.CalculateRequestedHours(startDate, endDate, publicHolidays, workingSchedule);


        //Assert
        Assert.Equal(0, totalHolidays);
        //We expect 0 hours of holiday as Saturdays and sundays don't count as holiday
    }

    
    [Fact]
    public void CalculateThatAPublicHolidayDoesNotCountAsHoliday()
    {
        //Arrange 
        var startDate = new DateOnly(2027, 3, 25);
        var endDate = new DateOnly(2027, 3, 25);
        var publicHolidays = new List<DateOnly>
        
        {
            new DateOnly(2027, 3, 25),
        };

        var workingSchedule = CreateWorkingSchedule();

        //Act 
        var totalHolidays = TotalHolidayHoursCalculatorForWeek6.CalculateRequestedHours(startDate, endDate, publicHolidays, workingSchedule);
        
        //Assert
        Assert.Equal(0, totalHolidays);
        //2027, 3, 25 is a thursday and a public holiday so it should not count as a holiday
        
    }
    
}