namespace Infrastructure.BE;
using LinqToDB.Mapping;
using DataType = LinqToDB.DataType;



[Table("PublicHolidays")]

public class PublicHolidays
{
    [PrimaryKey] public string Id { get; set; }

    [Column]
    public string Name { get; set; }
    
    [Column]
    public DateOnly Date { get; set; }
    
    
    
}