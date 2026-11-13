using Infrastructure.BE;
using LinqToDB;
using LinqToDB.Mapping;
using LinqToDB.Data;

using DataType = LinqToDB.DataType;

namespace Infrastructure.Database;

public class MyDatabaseConnection(DataOptions<MyDatabaseConnection> dataopts) : DataConnection(dataopts.Options)
{
    public ITable<User> Users() => this.GetTable<User>();
    public ITable<Admin> Admins() => this.GetTable<Admin>();
    public ITable<HolidayRequest> HolidayRequests() => this.GetTable<HolidayRequest>();

}