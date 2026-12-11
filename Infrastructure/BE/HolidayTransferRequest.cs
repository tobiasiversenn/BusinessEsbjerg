using System;
using LinqToDB.Mapping;
using DataType = LinqToDB.DataType;


namespace Infrastructure.BE;

[Table("HolidayTransferRequest")]

public class HolidayTransferRequest
{
    [PrimaryKey] 
    public string Id { get; set; }
 

    [Column]
    public string UserId { get; set; } = string.Empty;
    
    
    [Column]
    public string HolidayAccount { get; set; } = string.Empty;
    

    [Column]
    public DateOnly CreatedAtUtc { get; set; }
    
    [Association(ThisKey = nameof(UserId), OtherKey = nameof(BE.Employee.Id), CanBeNull = false)]
    public Employee Employee { get; set; } = null!;
}