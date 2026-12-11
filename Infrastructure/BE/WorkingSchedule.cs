using LinqToDB.Mapping;
using DataType = LinqToDB.DataType;


namespace Infrastructure.BE;

[Table("WorkingSchedule")]

public class WorkingSchedule
{
    [PrimaryKey]
    public string Id { get; set; }
    
    [Column]
    public TimeOnly StartTime { get; set; }
    
    [Column]
    public TimeOnly EndTime { get; set; }
    
    [Column]
    public string UserId { get; set; } = string.Empty;
    
    [Association(ThisKey = nameof(UserId), OtherKey = nameof(BE.Employee.Id), CanBeNull = false)]
    public Employee Employee { get; set; } = null!;
    
}