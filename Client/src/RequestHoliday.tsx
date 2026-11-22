import {useState} from "react";
import {api} from "@/api/Api.ts";

export function RequestHoliday() {
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [holidayAccount, setHolidayAccount] = useState("Weeks 1-5");
    
    
    
    return (
        <>
            <div className="PageContent">
            <h1>
                Employee Page
            </h1>
                
                <div className="PageContentRequestHoliday">
            <div className="RequestHolidayDiv">
                    
                <h1>Request holiday</h1>
                <h2>Enter the form in order to request holiday</h2>
                
                
                <div className="DateRow">
                    <div className="FormField">
                <label className="RequestHolidayAlignTextToLeft">Holiday start date</label>
                <input type="date" className="InputFieldRequestHoliday" value={startDate} onChange={(e) => setStartDate(e.target.value)} required/>
                    </div>

                    <div className="FormField">
                <label className="RequestHolidayAlignTextToLeft">Holiday end date</label>
                <input type="date" className="InputFieldRequestHoliday" value={endDate} onChange={(e) => setEndDate(e.target.value)} required/>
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
                    })
                }
                }>Submit</button>
                
                
            </div>
                
                <div className="HolidayBalanceDiv">
                    <h1>Your current holiday balance</h1>
                    <h2>Weeks 1-5 balance: </h2>
                    <h2>H</h2>
                    <h2>Earning period spans from </h2>
                    
                    <h2>Weeks 6 balance</h2>
                </div>

                </div>
                
            </div>
    
        </>
    )
}