using Infrastructure.BE;
using Infrastructure.Database;
using LinqToDB;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Globalization;


namespace API;

public class SystemSettingQueries(MyDatabaseConnection db) : ControllerBase
{
    [Authorize(Roles = "Admin, Employee, Accountant")]
    [HttpGet(nameof(GetSystemSettingsCurrentlyInUse))]
    public SystemSettings? GetSystemSettingsCurrentlyInUse()
    {
        var today = DateOnly.FromDateTime(DateTime.Today);
        return db.SystemSettings().Where(s => s.EffectiveFrom <= today).OrderByDescending(s => s.EffectiveFrom).FirstOrDefault();
    }

    [Authorize(Roles = "Admin")]
    [HttpGet(nameof(GetAllSystemSettings))]
    public List<SystemSettings> GetAllSystemSettings()
    {
        return db.SystemSettings().ToList();
    }
    
    
    [Authorize(Roles = "Admin")]
    [HttpPost(nameof(PostSystemSetting))]
    public void PostSystemSetting(SystemSettings systemSetting)
    {
        systemSetting.Id = Guid.NewGuid().ToString();
        db.Insert(systemSetting);
    }


    [Authorize(Roles = "Admin")]
    [HttpPost(nameof(PostSystemSettingWithAChangedParameter))]
    public void PostSystemSettingWithAChangedParameter(string parameterName, string parameterValue, string effectiveFrom)
    {
        var effectiveFromDate = DateOnly.Parse(effectiveFrom);
        var currentSystemSetting = db.SystemSettings().Where(s => s.EffectiveFrom <= effectiveFromDate)
            .OrderByDescending(s => s.EffectiveFrom).FirstOrDefault();
        
        
        if (currentSystemSetting == null)
        {
            Console.WriteLine("There is no current system setting");
            return;
        }

        var newSystemSetting = new SystemSettings()
        {
            Id = Guid.NewGuid().ToString(),
            Week1To5MonthlyEarnings = currentSystemSetting.Week1To5MonthlyEarnings,
            Week1To5EarningPeriodStartDate = currentSystemSetting.Week1To5EarningPeriodStartDate,
            Week1To5EarningPeriodEndDate = currentSystemSetting.Week1To5EarningPeriodEndDate,
            Week1To5UsagePeriodStartDate = currentSystemSetting.Week1To5UsagePeriodStartDate,
            Week1To5UsagePeriodEndDate = currentSystemSetting.Week1To5UsagePeriodEndDate,
            MainHolidayLength = currentSystemSetting.MainHolidayLength,
            MainHolidayPeriodStartDate = currentSystemSetting.MainHolidayPeriodStartDate,
            MainHolidayPeriodEndDate = currentSystemSetting.MainHolidayPeriodEndDate,
            MainHolidayNotice = currentSystemSetting.MainHolidayNotice,
            OtherHolidayNotice = currentSystemSetting.OtherHolidayNotice,
            Week6MonthlyEarnings = currentSystemSetting.Week6MonthlyEarnings,
            Week6MonthlyEarningPeriodStartDate = currentSystemSetting.Week6MonthlyEarningPeriodStartDate,
            Week6MonthlyEarningPeriodEndDate = currentSystemSetting.Week6MonthlyEarningPeriodEndDate,
            Week6UsagePeriodStartDate = currentSystemSetting.Week6UsagePeriodStartDate,
            Week6UsagePeriodEndDate = currentSystemSetting.Week6UsagePeriodEndDate,
            EffectiveFrom = DateOnly.Parse(effectiveFrom)

        };
        
        
        
        if (parameterName == "Week1To5MonthlyEarnings")
        {
            newSystemSetting.Week1To5MonthlyEarnings = double.Parse(parameterValue, CultureInfo.InvariantCulture);
            
        }
        
        
        else if (parameterName == "Week1To5EarningPeriod"){
            var dates = parameterValue.Split(" - ");
            var earningPeriodStartDate = dates[0];
            var earningPeriodEndDate = dates[1];
            newSystemSetting.Week1To5EarningPeriodStartDate = earningPeriodStartDate;
            newSystemSetting.Week1To5EarningPeriodEndDate = earningPeriodEndDate;

        }
        
        else if (parameterName == "Week1To5UsagePeriod")
        {
            var dates = parameterValue.Split(" - ");
            var usagePeriodStartDate = dates[0];
            var usagePeriodEndDate = dates[1];
            newSystemSetting.Week1To5UsagePeriodStartDate = usagePeriodStartDate;
            newSystemSetting.Week1To5UsagePeriodEndDate = usagePeriodEndDate;
            
        }
        
        else if (parameterName == "MainHolidayLength")
        {
            newSystemSetting.MainHolidayLength = int.Parse(parameterValue);
            
        }
        
        else if (parameterName == "MainHolidayPeriod")
        {
            var  dates = parameterValue.Split(" - ");
            var periodStartDate = dates[0];
            var periodEndDate = dates[1];
            
            newSystemSetting.MainHolidayPeriodStartDate = periodStartDate;
            newSystemSetting.MainHolidayPeriodEndDate = periodEndDate;
            
        }
        
        else if (parameterName == "MainHolidayNotice")
        {
            newSystemSetting.MainHolidayNotice = int.Parse(parameterValue);
            
        }
        
        else if (parameterName == "OtherHolidayNotice")
        {
            newSystemSetting.OtherHolidayNotice = int.Parse(parameterValue);
        }
        
        else if (parameterName == "Week6MonthlyEarnings")
        {
            newSystemSetting.Week6MonthlyEarnings = double.Parse(parameterValue, CultureInfo.InvariantCulture);
            
        }
        
        else if (parameterName == "Week6MonthlyEarningPeriod")
        {
            var dates = parameterValue.Split(" - ");
            var earningPeriodStartDate = dates[0];
            var earningPeriodEndDate = dates[1];
            newSystemSetting.Week6MonthlyEarningPeriodStartDate = earningPeriodStartDate;
            newSystemSetting.Week6MonthlyEarningPeriodEndDate = earningPeriodEndDate;
            
        }
        
        else if (parameterName == "Week6UsagePeriod")
        {
            var  dates = parameterValue.Split(" - ");
            var usagePeriodStartDate = dates[0];
            var usagePeriodEndDate = dates[1];
            newSystemSetting.Week6UsagePeriodStartDate = usagePeriodStartDate;
            newSystemSetting.Week6UsagePeriodEndDate = usagePeriodEndDate;
        }

        var existingSystemSetting = db.SystemSettings().FirstOrDefault(s => s.EffectiveFrom == effectiveFromDate);
        
        if (existingSystemSetting != null)
        {
            newSystemSetting.Id = existingSystemSetting.Id;
            db.Update(newSystemSetting);
        }
        else
        {
            db.Insert(newSystemSetting);
        }
    }



}