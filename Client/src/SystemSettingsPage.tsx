import {useEffect, useState} from "react";
import {api, type SystemSettingChange, type SystemSettings} from "@/api/Api.ts";
import { useAuth } from "@/AuthProvider.tsx"



export function SystemSettingsPage(){
    const [systemSettingsCurrentlyInUse, setSystemSettingsCurrentlyInUse] = useState<SystemSettings>();
    const [AllSystemSettings, setAllSystemSettings] = useState<SystemSettings[]>([]);
    
    const [SystemSettingChanges, setSystemSettingChanges] = useState<SystemSettingChange[]>([]);
    
    const [Week1To5MonthlyEarnings, SetWeek1To5MonthlyEarnings] = useState<number>();
    const [Week1To5EarningPeriodStartDate, setWeek1To5EarningPeriodStartDate] = useState<string>("");
    const [Week1To5EarningPeriodEndDate, setWeek1To5EarningPeriodEndDate] = useState<string>("");
    
    const [Week1To5UsuagePeriodStartDate, setWeek1To5UsuagePeriodStartDate] = useState<string>("");
    const [Week1To5UsuagePeriodEndDate, setWeek1To5UsuagePeriodEndDate] = useState<string>("");
    
    const [MainHolidayLength, setMainHolidayLength] = useState<number>();
    const [MainHolidayPeriodStartDate, setMainHolidayPeriodStartDate] = useState<string>("");
    const [MainHolidayPeriodEndDate, setMainHolidayPeriodEndDate] = useState<string>("");
    
    const [MainHolidayNotice, setMainHolidayNotice] = useState<number>();
    const [OtherHolidayNotice, setOtherHolidayNotice] = useState<number>();
    
    const [Week6MonthlyEarnings, SetWeek6MonthlyEarnings] = useState<number>();
    const [Week6EarningPeriodStartDate, setWeek6EarningPeriodStartDate] = useState<string>("");
    const [Week6EarningPeriodEndDate, setWeek6EarningPeriodEndDate] = useState<string>("");
    
    const [Week6UsuagePeriodStartDate, setWeek6UsuagePeriodStartDate] = useState<string>("");
    const [Week6UsuagePeriodEndDate, setWeek6UsuagePeriodEndDate] = useState<string>("");
    
    const [EffectiveFromDate, setEffectiveFromDate] = useState<string>("");
    
    const [SelectedParameter, setSelectedParameter] = useState<string>("");

    useEffect(() => {
        api.getSystemSettingsCurrentlyInUse.systemSettingQueriesGetSystemSettingsCurrentlyInUse()
            .then((r: SystemSettings) => {
                setSystemSettingsCurrentlyInUse(r);
            })
        
        api.getAllSystemSettings.systemSettingQueriesGetAllSystemSettings()
            .then((r: SystemSettings[])=>{
                setAllSystemSettings(r)
            })

        api.getSystemSettingChanges.systemSettingChangeQueriesGetSystemSettingChanges()
            .then((r: SystemSettingChange[])=>{
                setSystemSettingChanges(r)
            })
    }, []);
    
    
    
    function ResetInputFields(){
        SetWeek1To5MonthlyEarnings(undefined);
        setWeek1To5EarningPeriodStartDate("");
        setWeek1To5EarningPeriodEndDate("");
        
        setWeek1To5UsuagePeriodStartDate("");
        setWeek1To5UsuagePeriodEndDate("");
        
        setMainHolidayLength(undefined);
        setMainHolidayPeriodStartDate("");
        setMainHolidayPeriodEndDate("");
        
        setMainHolidayNotice(undefined);
        setOtherHolidayNotice(undefined);
        
        SetWeek6MonthlyEarnings(undefined);
        setWeek6EarningPeriodStartDate("");
        setWeek6EarningPeriodEndDate("");
        
        setWeek6UsuagePeriodStartDate("");
        setWeek6UsuagePeriodEndDate("");
        
        setEffectiveFromDate("");
    }
    
    
    function UpdateSystemSettings(){
        api.getSystemSettingsCurrentlyInUse.systemSettingQueriesGetSystemSettingsCurrentlyInUse()
            .then((r: SystemSettings) => {
                setSystemSettingsCurrentlyInUse(r);
            });


        api.getSystemSettingChanges.systemSettingChangeQueriesGetSystemSettingChanges()
            .then((r: SystemSettingChange[])=>{
                setSystemSettingChanges(r)
            })
    }
    
    
    
    return (
        <>
            <div className="PageContent">
                <h1>Admin page - Welcome back {useAuth().username}</h1>
                <h2>Current system settings in use</h2>

                <div className="PageContentSystemSettings">
                <div className="SystemSettingsDiv">
                    <h2>Week 1 to 5 settings</h2>
                    <p> Week 1 to 5 holidays earned per month in days: {systemSettingsCurrentlyInUse?.week1To5MonthlyEarnings} days</p>
                    <p>Week 1 to 5 earning period: {systemSettingsCurrentlyInUse?.week1To5EarningPeriodStartDate} - {systemSettingsCurrentlyInUse?.week1To5EarningPeriodEndDate}</p>
                    <p>Week 1 to 5 usuage period: {systemSettingsCurrentlyInUse?.week1To5UsuagePeriodStartDate} - {systemSettingsCurrentlyInUse?.week1To5UsuagePeriodEndDate}</p>
                </div>

                    <div className="SystemSettingsDiv">
                        <h2>Holiday rules</h2>
                    <p>Summer holiday length: {systemSettingsCurrentlyInUse?.mainHolidayLength} consecutive days</p>
                    <p>Summer holiday period: {systemSettingsCurrentlyInUse?.mainHolidayPeriodStartDate} - {systemSettingsCurrentlyInUse?.mainHolidayPeriodEndDate}</p>
                    <p>Summer holiday notice in days that must be given prior to the summer holiday being taken: {systemSettingsCurrentlyInUse?.mainHolidayNotice} months</p>
                    <p>Other holiday notice in days that must be given prior to the holiday being taken: {systemSettingsCurrentlyInUse?.otherHolidayNotice} month</p>
                    </div>

                    <div className="SystemSettingsDiv">
                        <h2>Week 6 settings</h2>
                    <p>Week 6 amount of holidays earned per month: {systemSettingsCurrentlyInUse?.week6MonthlyEarnings} hours</p>
                    <p>Week 6 earning period: {systemSettingsCurrentlyInUse?.week6MonthlyEarningPeriodStartDate} - {systemSettingsCurrentlyInUse?.week6MonthlyEarningPeriodEndDate}</p>
                     <p>Week 6 usuage period: {systemSettingsCurrentlyInUse?.week6UsuagePeriodStartDate} - {systemSettingsCurrentlyInUse?.week6UsuagePeriodEndDate}</p>
                    </div>
                    

                    
                </div>
                
                
                
                <div className="EditSystemSettingsDiv">
                <h2>Edit system settings</h2>
                
                <select className="DropDownMenuSystemSettingsPage" value={SelectedParameter} onChange={(e) => setSelectedParameter(e.target.value)}>
                    <option value="">Select a system setting to change</option>
                    <option value="Week 1 to 5 holidays earned per month">Week 1 to 5 holidays earned per month</option>
                    <option value="Week 1 to 5 earning period">Week 1 to 5 earning period</option>
                    <option value="Week 1 to 5 usuage period">Week 1 to 5 usuage period:</option>
                    <option value="Summer holiday length">Summer holiday length</option>
                    <option value="Summer holiday period">Summer holiday period</option>
                    <option value="Summer holiday notice to be given before">Summer holiday notice to be given before</option>
                    <option value="Other holiday notice to be given before">Other holiday notice to be given before</option>
                    <option value="Week 6 amount of holidays earned per month">Week 6 amount of holidays earned per month</option>
                    <option value="Week 6 earning period">Week 6 earning period</option>
                    <option value="Week 6 usuage period">Week 6 usuage period</option>
                </select>


                    {SelectedParameter == "Week 1 to 5 holidays earned per month" && (
                        <div>
                            <div className="DateFieldSystemSettingsPage">
                            <p> Week 1 to 5 holidays earned per month in days: </p>
                            <input className="SystemSettingsInputField" value={Week1To5MonthlyEarnings ?? ""} onChange={(e) => SetWeek1To5MonthlyEarnings(Number(e.target.value))}/>
                            </div>

                            <div className="DateFieldSystemSettingsPage">
                            <p>Changes apply from date:</p>
                            <input className="ApplyFromDateInputField" type="date" value={EffectiveFromDate} onChange={(e) => setEffectiveFromDate(e.target.value)} />
                            </div>
                                
                                <button className="ApproveButtonSystemSettings" onClick={() => {
                                if (Week1To5MonthlyEarnings == undefined || EffectiveFromDate == "") {
                                    alert("Please enter all the inputfields")
                                    return;
                                }
                                api.postSystemSettingChange.systemSettingChangeQueriesPostSystemSettingChange({
                                    ChangedColumn: "Week 1 to 5 holidays earned per month",
                                    NewValue: Week1To5MonthlyEarnings.toString(),
                                    EffectiveFrom: EffectiveFromDate
                                })
                                    api.postSystemSettingWithAChangedParameter.systemSettingQueriesPostSystemSettingWithAChangedParameter({
                                        parameterName: "Week1To5MonthlyEarnings",
                                        parameterValue: Week1To5MonthlyEarnings.toString(),
                                        effectiveFrom: EffectiveFromDate
                                    })
                                    .then(() => {
                                    ResetInputFields()
                                    UpdateSystemSettings()
                                })
                                    
                            }
                            }
                                    
                                
                            >Confirm changes</button>                         
                        
                            </div>
                    )}


                    {SelectedParameter == "Week 1 to 5 earning period" && (
                        <div>
                            <p> Week 1 to 5 earning period </p>

                            <div className="DateFieldSystemSettingsPage">
                            <p>Start date</p>
                            <input className="SystemSettingsInputField" value={Week1To5EarningPeriodStartDate ?? ""} type="date" onChange={(e) => setWeek1To5EarningPeriodStartDate(e.target.value)}/>
                            </div>   
                                
                            
                            <div className="DateFieldSystemSettingsPage">
                            <p>End date</p>
                            <input className="SystemSettingsInputField" value={Week1To5EarningPeriodEndDate} type="date" onChange={(e) => setWeek1To5EarningPeriodEndDate(e.target.value)}/>
                            </div>

                            <div className="DateFieldSystemSettingsPage">
                            <p>Changes apply from date:</p>
                            <input className="ApplyFromDateInputField" type="date" value={EffectiveFromDate} onChange={(e) => setEffectiveFromDate(e.target.value)} />
                            </div>
                           
                            <button className="ApproveButtonSystemSettings" onClick={() => {
                                if (Week1To5EarningPeriodStartDate == "" || Week1To5EarningPeriodEndDate == "" || EffectiveFromDate == "") {
                                    alert("Please enter all the inputfields")
                                    return;
                                }
                                if (Week1To5EarningPeriodStartDate > Week1To5EarningPeriodEndDate) {
                                    alert("The end date must start after the start date")
                                    return;
                                }
                                api.postSystemSettingChange.systemSettingChangeQueriesPostSystemSettingChange({
                                    ChangedColumn: "Week 1 to 5 earning period",
                                    NewValue: `${Week1To5EarningPeriodStartDate} - ${Week1To5EarningPeriodEndDate}`,
                                    EffectiveFrom: EffectiveFromDate
                                })
                                    api.postSystemSettingWithAChangedParameter.systemSettingQueriesPostSystemSettingWithAChangedParameter({
                                        parameterName: "Week1To5EarningPeriod",
                                        parameterValue: `${Week1To5EarningPeriodStartDate} - ${Week1To5EarningPeriodEndDate}`,
                                        effectiveFrom: EffectiveFromDate
                                    })
                                    
                                    .then(() => {
                                    ResetInputFields()
                                    UpdateSystemSettings()
                                })
                            }
                            }


                            >Confirm changes</button>

                        </div>
                    )}






                    {SelectedParameter == "Week 1 to 5 usuage period" && (
                        <div>
                            <p> Week 1 to 5 usuage period </p>

                            <div className="DateFieldSystemSettingsPage">
                            <p>Start date</p>
                            <input className="SystemSettingsInputField" value={Week1To5UsuagePeriodStartDate} type="date" onChange={(e) => setWeek1To5UsuagePeriodStartDate(e.target.value)}/>
                            </div>

                            <div className="DateFieldSystemSettingsPage">
                            <p>End date</p>
                            <input className="SystemSettingsInputField" value={Week1To5UsuagePeriodEndDate} type="date" onChange={(e) => setWeek1To5UsuagePeriodEndDate(e.target.value)}/>
                            </div>

                            <div className="DateFieldSystemSettingsPage">
                            <p>Changes apply from date:</p>
                            <input className="ApplyFromDateInputField" type="date" value={EffectiveFromDate} onChange={(e) => setEffectiveFromDate(e.target.value)} />
                            </div>
                                
                                <button className="ApproveButtonSystemSettings" onClick={() => {
                                if (Week1To5UsuagePeriodStartDate == "" || Week1To5UsuagePeriodEndDate == "" || EffectiveFromDate == "") {
                                    alert("Please enter all the inputfields")
                                    return;
                                }
                                if (Week1To5UsuagePeriodStartDate > Week1To5UsuagePeriodEndDate) {
                                    alert("The end date must start after the start date")
                                    return;
                                }
                                api.postSystemSettingChange.systemSettingChangeQueriesPostSystemSettingChange({
                                    ChangedColumn: "Week 1 to 5 usuage period",
                                    NewValue: `${Week1To5UsuagePeriodStartDate} - ${Week1To5UsuagePeriodEndDate}`,
                                    EffectiveFrom: EffectiveFromDate
                                })
                                    api.postSystemSettingWithAChangedParameter.systemSettingQueriesPostSystemSettingWithAChangedParameter({
                                        parameterName: "Week1To5UsuagePeriod",
                                        parameterValue: `${Week1To5UsuagePeriodStartDate} - ${Week1To5UsuagePeriodEndDate}`,
                                        effectiveFrom: EffectiveFromDate
                                    })
                                    .then(() => {
                                    ResetInputFields()
                                    UpdateSystemSettings()
                                })
                            }
                            }


                            >Confirm changes</button>

                        </div>
                    )}




                    {SelectedParameter == "Summer holiday length" && (
                        <div>
                            <div className="DateFieldSystemSettingsPage">
                            <p> Summer holiday length in days</p>
                            <input className="SystemSettingsInputField" value={MainHolidayLength ?? ""} type="number" onChange={(e) => setMainHolidayLength(Number(e.target.value))}/>
                            </div>

                            <div className="DateFieldSystemSettingsPage">
                            <p>Changes apply from date:</p>
                            <input className="ApplyFromDateInputField" type="date" value={EffectiveFromDate} onChange={(e) => setEffectiveFromDate(e.target.value)} />
                            </div>
                           
                            <button className="ApproveButtonSystemSettings" onClick={() => {
                                if (MainHolidayLength == undefined || EffectiveFromDate == "") {
                                    alert("Please enter all the inputfields")
                                    return;
                                }
                                api.postSystemSettingChange.systemSettingChangeQueriesPostSystemSettingChange({
                                    ChangedColumn: "Summer holiday length",
                                    NewValue: MainHolidayLength.toString(),
                                    EffectiveFrom: EffectiveFromDate
                                })
                                    api.postSystemSettingWithAChangedParameter.systemSettingQueriesPostSystemSettingWithAChangedParameter({
                                        parameterName: "MainHolidayLength",
                                        parameterValue: MainHolidayLength.toString(),
                                        effectiveFrom: EffectiveFromDate
                                        
                                    })
                                    .then(() => {
                                    ResetInputFields()
                                    UpdateSystemSettings()
                                })
                            }
                            }


                            >Confirm changes</button>

                        </div>
                    )}





                    {SelectedParameter == "Summer holiday period" && (
                        <div>
                            <p> Summer holiday period </p>

                            <div className="DateFieldSystemSettingsPage">
                            <p>Start date</p>
                            <input className="SystemSettingsInputField" value={MainHolidayPeriodStartDate} type="date" onChange={(e) => setMainHolidayPeriodStartDate(e.target.value)}/>
                            </div>

                            <div className="DateFieldSystemSettingsPage">
                            <p>End date</p>
                            <input className="SystemSettingsInputField" value={MainHolidayPeriodEndDate} type="date" onChange={(e) => setMainHolidayPeriodEndDate(e.target.value)}/>
                            </div>

                            <div className="DateFieldSystemSettingsPage">
                            <p>Changes apply from date:</p>
                            <input className="ApplyFromDateInputField" type="date" value={EffectiveFromDate} onChange={(e) => setEffectiveFromDate(e.target.value)} />
                            </div>
                                
                                <button className="ApproveButtonSystemSettings" onClick={() => {
                                if (MainHolidayPeriodStartDate == "" || MainHolidayPeriodEndDate == "" || EffectiveFromDate == "") {
                                    alert("Please enter all the inputfields")
                                    return;
                                }
                                if (MainHolidayPeriodStartDate > MainHolidayPeriodEndDate) {
                                    alert("The end date must start after the start date")
                                    return;
                                }
                                api.postSystemSettingChange.systemSettingChangeQueriesPostSystemSettingChange({
                                    ChangedColumn: "Summer holiday period",
                                    NewValue: `${MainHolidayPeriodStartDate} - ${MainHolidayPeriodEndDate}`,
                                    EffectiveFrom: EffectiveFromDate
                                })
                                    api.postSystemSettingWithAChangedParameter.systemSettingQueriesPostSystemSettingWithAChangedParameter({
                                        parameterName: "MainHolidayPeriod",
                                        parameterValue: `${MainHolidayPeriodStartDate} - ${MainHolidayPeriodEndDate}`,
                                        effectiveFrom: EffectiveFromDate
                                        
                                    })
                                    .then(() => {
                                    ResetInputFields()
                                    UpdateSystemSettings()
                                })
                            }
                            }


                            >Confirm changes</button>

                        </div>
                    )}


                    
                    
                    {SelectedParameter == "Summer holiday notice to be given before" && (
                        <div>
                            <div className="DateFieldSystemSettingsPage">
                            <p> Summer holiday notice in days that must be given prior to the summer holiday being taken: </p>
                            <input className="SystemSettingsInputField" value={MainHolidayNotice ?? ""} type="number" onChange={(e) => setMainHolidayNotice(Number(e.target.value))}/>
                            </div>

                            <div className="DateFieldSystemSettingsPage">
                            <p>Changes apply from date:</p>
                            <input className="ApplyFromDateInputField" type="date" value={EffectiveFromDate} onChange={(e) => setEffectiveFromDate(e.target.value)} />
                            </div>
                           
                            <button className="ApproveButtonSystemSettings" onClick={() => {
                                if (MainHolidayNotice == undefined || EffectiveFromDate == "") {
                                    alert("Please enter all the inputfields")
                                    return;
                                }
                                api.postSystemSettingChange.systemSettingChangeQueriesPostSystemSettingChange({
                                    ChangedColumn: "Summer holiday notice to be given before",
                                    NewValue: MainHolidayNotice.toString(),
                                    EffectiveFrom: EffectiveFromDate
                                })
                                   api.postSystemSettingWithAChangedParameter.systemSettingQueriesPostSystemSettingWithAChangedParameter({
                                       parameterName: "MainHolidayNotice",
                                       parameterValue: MainHolidayNotice.toString(),
                                       effectiveFrom: EffectiveFromDate
                                   }) 
                                    .then(() => {
                                    ResetInputFields()
                                    UpdateSystemSettings()
                                })
                            }
                            }


                            >Confirm changes</button>

                        </div>
                    )}





                    {SelectedParameter == "Other holiday notice to be given before" && (
                        <div>
                            <div className="DateFieldSystemSettingsPage">
                            <p>Other holiday notice in days that must be given prior to the holiday being taken </p>
                            <input className="SystemSettingsInputField" value={OtherHolidayNotice ?? ""} type="number" onChange={(e) => setOtherHolidayNotice(Number(e.target.value))}/>
                            </div>

                            <div className="DateFieldSystemSettingsPage">
                            <p>Changes apply from date:</p>
                            <input className="ApplyFromDateInputField" type="date" value={EffectiveFromDate} onChange={(e) => setEffectiveFromDate(e.target.value)} />
                            </div>
                           
                            <button className="ApproveButtonSystemSettings" onClick={() => {
                                if (OtherHolidayNotice == undefined || EffectiveFromDate == "") {
                                    alert("Please enter all the inputfields")
                                    return;
                                }
                                api.postSystemSettingChange.systemSettingChangeQueriesPostSystemSettingChange({
                                    ChangedColumn: "Other holiday notice to be given before",
                                    NewValue: OtherHolidayNotice.toString(),
                                    EffectiveFrom: EffectiveFromDate
                                })
                                    api.postSystemSettingWithAChangedParameter.systemSettingQueriesPostSystemSettingWithAChangedParameter({
                                        parameterName: "OtherHolidayNotice",
                                        parameterValue: OtherHolidayNotice.toString(),
                                        effectiveFrom: EffectiveFromDate
                                    })
                                    .then(() => {
                                    ResetInputFields()
                                    UpdateSystemSettings()
                                })
                            }
                            }


                            >Confirm changes</button>

                        </div>
                    )}




                    {SelectedParameter == "Week 6 amount of holidays earned per month" && (
                        <div>
                            <div className="DateFieldSystemSettingsPage">
                            <p> Week 6 amount of holidays earned per month in days: </p>
                            <input className="SystemSettingsInputField" value={Week6MonthlyEarnings ?? ""} type="number" onChange={(e) => SetWeek6MonthlyEarnings(Number(e.target.value))}/>
                            </div>

                            <div className="DateFieldSystemSettingsPage">
                            <p>Changes apply from date:</p>
                            <input className="ApplyFromDateInputField" type="date" value={EffectiveFromDate} onChange={(e) => setEffectiveFromDate(e.target.value)} />
                            </div>
                                
                                <button className="ApproveButtonSystemSettings" onClick={() => {
                                if (Week6MonthlyEarnings == undefined || EffectiveFromDate == "") {
                                    alert("Please enter all the inputfields")
                                    return;
                                }
                                api.postSystemSettingChange.systemSettingChangeQueriesPostSystemSettingChange({
                                    ChangedColumn: "Week 6 amount of holidays earned per month",
                                    NewValue: Week6MonthlyEarnings.toString(),
                                    EffectiveFrom: EffectiveFromDate
                                })
                                    api.postSystemSettingWithAChangedParameter.systemSettingQueriesPostSystemSettingWithAChangedParameter({
                                        parameterName: "Week6MonthlyEarnings",
                                        parameterValue: Week6MonthlyEarnings.toString(),
                                        effectiveFrom: EffectiveFromDate
                                    })
                                    .then(() => {
                                    ResetInputFields()
                                    UpdateSystemSettings()
                                })
                            }
                            }


                            >Confirm changes</button>

                        </div>
                    )}



                    {SelectedParameter == "Week 6 earning period" && (
                        <div>
                            <p> Week 6 earning period </p>

                            <div className="DateFieldSystemSettingsPage">
                            <p>Start date</p>
                            <input className="SystemSettingsInputField" value={Week6EarningPeriodStartDate ?? ""} type="date" onChange={(e) => setWeek6EarningPeriodStartDate(e.target.value)}/>
                            </div>

                            <div className="DateFieldSystemSettingsPage">
                            <p>End date</p>
                            <input className="SystemSettingsInputField" value={Week6EarningPeriodEndDate ?? ""} type="date" onChange={(e) => setWeek6EarningPeriodEndDate(e.target.value)}/>
                            </div>

                            <div className="DateFieldSystemSettingsPage">
                            <p>Changes apply from date:</p>
                            <input className="ApplyFromDateInputField" type="date" value={EffectiveFromDate} onChange={(e) => setEffectiveFromDate(e.target.value)} />
                            </div>
                                
                                <button className="ApproveButtonSystemSettings" onClick={() => {
                                if (Week6EarningPeriodStartDate == "" || Week6EarningPeriodEndDate == "" || EffectiveFromDate == "") {
                                    alert("Please enter all the inputfields")
                                    return;
                                }
                                if (Week6EarningPeriodStartDate > Week6EarningPeriodEndDate) {
                                    alert("The end date must start after the start date")
                                    return;
                                }
                                api.postSystemSettingChange.systemSettingChangeQueriesPostSystemSettingChange({
                                    ChangedColumn: "Week 6 earning period",
                                    NewValue: `${Week6EarningPeriodStartDate} - ${Week6EarningPeriodEndDate}`,
                                    EffectiveFrom: EffectiveFromDate
                                })
                                    api.postSystemSettingWithAChangedParameter.systemSettingQueriesPostSystemSettingWithAChangedParameter({
                                        parameterName: "Week6MonthlyEarningPeriod",
                                        parameterValue: `${Week6EarningPeriodStartDate} - ${Week6EarningPeriodEndDate}`,
                                        effectiveFrom: EffectiveFromDate
                                    })
                                    .then(() => {
                                    ResetInputFields()
                                    UpdateSystemSettings()
                                })
                            }
                            }


                            >Confirm changes</button>

                        </div>
                    )}


                    {SelectedParameter == "Week 6 usuage period" && (
                        <div>
                            <p> Week 6 usuage period </p>

                            <div className="DateFieldSystemSettingsPage">
                            <p>Start date</p>
                            <input className="SystemSettingsInputField" value={Week6UsuagePeriodStartDate ?? ""} type="date" onChange={(e) => setWeek6UsuagePeriodStartDate(e.target.value)}/>
                            </div>

                            <div className="DateFieldSystemSettingsPage">
                            <p>End date</p>
                            <input className="SystemSettingsInputField" value={Week6UsuagePeriodEndDate ?? ""} type="date" onChange={(e) => setWeek6UsuagePeriodEndDate(e.target.value)}/>
                            </div>


                            <div className="DateFieldSystemSettingsPage">
                            <p>Changes apply from date:</p>
                            <input className="ApplyFromDateInputField" type="date" value={EffectiveFromDate} onChange={(e) => setEffectiveFromDate(e.target.value)} />
                            </div>
                                
                                <button className="ApproveButtonSystemSettings" onClick={() => {
                                if (Week6UsuagePeriodStartDate == "" || Week6UsuagePeriodEndDate == "" || EffectiveFromDate == "") {
                                    alert("Please enter all the inputfields")
                                    return;
                                }
                                if (Week6UsuagePeriodStartDate > Week6UsuagePeriodEndDate) {
                                    alert("The end date must start after the start date")
                                    return;
                                }
                                api.postSystemSettingChange.systemSettingChangeQueriesPostSystemSettingChange({
                                    ChangedColumn: "Week 6 usuage period",
                                    NewValue: `${Week6UsuagePeriodStartDate} - ${Week6UsuagePeriodEndDate}`,
                                    EffectiveFrom: EffectiveFromDate
                                })
                                    api.postSystemSettingWithAChangedParameter.systemSettingQueriesPostSystemSettingWithAChangedParameter({
                                        parameterName: "Week6UsuagePeriod",
                                        parameterValue: `${Week6UsuagePeriodStartDate} - ${Week6UsuagePeriodEndDate}`,
                                        effectiveFrom: EffectiveFromDate
                                    })
                                    .then(() => {
                                    ResetInputFields()
                                    UpdateSystemSettings()
                                })
                            }
                            }


                            >Confirm changes</button>

                        </div>
                    )}







                </div> 
                
                
                
                
                
                
                
                <h2>System settings logs</h2>
                <div className="IncomingSystemSettingsDiv">



                    <div className="SystemSettingsTableDesign">
                        <h2 className="TableHeader">View system setting changes</h2>

                        <table className="Table">
                            <thead>
                            <th className="SystemSettingsTableDesignTh">
                                Changed column
                            </th>
                            <th className="SystemSettingsTableDesignTh">
                                New value
                            </th>
                            <th className="SystemSettingsTableDesignTh">
                                Effective from
                            </th>
                            
                            

                            </thead>

                            {SystemSettingChanges.map((s) => (

                                <tbody>
                                <tr>
                                    <td className="SystemSettingsTableDesignTh">{s.changedColumn}</td>
                                    <td className="SystemSettingsTableDesignTh">{s.newValue}</td>
                                    <td className="SystemSettingsTableDesignTh">{s.effectiveFrom}</td>
                                    
                                </tr>

                                </tbody>
                            ))}
                        </table>

                    </div>
                    
                    
                    
                    
                </div>
                
            </div>
        </>
    )
}