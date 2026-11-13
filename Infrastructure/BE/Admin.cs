using LinqToDB.Mapping;
using DataType = LinqToDB.DataType;

namespace Infrastructure.BE;

[Table("Admins")]
 
public class Admin
{
    [PrimaryKey] public string Id { get; set; }
    [Column] public string Name { get; set; }
    [Column] public string PasswordHash { get; set; }
    [Column] public string Email { get; set; }


    
}