namespace Infrastructure.BE;
using LinqToDB.Mapping;
using DataType = LinqToDB.DataType;

[Table("SicknessRequest")]

public class SicknessRequest
{
    [PrimaryKey] public string Id { get; set; }
    
    [Column]
    public string UserId { get; set; } = string.Empty;
    
    [Column]
    public string Status { get; set; } = "Pending";
    
    [Column]
    public DateOnly CreatedAtUtc { get; set; }
    
    [Column]
    public string HolidayRequestId { get; set; } = string.Empty;
    
    [Association(ThisKey = nameof(UserId), OtherKey = nameof(BE.Employee.Id), CanBeNull = false)]
    public Employee Employee { get; set; } = null!;
    
    [Association(ThisKey = nameof(HolidayRequestId), OtherKey = nameof(BE.HolidayRequest.Id), CanBeNull = false)]
    public HolidayRequest HolidayRequest { get; set; } = null!;
    
}