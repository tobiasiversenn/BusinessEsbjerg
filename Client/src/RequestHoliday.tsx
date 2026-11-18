import {useState} from "react";
import {api} from "@/api/Api.ts";

export function RequestHoliday() {
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [holidayAccount, setHolidayAccount] = useState("");
    
    
    
    return (
        <>
            <div className="PageContent">
            <h1>
                Enter the form in order to request holiday
            </h1>
                
            <div className="RequestHolidayDiv">
                    
                <h2>Request holiday</h2>
                
                
                <div className="DateRow">
                    <div className="FormField">
                <label className="AlignTextToLeft">Holiday start date</label>
                <input type="date" className="InputFieldRequestHoliday" value={startDate} onChange={(e) => setStartDate(e.target.value)} required/>
                    </div>

                    <div className="FormField">
                <label className="AlignTextToLeft">Holiday end date</label>
                <input type="date" className="InputFieldRequestHoliday" value={endDate} onChange={(e) => setEndDate(e.target.value)} required/>
                    </div>
                </div>
                
                    <div className="DateRow">
                        <div className="FormField">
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
                        Status: "Pending",
                    }).then(() => {
                        setStartDate("");
                        setEndDate("")
                        setHolidayAccount("");
                    })
                }
                }>Submit</button>
                
                
            </div>
            </div>
    
        </>
    )
}