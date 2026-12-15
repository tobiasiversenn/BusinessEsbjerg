import {useEffect, useState} from "react";
import {
    api,
    type HolidayWeek1To5Balance,
    type HolidayWeek6Balance,
    type PublicHolidays,
    type SystemSettings
} from "@/api/Api.ts";
import { useAuth } from "@/AuthProvider.tsx"


export function RequestHolidayTransfer(){
    const [systemSettingsCurrentlyInUse, setSystemSettingsCurrentlyInUse] = useState<SystemSettings>();
  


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
    
    
    
    return (
        <>
            <div className="PageContent">
                <h1>Employee page - Welcome back {useAuth().username}</h1>
                
                <div className="PageContentRequestHoliday">
                
                        <div className="RequestHolidayTransferDiv">
            <h1>Request holiday transfer</h1>
                        <p>A maximum of one week (5 days) of holiday can be transferred to the next period</p>
                            <p>Holiday transfers should be requested at the end of the holiday usage period in order to move unused holiday to the next holiday period</p>
                            <p>Click on the button below in order to request holiday transfer to the next period. An accountant will review this request</p>
                            <button className="RequestHolidayTransferButton" onClick={() => {

                                api.postHolidayTransfer.holidayTransferRequestsPostHolidayTransfer()
                            }}
                                >Request holiday transfer</button>
                            <h2 className="HolidayTransferWarningNotImplemented">Disclaimer: Currently this function with holiday transfers is not implemented so you cannot use it</h2>
                        </div>

                    <div className="HolidayBalanceAndPublicHolidaysContainer">


                    <div className="HolidayBalanceDiv">
                    <h1>Your current holiday balance</h1>

                    <div className="HolidayBalanceContainerWithoutHeader">

                        <div className="DivContainerWeek1to5">
                            <h2>Weeks 1-5 balance: </h2>

                            <div className="HolidayBalanceDivContainer">
                                <p>Holidays available</p>
                                <p>{Number(currentWeek1To5HolidayBalance?.availableDays?.toFixed(2))
                                } days of holiday to use</p>
                            </div>

                            <div className="HolidayBalanceDivContainer"><p>Earning period:</p>
                                <p>{systemSettingsCurrentlyInUse?.week1To5EarningPeriodStartDate} - {systemSettingsCurrentlyInUse?.week1To5EarningPeriodEndDate}</p>
                            </div>

                            <div className="HolidayBalanceDivContainer">
                                <p>Usage period:</p>
                                <p>{systemSettingsCurrentlyInUse?.week1To5UsagePeriodStartDate} - {systemSettingsCurrentlyInUse?.week1To5UsagePeriodEndDate}</p>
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
                                <p>{Number(currentWeek6HolidayBalance?.availableHours?.toFixed(2))} hours of holiday to use</p>
                            </div>

                            <div className="HolidayBalanceDivContainer">
                                <p>Earning period: </p>
                                <p>{systemSettingsCurrentlyInUse?.week6MonthlyEarningPeriodStartDate} - {systemSettingsCurrentlyInUse?.week6MonthlyEarningPeriodEndDate}</p>
                            </div>

                            <div className="HolidayBalanceDivContainer">
                                <p>Usage period: </p>
                                <p>{systemSettingsCurrentlyInUse?.week6UsagePeriodStartDate} - {systemSettingsCurrentlyInUse?.week6UsagePeriodEndDate}</p>
                            </div>

                            <div className="HolidayBalanceDivContainer">
                                <p>Monthly accrual:</p>
                                <p>{systemSettingsCurrentlyInUse?.week6MonthlyEarnings} hours of holiday per month</p>
                            </div>




                        </div>
                    </div>
                    </div>
                </div>

                </div>
            </div>
        </>
    )
}