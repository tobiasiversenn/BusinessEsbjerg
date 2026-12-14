import {useEffect, useState} from "react";
import {api} from "@/api/Api.ts"
import type {Admin, Employee, Accountant, SystemSettings} from "@/api/Api.ts";
import "./index.css";
import { useAuth } from "@/AuthProvider.tsx"

export function AccountantPage(){
    const [CurrentSystemSettings, setCurrentSystemSettings] = useState<SystemSettings>()


    useEffect(() => {
        api.getSystemSettingsCurrentlyInUse.systemSettingQueriesGetSystemSettingsCurrentlyInUse()
            .then((r: SystemSettings) => {
                setCurrentSystemSettings(r);
            })

    }, []);


    return (
        <>
            <div className="PageContent">
                <h1>Accountant page - Welcome back {useAuth().username}</h1>
                <div className="AssignHolidayToEveryoneDiv">

                    <h1>Assign holiday to everyone</h1>
                    <p>Click on this button to assign the monthly holiday to everyone in the system. It will add holidays for all employees in the system for weeks 1-5 and week 6</p>
                    <p>This should only be used once per month!</p>
                    <p>{CurrentSystemSettings?.week1To5MonthlyEarnings} days of holidays will be added to every employee for weeks 1-5</p>
                    <p>{CurrentSystemSettings?.week6MonthlyEarnings} hours of holiday will be added to every employee for week 6</p>
                <button className="btnAssignHolidayToEveryone" onClick={ () => {
                    api.assignHolidayToEveryone.holidayRequestQueriesAssignHolidayToEveryone()
                        .then(() => {
                            alert("Holiday has been added for every employee")
                        }).catch((error) => {
                        console.log(error);
                        alert("Something went wrong while assigning holidays");
                    });
                }
                }>Assign holiday to everyone</button>
            </div>
            </div>
        </>
    )
}