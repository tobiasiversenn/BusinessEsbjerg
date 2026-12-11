using Infrastructure.BE;
using LinqToDB;
using LinqToDB.Mapping;
using LinqToDB.Data;

using DataType = LinqToDB.DataType;

namespace Infrastructure.Database;

public class MyDatabaseConnection(DataOptions<MyDatabaseConnection> dataopts) : DataConnection(dataopts.Options)
{
    public ITable<Employee> Employees() => this.GetTable<Employee>();
    public ITable<Admin> Admins() => this.GetTable<Admin>();
    public ITable<Accountant> Accountants() => this.GetTable<Accountant>();

    public ITable<HolidayRequest> HolidayRequests() => this.GetTable<HolidayRequest>();

    public ITable<SystemSettings> SystemSettings() => this.GetTable<SystemSettings>();
    
    public ITable<SystemSettingChange> SystemSettingChange() => this.GetTable<SystemSettingChange>();
    
    public ITable<HolidayWeek1to5Balance> HolidayWeek1to5Balance() => this.GetTable<HolidayWeek1to5Balance>();
    
    public ITable<HolidayWeek6Balance> Week6Balance() => this.GetTable<HolidayWeek6Balance>();
    
    public ITable<PublicHolidays> PublicHolidays() => this.GetTable<PublicHolidays>();
    
    public ITable<WorkingSchedule> WorkingSchedule() => this.GetTable<WorkingSchedule>();
    
    public ITable<HolidayTransferRequest> HolidayTransferRequest() => this.GetTable<HolidayTransferRequest>();
    
    public ITable<SicknessRequest> SicknessRequest() => this.GetTable<SicknessRequest>();
}