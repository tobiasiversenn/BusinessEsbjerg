using LinqToDB.Mapping;
using DataType = LinqToDB.DataType;

namespace Infrastructure.BE;

[Table("HolidayWeek6Balance")]

public class HolidayWeek6Balance
{
    [PrimaryKey] public string Id { get; set; }
    
    
    
    [Column]
    public double availableHours  { get; set; }

    public void MonthlyBalanceIncreaseHolidays()
    {
        availableHours+=3.083;
    }


    [Column]
    public string UserId { get; set; } = string.Empty;
    
    [Association(ThisKey = nameof(UserId), OtherKey = nameof(BE.Employee.Id), CanBeNull = false)]
    public Employee Employee { get; set; } = null!;
}