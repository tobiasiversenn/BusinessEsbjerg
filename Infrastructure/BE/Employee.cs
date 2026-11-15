using LinqToDB.Mapping;
using DataType = LinqToDB.DataType;

namespace Infrastructure.BE;

[Table("Employees")]


public class Employee
{
    [PrimaryKey] public string Id { get; set; }
    [Column] public string Name { get; set; }
    [Column] public string PasswordHash { get; set; }
    [Column] public string Email { get; set; }
}