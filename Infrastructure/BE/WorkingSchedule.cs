using LinqToDB.Mapping;
using DataType = LinqToDB.DataType;


namespace Infrastructure.BE;

[Table("WorkingSchedule")]

public class WorkingSchedule
{
    [PrimaryKey]
    public string Id { get; set; }
    
    [Column]
    public TimeOnly StartTimeMonday { get; set; }
    
    [Column]
    public TimeOnly EndTimeMonday { get; set; }
    
    [Column]
    public TimeOnly StartTimeTuesday { get; set; }
    
    [Column]
    public TimeOnly EndTimeTuesday { get; set; }
    
    [Column]
    public TimeOnly StartTimeWednesday { get; set; }
    
    [Column]
    public TimeOnly EndTimeWednesday { get; set; }
    
    [Column]
    public TimeOnly StartTimeThursday { get; set; }
    
    [Column]
    public TimeOnly EndTimeThursday { get; set; }
    
    [Column]
    public TimeOnly StartTimeFriday { get; set; }
    
    [Column]
    public TimeOnly EndTimeFriday { get; set; }
    
    [Column]
    public DateOnly UsagePeriodStartDate { get; set; }
    
    [Column]
    public DateOnly UsagePeriodEndDate { get; set; }
    
    [Column]
    public string UserId { get; set; } = string.Empty;
    
    [Association(ThisKey = nameof(UserId), OtherKey = nameof(BE.Employee.Id), CanBeNull = false)]
    public Employee Employee { get; set; } = null!;
    
}