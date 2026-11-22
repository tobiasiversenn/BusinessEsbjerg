using LinqToDB.Mapping;
using DataType = LinqToDB.DataType;

namespace Infrastructure.BE;

[Table("HolidayWeek1to5Balance")]

public class HolidayWeek1to5Balance
{
    [PrimaryKey] public string Id { get; set; }
    
    [Column] 
    public double availableDays { get; set; }
    
    [Column]
    public int availableHours  { get; set; }

    public void MonthlyBalanceIncreaseHolidays()
    {
        availableDays+=2.08;
    }


    [Column]
    public string UserId { get; set; } = string.Empty;
    
    [Association(ThisKey = nameof(UserId), OtherKey = nameof(BE.Employee.Id), CanBeNull = false)]
    public Employee Employee { get; set; } = null!;

}