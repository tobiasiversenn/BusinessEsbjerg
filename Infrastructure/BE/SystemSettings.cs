using LinqToDB.Mapping;
using DataType = LinqToDB.DataType;

namespace Infrastructure.BE;

[Table("SystemSettings")]

public class SystemSettings
{
    [PrimaryKey]
    public string Id { get; set; }

    [Column] 
    public double Week1To5MonthlyEarnings { get; set; }
    
    [Column]
    public string Week1To5EarningPeriodStartDate { get; set; }

    [Column]
    public string Week1To5EarningPeriodEndDate { get; set; }
    
    [Column] public string Week1To5UsuagePeriodStartDate { get; set; }
    
    [Column] public string Week1To5UsuagePeriodEndDate { get; set; }

    [Column] public int MainHolidayLength { get; set; }

    [Column] public string MainHolidayPeriodStartDate { get; set; }
    
    [Column] public string MainHolidayPeriodEndDate { get; set; }


    [Column] public int MainHolidayNotice { get; set; }

    [Column] public int OtherHolidayNotice { get; set; }


    [Column] public double Week6MonthlyEarnings { get; set; }

    [Column] public string Week6MonthlyEarningPeriodStartDate { get; set; }
    
    [Column] public string Week6MonthlyEarningPeriodEndDate { get; set; }

    
    [Column] public string Week6UsuagePeriodStartDate { get; set; }
    
    [Column] public string Week6UsuagePeriodEndDate { get; set; }
    
    [Column] public DateOnly EffectiveFrom { get; set; }

}



