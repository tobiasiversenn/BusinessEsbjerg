using API.DTOs;
using API.Security;
using Infrastructure.BE;
using Infrastructure.Database;
using LinqToDB;
using Microsoft.AspNetCore.Authorization;

using Microsoft.AspNetCore.Mvc;

namespace Api;


public class EmployeeQueries(MyDatabaseConnection db, IPasswordHasher passwordHasher) : ControllerBase
{
    [Authorize(Roles = "Employee, Accountant, Admin")]
    [HttpGet(nameof(GetAllEmployees))]
    public List<Employee> GetAllEmployees()
    {
        return db.Employees().ToList();
    }

    [Authorize(Roles = "Admin")]
    [HttpPost(nameof(PostEmployee))]
    public Employee PostEmployee(CreateEmployeeRequest createEmployeeRequest)
    {
        if (string.IsNullOrWhiteSpace(createEmployeeRequest.Name))
        {
            throw new ArgumentException("Name cannot be null or empty");
        }

        if (string.IsNullOrWhiteSpace(createEmployeeRequest.Password))
        {
            throw new ArgumentException("Password cannot be null or empty");
        }
        
        Employee employee = new Employee()
        {
            Id = Guid.NewGuid().ToString(),
            Name = createEmployeeRequest.Name,
            Email = $"{createEmployeeRequest.Name}@businessesbjerg.com",
            PasswordHash = passwordHasher.HashAndSaltPassword(createEmployeeRequest.Password)

        };
        db.Insert(employee);
        
        db.Insert(new HolidayWeek1to5Balance()
        {
            Id = Guid.NewGuid().ToString(),
            availableDays = 0,
            UserId = employee.Id,
        });
        
        db.Insert(new HolidayWeek6Balance()
        {
            Id = Guid.NewGuid().ToString(),
            availableHours = 0,
            UserId = employee.Id,
        });
        return employee;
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
    public Employee EditEmployee(string employeeId, string newUsername, string newPassword)

    {
        var employee = db.Employees().FirstOrDefault(e => e.Id == employeeId);
        employee.Name = newUsername;
        employee.PasswordHash = passwordHasher.HashAndSaltPassword(newPassword);
        employee.Email = $"{newUsername}@businessesbjerg.com";
        db.Update(employee);
        return employee;
    }

    [Authorize(Roles = "Employee, Accountant, Admin")]
    [HttpGet(nameof(FindEmployeeById))]
    public Boolean FindEmployeeById(string employeeId)
    {
        var employee = db.Employees().FirstOrDefault(e => e.Id == employeeId);
        if (employee == null)
        {
            return false;
        }

        return true;
    }
}