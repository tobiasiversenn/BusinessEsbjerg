using LinqToDB.Mapping;

namespace Infrastructure.BE;

[Table("Accountant")]

public class Accountant
{
    [PrimaryKey] public string Id { get; set; }
    [Column] public string Name { get; set; }
    [Column] public string PasswordHash { get; set; }
    [Column] public string Email { get; set; }
}