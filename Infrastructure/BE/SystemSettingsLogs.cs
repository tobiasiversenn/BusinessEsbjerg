using LinqToDB.Mapping;
using DataType = LinqToDB.DataType;

namespace Infrastructure.BE;

[Table("SystemSettingLogs")]
public class SystemSettingsLogs
{
    [PrimaryKey]
    public string Id { get; set; }
    
    [Column]
    public string ChangedColumn {get; set;}
    
    [Column]
    public string NewValue { get; set; }
    
    [Column]
    public DateOnly EffectiveFrom { get; set; }
    
    
}