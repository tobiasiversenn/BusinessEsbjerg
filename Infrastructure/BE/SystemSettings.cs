using LinqToDB.Mapping;
using DataType = LinqToDB.DataType;

namespace Infrastructure.BE;

[Table("SystemSettings")]

public class SystemSettings
{
    [PrimaryKey] public string Id { get; set; }

    [Column] 
    public double Week1To5MonthlyEarnings { get; set; } = 2.08;
    
    [Column]
    public string Week1To5EarningPeriod { get; set; } = "1/9 - 31/8";
    
    [Column]
    public string Week1To5UsuagePeriod { get; set; } = "1/9 - 31/12";

    [Column] public int MainHolidayLength { get; set; } = 15;

    [Column] public string MainHolidayPeriod { get; set; } = "1/5 - 30/9";

    [Column] public string MainHolidayNotice { get; set; } = "3 months";

    [Column] public string OtherHolidayNotice { get; set; } = "1 month";


    [Column] public double Week6MonthlyEarnings { get; set; } = 3.083;

    [Column] public string Week6MonthlyEarningPeriod { get; set; } = "1/1 - 31/12";
    
    [Column] public string Week6UsuagePeriod { get; set; } = "1/5 - 30/4";
    
    
}



