using System.Security.Claims;
using Api;
using API;
using API.DTOs;
using API.Security;
using Infrastructure.BE;
using Infrastructure.Database;
using LinqToDB.Internal.Common;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace IntegrationTests;
using Xunit;
using LinqToDB;

public class IntegrationTests
{

    private readonly HolidayRequestQueries _holidayRequestQueries;
    private readonly HolidayBalanceQueries _holidayBalanceQueries;
    private readonly HolidaySicknessRequests _holidaySicknessRequests;
    private readonly EmployeeQueries _employeeQueries;
    
    private readonly Employee _testEmployee;
    private readonly IPasswordHasher _passwordHasher;
    
    private readonly MyDatabaseConnection _db;


    public IntegrationTests()
    {
        
        var options = new DataOptions()
            .UseSQLite("Data Source=test.db");
        _db = new MyDatabaseConnection(
            new DataOptions<MyDatabaseConnection>(options));

        _db.CreateTable<Employee>(tableOptions: TableOptions.CreateIfNotExists);
        _db.CreateTable<Admin>(tableOptions: TableOptions.CreateIfNotExists);
        _db.CreateTable<Accountant>(tableOptions: TableOptions.CreateIfNotExists);
        _db.CreateTable<HolidayRequest>(tableOptions: TableOptions.CreateIfNotExists);
        _db.CreateTable<HolidayWeek1to5Balance>(tableOptions: TableOptions.CreateIfNotExists);
        _db.CreateTable<HolidayWeek6Balance>(tableOptions: TableOptions.CreateIfNotExists);
        _db.CreateTable<SystemSettings>(tableOptions: TableOptions.CreateIfNotExists);
        _db.CreateTable<SystemSettingChange>(tableOptions: TableOptions.CreateIfNotExists);
        _db.CreateTable<HolidayWeek1to5Balance>(tableOptions: TableOptions.CreateIfNotExists);
        _db.CreateTable<HolidayWeek6Balance>(tableOptions: TableOptions.CreateIfNotExists);
        _db.CreateTable<PublicHolidays>(tableOptions: TableOptions.CreateIfNotExists);
        _db.CreateTable<WorkingSchedule>(tableOptions: TableOptions.CreateIfNotExists);
        _db.CreateTable<HolidayTransferRequest>(tableOptions: TableOptions.CreateIfNotExists);
        _db.CreateTable<SicknessRequest>(tableOptions: TableOptions.CreateIfNotExists);

        
        _passwordHasher = new Argon2PasswordHasher();

        
        _holidayRequestQueries = new HolidayRequestQueries(_db);
        _holidayBalanceQueries = new HolidayBalanceQueries(_db);
        _holidaySicknessRequests = new HolidaySicknessRequests(_db);
        _employeeQueries = new EmployeeQueries(_db, _passwordHasher);
        
        _passwordHasher = new Argon2PasswordHasher();
        
        _testEmployee = new Employee
        {
            Id = Guid.NewGuid().ToString(),
            Name = "TestEmployee",
            PasswordHash = _passwordHasher.HashAndSaltPassword("testpassword")
        };
        
        _db.Insert(_testEmployee);

        _db.Insert(new HolidayWeek1to5Balance
        {
            UserId = _testEmployee.Id,
            availableDays = 25
        });
        
        _db.Insert(new HolidayWeek6Balance()
        {
            UserId = _testEmployee.Id,
            availableHours = 37
        });
        
        var claims = new[]
        {
            new Claim(ClaimTypes.NameIdentifier, _testEmployee.Id),
            new Claim(ClaimTypes.Name, _testEmployee.Name),
            new Claim(ClaimTypes.Role, "Employee")
        };

        var identity = new ClaimsIdentity(claims, "Bearer");
        var controllerContext = new ControllerContext
            
        {
            HttpContext = new DefaultHttpContext
            {
                User = new ClaimsPrincipal(identity)
            }
        };

        _holidayRequestQueries.ControllerContext = controllerContext;
        _holidaySicknessRequests.ControllerContext = controllerContext;
        _holidayBalanceQueries.ControllerContext = controllerContext;
        _employeeQueries.ControllerContext = controllerContext;
    }

    [Fact]
    public void TestCreateHolidayRequest()
    {
        // Arrange
        HolidayRequest holidayRequest = new HolidayRequest
        {
            UserId = _testEmployee.Id,
            StartDate = new DateOnly(2027, 5, 10),
            EndDate = new DateOnly(2027, 5, 15),
            HolidayAccount = "Weeks 1-5"

            //The rest of the informations about a holiday request is handled
            //in the HolidayRequestQueries in the CreateHolidayRequest method in the API layer. This is the case for many of these
            //Business Entities that the rest of their informations are filled in the API layer
            
        };
        
        //Act
        _holidayRequestQueries.CreateHolidayRequest(holidayRequest);
        
        //Assert 
        Boolean doesHolidayRequestExist = _holidayRequestQueries.DoesHolidayRequestExist(holidayRequest.Id);
        Assert.True(doesHolidayRequestExist);
    }


    [Fact]
    public void TestApproveHolidayRequestExistsForUser()
    {
        // Arrange
        HolidayRequest holidayRequest = new HolidayRequest
        {
            UserId = _testEmployee.Id,
            StartDate = new DateOnly(2027, 3, 2),
            EndDate = new DateOnly(2027, 3, 7),
            HolidayAccount = "Weeks 1-5"

            //The rest of the informations about a holiday request is handled in the HolidayRequestQueries in the CreateHolidayRequest method in the API layer
        };

        //Act
        _holidayRequestQueries.CreateHolidayRequest(holidayRequest);
        _holidayRequestQueries.ApproveHolidayRequest(holidayRequest.Id);
        
        //Assert 
        Boolean doesHolidayExistForSpecificUser = _holidayRequestQueries.DoesHolidayRequestExistForSpecificUser(holidayRequest.UserId);
        Assert.True(doesHolidayExistForSpecificUser);

    }

    [Fact]
    public void TestDeclineHolidayRequestForUser()
    {
        //Arrange 
        HolidayRequest holidayRequest = new HolidayRequest
        {
            UserId = _testEmployee.Id,
            StartDate = new DateOnly(2027, 8, 4),
            EndDate = new DateOnly(2027, 8, 7),
            HolidayAccount = "Weeks 1-5"

        };
        
        //Act 
        _holidayRequestQueries.CreateHolidayRequest(holidayRequest);
        _holidayRequestQueries.DeclineHolidayRequest(holidayRequest.Id);
        
        //Assert 
        Boolean checkIfDeniedHolidayRequestGetsStatusDeclined = _holidayRequestQueries.CheckIfDeniedHolidayRequestExistsForSpecificUser(holidayRequest.UserId);
        Assert.True(checkIfDeniedHolidayRequestGetsStatusDeclined);
    }

    
    [Fact]
    public void TestHolidayApprovedToUserSubtractsHolidayBalance()
    {
        //Arrange 
        HolidayRequest holidayRequest = new HolidayRequest
        {
            UserId = _testEmployee.Id,
            StartDate = new DateOnly(2027, 4, 13),
            EndDate = new DateOnly(2027, 4, 15),
            HolidayAccount = "Weeks 1-5"
        };
        
        //Act 
        _holidayRequestQueries.CreateHolidayRequest(holidayRequest);
        _holidayRequestQueries.ApproveHolidayRequest(holidayRequest.Id);
        _holidayBalanceQueries.SubtractHolidayBalance(holidayRequest.Id);
        var holidaysLeft = _holidayBalanceQueries.GetAvailableDaysOnHolidayBalance(_testEmployee.Id);
        
        //Assert
        //We use 22 as the expected result in assert.equal because the employee originally has 25 days of holiday and the holiday request date is from the 13th april to 15th april
        //which is 3 days so we expect 22 days left to be used after the employee has its holiday request approved
        Assert.Equal(holidaysLeft, 22);

    }


    [Fact]
    public void TestIfUserCanApplyHolidayWithNotEnoughAvailableDays()
    {
        //Arrange 
        HolidayRequest holidayRequest = new HolidayRequest
        {
            UserId = _testEmployee.Id,
            StartDate = new DateOnly(2027, 5, 3),
            EndDate = new DateOnly(2027, 8, 10),
            HolidayAccount = "Weeks 1-5"
        };
        
        //Act
        _holidayRequestQueries.CreateHolidayRequest(holidayRequest);
        
        
        //Assert
        Boolean doesHolidayExistForSpecificUser = _holidayRequestQueries.DoesHolidayRequestExistForSpecificUser(holidayRequest.UserId);
        Assert.False(doesHolidayExistForSpecificUser);
        
        
    }
    
    

    [Fact]
    public void TestHolidayRequestDuringWeekendsCountAsZeroDays()
    {
        //Arrange 
        HolidayRequest holidayRequest = new HolidayRequest
        {
            UserId = _testEmployee.Id,
            StartDate = new DateOnly(2027, 9, 4), 
            EndDate = new DateOnly(2027, 9, 5),
            HolidayAccount = "Weeks 1-5"
            
            //2027, 9, 4 is a saturday and 2027,9, 5 is a sunday so a holiday request is here being requested on a weekend which should count as zero days
        };
        
        //Act
        _holidayRequestQueries.CreateHolidayRequest(holidayRequest);
        
        //Assert 
        var totalDays = holidayRequest.RequestedDays;
        Assert.Equal(0, totalDays);

    }


    [Fact]
    public void TestCreateHolidayRequestDuringPublicHolidaysCountAsZeroDays()
    {
        //Arrange 
        HolidayRequest holidayRequest = new HolidayRequest
        {
            UserId = _testEmployee.Id,
            StartDate = new DateOnly(2027, 12, 25), 
            EndDate = new DateOnly(2027, 12, 25),
            HolidayAccount = "Weeks 1-5"
            
        };
        
        //Act
        _holidayRequestQueries.CreateHolidayRequest(holidayRequest);
        
        //Assert 
        var totalDays = holidayRequest.RequestedDays;
        Assert.Equal(0, totalDays);
        
    }
    
    
    [Fact]
    public void TestCreateSicknessRequest()
    {
        //Arrange 
        HolidayRequest holidayRequest = new HolidayRequest
        {
            UserId = _testEmployee.Id,
            StartDate = new DateOnly(2027, 4, 13),
            EndDate = new DateOnly(2027, 4, 15),
            HolidayAccount = "Weeks 1-5"
        };
        
        SicknessRequest sicknessRequest = new SicknessRequest
        {
            HolidayRequestId = holidayRequest.Id
        };

        

        //Act
        _holidayRequestQueries.CreateHolidayRequest(holidayRequest);
        
        
        _holidaySicknessRequests.PostSicknessRequest(sicknessRequest);
        
        //Assert
        var doesSicknessRequestExistForUser = _holidaySicknessRequests.DoesSicknessRequestExistForSpecificUser(_testEmployee.Id);
        Assert.True(doesSicknessRequestExistForUser);
    }


    [Fact]
    public void TestApprovedSicknessRequestRefundsHolidays()
    {
        //Arrange 
        HolidayRequest holidayRequest = new HolidayRequest
        {
            UserId = _testEmployee.Id,
            StartDate = new DateOnly(2027, 9, 2),
            EndDate = new DateOnly(2027, 9, 7),
            HolidayAccount = "Weeks 1-5"
        };
        
        
        //Act
        _holidayRequestQueries.CreateHolidayRequest(holidayRequest);
        _holidayRequestQueries.ApproveHolidayRequest(holidayRequest.Id);
        _holidayBalanceQueries.SubtractHolidayBalance(holidayRequest.Id);
        
        SicknessRequest sicknessRequest = new SicknessRequest
        {
            HolidayRequestId = holidayRequest.Id
        };
        
        _holidaySicknessRequests.PostSicknessRequest(sicknessRequest);
        
        _holidaySicknessRequests.ApproveSicknessRequest(sicknessRequest.Id);
        
        var availableHolidaysForUser = _holidayBalanceQueries.GetAvailableDaysOnHolidayBalance(_testEmployee.Id);
        
        //Assert
        Assert.Equal(25, availableHolidaysForUser);
    }
    
    
    [Fact]
    public void TestCreateEmployee()
    {
        //Arrange
        var createEmployeeRequest = new CreateEmployeeRequest
        {
            Name = _testEmployee.Name,
            Password = "Mypassword123"
        };


        //Act
        var employee = _employeeQueries.PostEmployee(createEmployeeRequest);


        //Assert
        Boolean doesEmployeeExist = _employeeQueries.FindEmployeeById(employee.Id);
        Assert.True(doesEmployeeExist);
    }
    
    
    [Fact]
    public void TestDeleteEmployee()
    {
        //Arrange
        var createEmployeeRequest = new CreateEmployeeRequest
        {
            Name = _testEmployee.Name,
            Password = "Mypassword123"
        };


        //Act
        var employee = _employeeQueries.PostEmployee(createEmployeeRequest);
        _employeeQueries.DeleteEmployee(employee.Id);


        //Assert
        Boolean doesEmployeeExist = _employeeQueries.FindEmployeeById(employee.Id);
        Assert.False(doesEmployeeExist);
    }
}