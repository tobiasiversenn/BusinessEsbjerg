using API;

namespace Unit_tests;
using Xunit;
using LinqToDB;

public class UnitTestsTotalDaysCalculatorForWeeks1To5
{
    
    [Fact]
    public void CalculateFourHolidays()
    {
        //Arrange 
        var startDate = new DateOnly(2027, 3, 8);
        var endDate = new DateOnly(2027, 3, 11);
        var publicHolidays = new List<DateOnly>();

        //Act 
        var totalHolidays = TotalHolidaysCalculatorForWeeks1To5.CalculateRequestedDays(startDate, endDate, publicHolidays);


        //Assert
        Assert.Equal(4, totalHolidays);
    }

    
    [Fact]
    public void CalculateHolidaysWhereAWeekendIsIncluded()
    {
        //Arrange 
        var startDate = new DateOnly(2027, 5, 13);
        var endDate = new DateOnly(2027, 5, 19);
        var publicHolidays = new List<DateOnly>();

        //Act 
        var totalHolidays = TotalHolidaysCalculatorForWeeks1To5.CalculateRequestedDays(startDate, endDate, publicHolidays);


        //Assert
        Assert.Equal(5, totalHolidays);
        //We expect 5 days of holiday as Saturdays and sundays don't count as holiday
    }


    [Fact]
    public void CalculateOnlyAWeekend()
    {
        //Arrange 
        var startDate = new DateOnly(2027, 9, 18);
        var endDate = new DateOnly(2027, 9, 19);
        var publicHolidays = new List<DateOnly>();

        //Act 
        var totalHolidays = TotalHolidaysCalculatorForWeeks1To5.CalculateRequestedDays(startDate, endDate, publicHolidays);


        //Assert
        Assert.Equal(0, totalHolidays);
        //We expect 0 days of holiday as Saturdays and sundays don't count as holiday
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

        //Act 
        var totalHolidays = TotalHolidaysCalculatorForWeeks1To5.CalculateRequestedDays(startDate, endDate, publicHolidays);


        //Assert
        Assert.Equal(0, totalHolidays);
        //2027, 3, 25 is a thursday and a public holiday so it should not count as a holiday
        
    }
    
}