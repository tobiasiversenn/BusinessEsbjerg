using Infrastructure.BE;
using Infrastructure.Database;
using LinqToDB;
using Microsoft.AspNetCore.Authorization;

using Microsoft.AspNetCore.Mvc;

namespace Api;


public class EmployeeQueries(MyDatabaseConnection db) : ControllerBase
{
    [Authorize(Roles = "Employee, Accountant, Admin")]
    [HttpGet(nameof(GetAllEmployees))]
    public List<Employee> GetAllEmployees()
    {
        return db.Employees().ToList();
    }

    [Authorize(Roles = "Admin")]
    [HttpPost(nameof(PostEmployee))]
    public void PostEmployee(Employee employee)
    {
        employee.Id = Guid.NewGuid().ToString();
        employee.PasswordHash = "";
        db.Insert(employee);
    }

    [Authorize(Roles = "Admin")]
    [HttpDelete(nameof(DeleteEmployee))]

    public void DeleteEmployee(string employeeId)
    {
        var employee = db.Employees().FirstOrDefault(e => e.Id == employeeId);
        if (employee != null)
            db.Delete(employee);
    }

    [Authorize(Roles = "Admin")]
    [HttpPut(nameof(EditEmployee))]
    public void EditEmployee(string employeeId, string newUsername, string newPassword)

    {
        var employee = db.Employees().FirstOrDefault(e => e.Id == employeeId);
        employee.Name = newUsername;
        employee.PasswordHash = "";
        db.Update(employee);
    }

}