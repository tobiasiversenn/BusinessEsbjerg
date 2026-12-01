import {useEffect, useState} from "react";
import {api, type HolidayWeek1To5Balance, type HolidayWeek6Balance, type SystemSettings} from "@/api/Api.ts";

export function RequestHoliday() {
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [holidayAccount, setHolidayAccount] = useState("Weeks 1-5");
    const [systemSettingsCurrentlyInUse, setSystemSettingsCurrentlyInUse] = useState<SystemSettings>();
    const [holidayType, setHolidayType] = useState("Normal holiday");
    
    const [currentWeek1To5HolidayBalance, setCurrentWeek1To5HolidayBalance] = useState<HolidayWeek1To5Balance>();
    const [currentWeek6HolidayBalance, setCurrentWeek6HolidayBalance] = useState<HolidayWeek6Balance>();

    useEffect(() => {
        api.getSystemSettingsCurrentlyInUse.systemSettingQueriesGetSystemSettingsCurrentlyInUse()
            .then((r: SystemSettings) => {
                setSystemSettingsCurrentlyInUse(r);
            })
        
        api.getWeek1To5HolidayBalance.holidayBalanceQueriesGetWeek1To5HolidayBalance()
            .then((r: HolidayWeek1To5Balance)=> {
                setCurrentWeek1To5HolidayBalance(r)
            })
        
        api.getWeek6HolidayBalance.holidayBalanceQueriesGetWeek6HolidayBalance()
            .then((r: HolidayWeek6Balance)=> {
                setCurrentWeek6HolidayBalance(r)
            })
        
        
    }, []);

   
    const noticeMonths = holidayType == "Normal holiday" ? systemSettingsCurrentlyInUse?.otherHolidayNotice : systemSettingsCurrentlyInUse?.mainHolidayNotice

    let minDate: string | undefined;
    if (noticeMonths != null) {
    
    const date = new Date();
    
    date.setMonth(date.getMonth() + noticeMonths)
        minDate = date.toISOString().split("T")[0];
}

    return (
        <>
            <div className="PageContent">
            <h1>
                Employee Page
            </h1>
                
                <div className="PageContentRequestHoliday">
            <div className="RequestHolidayDiv">
                    
                <h1>Request holiday</h1>
                <p>Enter the form in order to request holiday</p>


                <div className="SelectHolidayDiv">
                    <div className="FormField">
                        <label className="RequestHolidayAlignTextToLeft">Select holiday type</label>
                        <select className="InputFieldRequestHoliday" value={holidayType} onChange={(e) => setHolidayType(e.target.value)} required>
                            <option value="Normal holiday" onChange={(e) => setHolidayType(e.target.value)}>Normal holiday</option>
                            <option value="Summer holiday" onChange={(e) => setHolidayType(e.target.value)}>Summer holiday</option>
                        </select>
                        <label>When requesting normal holiday, please submit your holiday request {systemSettingsCurrentlyInUse?.otherHolidayNotice} month before the holiday</label>
                        <label>When requesting summer holiday, please submit your holiday request {systemSettingsCurrentlyInUse?.mainHolidayNotice} month before the holiday</label>
                        <label>Summer holidays should be requested in the period {systemSettingsCurrentlyInUse?.mainHolidayPeriodStartDate} - {systemSettingsCurrentlyInUse?.mainHolidayPeriodEndDate}</label>
                        
                    </div>
                </div>
                    
                    <div className="FormField"></div>
                
                
                <div className="DateRow">
                    <div className="FormField">
                <label className="RequestHolidayAlignTextToLeft">Holiday start date</label>
                <input type="date" className="InputFieldRequestHoliday" value={startDate} min={minDate} onChange={(e) => setStartDate(e.target.value)} required/>
                    </div>

                    <div className="FormField">
                <label className="RequestHolidayAlignTextToLeft">Holiday end date</label>
                <input type="date" className="InputFieldRequestHoliday" value={endDate} min={minDate} onChange={(e) => setEndDate(e.target.value)} required/>
                    </div>
                </div>
                
                    <div className="DateRow">
                        <div className="FormField">
                            <label className="RequestHolidayAlignTextToLeft">Holiday account balance</label>
                            <select className="InputFieldRequestHoliday" value={holidayAccount} onChange={(e) => setHolidayAccount(e.target.value)} required>
                    <option value="Weeks 1-5">Weeks 1-5</option>
                    <option value="Week 6">Week 6</option>
                </select>
                    </div>
                        
                        <div className="FormField"></div>
                    </div>
                
                <button className="btnSubmit" onClick={() => {
                    
                    
                    api.createHolidayRequest.holidayRequestQueriesCreateHolidayRequest({
                       StartDate: startDate,
                        EndDate: endDate,
                        HolidayAccount: holidayAccount,
                    }).then(() => {
                        setStartDate("");
                        setEndDate("")
                        setHolidayAccount("");
                    }).catch(() => {
                        alert("You don't have enough holidays for this requested period")
                        setStartDate("");
                        setEndDate("");
                        setHolidayAccount("");
                    })
                }
                }>Submit</button>
                
                
            </div>
                
                <div className="HolidayBalanceDiv">
                    <h1>Your current holiday balance</h1>
                    <h2>Weeks 1-5 balance: </h2>
                    <p>You currently have {currentWeek1To5HolidayBalance?.availableDays} days of holiday to use</p>
                    <p>Earning period spans from {systemSettingsCurrentlyInUse?.week1To5EarningPeriodStartDate} - {systemSettingsCurrentlyInUse?.week1To5EarningPeriodEndDate}</p>
                    <p>Usuage period spans from {systemSettingsCurrentlyInUse?.week1To5UsuagePeriodStartDate} - {systemSettingsCurrentlyInUse?.week1To5UsuagePeriodEndDate}</p>
                    <p>You earn {systemSettingsCurrentlyInUse?.week1To5MonthlyEarnings} days of holiday per month in the earning period</p>
                        
                    <h2>Weeks 6 balance</h2>
                    <p>You currently have {currentWeek6HolidayBalance?.availableHours} hours of holiday to use</p>
                    <p>Earning period spans from {systemSettingsCurrentlyInUse?.week6MonthlyEarningPeriodStartDate} - {systemSettingsCurrentlyInUse?.week6MonthlyEarningPeriodEndDate}</p>
                    <p>Usuage period spans from {systemSettingsCurrentlyInUse?.week6UsuagePeriodStartDate} - {systemSettingsCurrentlyInUse?.week6UsuagePeriodEndDate}</p>
                    <p>You earn {systemSettingsCurrentlyInUse?.week6MonthlyEarnings} hours of holiday per month in the earning period</p>
                </div>

                </div>
                
            </div>
    
        </>
    )
}