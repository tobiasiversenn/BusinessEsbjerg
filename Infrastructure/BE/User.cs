using LinqToDB.Mapping;
using DataType = LinqToDB.DataType;

namespace Infrastructure.BE;

[Table("Users")]


public class User
{
    [PrimaryKey] public string Id { get; set; }
    [Column] public string Name { get; set; }
    [Column] public string PasswordHash { get; set; }
    [Column] public string Email { get; set; }
}