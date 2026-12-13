import {useEffect, useState} from "react";
import {
    api,
    type HolidayWeek1To5Balance,
    type HolidayWeek6Balance,
    type PublicHolidays,
    type SystemSettings
} from "@/api/Api.ts";
import { useAuth } from "@/AuthProvider.tsx"


export function RequestHoliday() {
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [holidayAccount, setHolidayAccount] = useState("Weeks 1-5");
    const [systemSettingsCurrentlyInUse, setSystemSettingsCurrentlyInUse] = useState<SystemSettings>();
    const [holidayType, setHolidayType] = useState("Normal holiday");
    const [nextFourPublicHolidays, setNextFourPublicHolidays] = useState<PublicHolidays[]>([]);
    const [allPublicHolidays, setAllPublicHolidays] = useState<PublicHolidays[]>([]);
    
    const [showAllHolidays, setShowAllHolidays] = useState(false);
    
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
        
        api.getNext4UpcomingHolidays.publicHolidayQueriesGetNext4UpcomingHolidays()
            .then((r: PublicHolidays[])=> {
                console.log("Upcoming holidays:", r);
                setNextFourPublicHolidays(r)
            })
        
        api.getAllPublicHolidays.publicHolidayQueriesGetAllPublicHolidays()
            .then((r: PublicHolidays[]) => {
                setAllPublicHolidays(r)
            })
        
        
    }, []);

   
    const noticeMonths = holidayType == "Normal holiday" ? systemSettingsCurrentlyInUse?.otherHolidayNotice : systemSettingsCurrentlyInUse?.mainHolidayNotice

    let minDate: string | undefined;
    if (noticeMonths != null) {
    
    const date = new Date();
    
    date.setMonth(date.getMonth() + noticeMonths)
        minDate = date.toISOString().split("T")[0];
}

    const middle = Math.ceil(allPublicHolidays.length / 2);

    const months = [
        "January", "February", "March", "April",
        "May", "June", "July", "August",
        "September", "October", "November", "December"
    ];


    return (
        <>
            {showAllHolidays && (
                <div className="ModalOverlay">
                    <div className="RegisterPopUp">
                        
                        <h1> All holidays</h1>
                        
                        <div className="PublicHolidaysContainerWithoutHeader">
                            
                            
                            
                        <div className="publicHolidaysLeftContainer">
                            
                            {allPublicHolidays.slice(0, middle).map((h) => (
                                <p>
                                    {h.date?.split("-")[2]} {months[Number(h.date?.split("-")[1]) - 1]}, {h.name}
                                </p>
                            ))}
                        
                        </div>

                        <div className="publicHolidaysRightContainer">
                            {allPublicHolidays.slice(middle).map((h) => (
                                <p>
                                    {h.date?.split("-")[2]} {months[Number(h.date?.split("-")[1]) - 1]}, {h.name}

                                </p>
                            ))}
                               
                        </div>
                            
                        </div>
                        <button className="ExitButton" onClick={() => {
                            setShowAllHolidays(false)
                        }}>Exit</button>

                    </div>
                    
                    
                </div>
            )
            }
            
            
            <div className="PageContent">
            <h1>
                Employee page - Welcome back {useAuth().username}
            </h1>
                
                <div className="PageContentRequestHoliday">
            <div className="RequestHolidayDiv">
                    
                <h1>Request holiday</h1>
                <p>Enter the form in order to request holiday</p>


                <div className="SelectHolidayDiv">
                    <div className="FormField">
                        <label htmlFor="holidayType" className="SelectHolidayType">Select holiday type</label>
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
                <label htmlFor="startDate" className="RequestHolidayAlignTextToLeft">Holiday start date</label>
                <input id="startDate" type="date" className="InputFieldRequestHoliday" value={startDate} min={minDate} onChange={(e) => setStartDate(e.target.value)} required/>
                    </div>

                    <div className="FormField">
                <label htmlFor="endDate" className="RequestHolidayAlignTextToLeft">Holiday end date</label>
                <input id="endDate" type="date" className="InputFieldRequestHoliday" value={endDate} min={minDate} onChange={(e) => setEndDate(e.target.value)} required/>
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
                    if (!startDate || !endDate) {
                        alert("Please select both a start date and an end date");
                        return;
                    }
                    
                    if (endDate < startDate) {
                        alert("End date must come after start date")
                        setStartDate("");
                        setEndDate("");
                        return;
                    }
                    
                    if (startDate < minDate!) {
                        if (noticeMonths == 1) {
                            alert(`You must request holiday at least ${noticeMonths} month before the holiday`)
                            return;
                        }
                        else {
                            alert(`You must request holiday at least ${noticeMonths} months before the holiday`)
                            return;
                        }
                       
                    }
                    
                    if (endDate < minDate!) {
                        if (noticeMonths == 1) {
                            alert(`You must request holiday at least ${noticeMonths} month before the holiday`)
                            return;
                        }
                        else {
                            alert(`You must request holiday at least ${noticeMonths} months before the holiday`)
                            return;
                        }
                    }
                    
                    api.createHolidayRequest.holidayRequestQueriesCreateHolidayRequest({
                       StartDate: startDate,
                        EndDate: endDate,
                        HolidayAccount: holidayAccount,
                    }).then(() => {
                        alert("Holiday request has been created");
                        setStartDate("");
                        setEndDate("")
                    }).catch(async (error) => {
                        console.log("Error from backend:", error);

                        let errorMessage = "Something went wrong";

                        if (error instanceof Response) {
                            errorMessage = await error.text();
                        }
                        else if (error.error) {
                            errorMessage = error.error;
                        }

                        alert(errorMessage);

                        setStartDate("");
                        setEndDate("");
                    })
                }
                }>Submit</button>
                
                
            </div>
                
                    <div className="HolidayBalanceAndPublicHolidaysContainer">
                <div className="HolidayBalanceDiv">
                    <h1>Your current holiday balance</h1>
                    
                    <div className="HolidayBalanceContainerWithoutHeader">
                        
                    <div className="DivContainerWeek1to5">
                    <h2>Weeks 1-5 balance: </h2>
                    
                    <div className="HolidayBalanceDivContainer">
                    <p>Holidays available</p>
                    <p>{currentWeek1To5HolidayBalance?.availableDays} days of holiday to use</p>
                    </div>
                    
                    <div className="HolidayBalanceDivContainer"><p>Earning period:</p>
                    <p>{systemSettingsCurrentlyInUse?.week1To5EarningPeriodStartDate} - {systemSettingsCurrentlyInUse?.week1To5EarningPeriodEndDate}</p>
                    </div>
                    
                    <div className="HolidayBalanceDivContainer">
                        <p>Usuage period:</p>
                        <p>{systemSettingsCurrentlyInUse?.week1To5UsuagePeriodStartDate} - {systemSettingsCurrentlyInUse?.week1To5UsuagePeriodEndDate}</p>
                    </div>
                    
                    
                    <div className="HolidayBalanceDivContainer">
                    <p>Monthly accrual:</p>
                    <p>{systemSettingsCurrentlyInUse?.week1To5MonthlyEarnings} days of holiday per month</p>
                    </div>
                    </div>
                    
                    <div className="DivContainerWeek6">
                    <h2>Weeks 6 balance</h2>
                    <div className="HolidayBalanceDivContainer">
                    <p>Holidays available</p>
                    <p>{currentWeek6HolidayBalance?.availableHours} hours of holiday to use</p>
                    </div>
                    
                    <div className="HolidayBalanceDivContainer">
                        <p>Earning period: </p>
                        <p>{systemSettingsCurrentlyInUse?.week6MonthlyEarningPeriodStartDate} - {systemSettingsCurrentlyInUse?.week6MonthlyEarningPeriodEndDate}</p>
                    </div>
                    
                    <div className="HolidayBalanceDivContainer">
                        <p>Usuage period: </p>
                        <p>{systemSettingsCurrentlyInUse?.week6UsuagePeriodStartDate} - {systemSettingsCurrentlyInUse?.week6UsuagePeriodEndDate}</p>
                    </div>
                   
                    <div className="HolidayBalanceDivContainer">
                    <p>Monthly accrual:</p>
                    <p>{systemSettingsCurrentlyInUse?.week6MonthlyEarnings} hours of holiday per month</p>
                </div>
                    
                        
                        
                        
                    </div>
                </div>
                   
                </div>
                    
                    <div className="PublicHolidaysDiv">
                        <h2>Public holidays</h2>
                        <h3>Upcoming public holidays</h3>
                        
                        <div className="PublicHolidaysContainerWithoutHeader">
                            
                        <div className="publicHolidaysLeftContainer">
                            {nextFourPublicHolidays.slice(0,2).map((h) => (

                                
                                <p>{h.date?.split("-")[2]} {months[Number(h.date?.split("-")[1]) - 1]}, {h.name}</p>
                                
                                ))}
                        </div>
                        
                        <div className="PublicHolidaysRightContainer">
                            {nextFourPublicHolidays.slice(2,4).map((h) => (


                                <p>{h.date?.split("-")[2]} {months[Number(h.date?.split("-")[1]) - 1]}, {h.name}</p>

                            ))}
                    </div>
                        </div>
                        <button className="SeeAllHolidays" onClick={() => {
                        setShowAllHolidays(true)
                        }}>See all holidays</button>

                    </div>


                    </div>
                    
                    
                    
                </div>
                </div>
                
    
        </>
    )
}