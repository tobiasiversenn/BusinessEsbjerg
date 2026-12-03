import {api, type Employee, type HolidayRequest, type SystemSettings} from "@/api/Api.ts";
import {useEffect, useState} from "react";
import {RequestHoliday} from "@/RequestHoliday.tsx";

export function Calender() {
    const [employees, setEmployees] = useState<Employee[]>([]);
    const [selectedMonth, setSelectedMonth] = useState<string>("");
    
    const [approvedHolidays, setApprovedHolidays] = useState<HolidayRequest[]>()
    
    useEffect(() => {
        api.getAllEmployees.employeeQueriesGetAllEmployees()
            .then((r: Employee[]) => {
                setEmployees(r);
            })
        
        
        

    }, []);
    return (
        <>
            <div className="PageContent">
                <h1>Calender</h1>
                

                <div className="CalenderTableDesign">
                    <h2 className="TableHeader">Holiday calender</h2>
                    <div className="FormField">
                    <label className="SelectMonthLabelText">Select holiday type</label>
                    </div>
                    <select className="SelectMonthCalender" value={selectedMonth} onChange={(e) => setSelectedMonth(e.target.value)} required>
                        <option value="January" onChange={(e) => setSelectedMonth(e.target.value)}>January</option>
                        <option value="February" onChange={(e) => setSelectedMonth(e.target.value)}>February</option>
                        <option value="March" onChange={(e) => setSelectedMonth(e.target.value)}>March</option>
                        <option value="April" onChange={(e) => setSelectedMonth(e.target.value)}>April</option>
                        <option value="May" onChange={(e) => setSelectedMonth(e.target.value)}>May</option>
                        <option value="June" onChange={(e) => setSelectedMonth(e.target.value)}>June</option>
                        <option value="July" onChange={(e) => setSelectedMonth(e.target.value)}>July</option>
                        <option value="August" onChange={(e) => setSelectedMonth(e.target.value)}>August</option>
                        <option value="September" onChange={(e) => setSelectedMonth(e.target.value)}>September</option>
                        <option value="October" onChange={(e) => setSelectedMonth(e.target.value)}>October</option>
                        <option value="November" onChange={(e) => setSelectedMonth(e.target.value)}>November</option>
                        <option value="December" onChange={(e) => setSelectedMonth(e.target.value)}>December</option>


                    </select>
                   


                    <table className="TableCalender">
                        <thead>
                        <th className="EmployeeTh">Employee name</th>
                        <th className="HolidayCalenderTableDesignTh">1</th>
                        <th className="HolidayCalenderTableDesignTh">2</th>
                        <th className="HolidayCalenderTableDesignTh">3</th>
                        <th className="HolidayCalenderTableDesignTh">4</th>
                        <th className="HolidayCalenderTableDesignTh">5</th>
                        <th className="HolidayCalenderTableDesignTh">6</th>
                        <th className="HolidayCalenderTableDesignTh">7</th>
                        <th className="HolidayCalenderTableDesignTh">8</th>
                        <th className="HolidayCalenderTableDesignTh">9</th>
                        <th className="HolidayCalenderTableDesignTh">10</th>
                        <th className="HolidayCalenderTableDesignTh">11</th>
                        <th className="HolidayCalenderTableDesignTh">12</th>
                        <th className="HolidayCalenderTableDesignTh">13</th>
                        <th className="HolidayCalenderTableDesignTh">14</th>
                        <th className="HolidayCalenderTableDesignTh">15</th>
                        <th className="HolidayCalenderTableDesignTh">16</th>
                        <th className="HolidayCalenderTableDesignTh">17</th>
                        <th className="HolidayCalenderTableDesignTh">18</th>
                        <th className="HolidayCalenderTableDesignTh">19</th>
                        <th className="HolidayCalenderTableDesignTh">20</th>
                        <th className="HolidayCalenderTableDesignTh">21</th>
                        <th className="HolidayCalenderTableDesignTh">22</th>
                        <th className="HolidayCalenderTableDesignTh">23</th>
                        <th className="HolidayCalenderTableDesignTh">24</th>
                        <th className="HolidayCalenderTableDesignTh">25</th>
                        <th className="HolidayCalenderTableDesignTh">26</th>
                        <th className="HolidayCalenderTableDesignTh">27</th>
                        <th className="HolidayCalenderTableDesignTh">28</th>
                        <th className="HolidayCalenderTableDesignTh">29</th>
                        <th className="HolidayCalenderTableDesignTh">30</th>
                        <th className="HolidayCalenderTableDesignTh">31</th>
                        
                        </thead>

                        
                            <tbody>
                            {employees.map((e) => (

                                <tr>
                                    <td className="EmployeeTh">
                                        {e.name}
                                    </td>
                                    <td className="HolidayCalenderTableTh"></td>
                                    <td className="HolidayCalenderTableTh"></td>
                                    <td className="HolidayCalenderTableTh"></td>
                                    <td className="HolidayCalenderTableTh"></td>
                                    <td className="HolidayCalenderTableTh"></td>
                                    <td className="HolidayCalenderTableTh"></td>
                                    <td className="HolidayCalenderTableTh"></td>
                                    <td className="HolidayCalenderTableTh"></td>
                                    <td className="HolidayCalenderTableTh"></td>
                                    <td className="HolidayCalenderTableTh"></td>
                                    <td className="HolidayCalenderTableTh"></td>
                                    <td className="HolidayCalenderTableTh"></td>
                                    <td className="HolidayCalenderTableTh"></td>
                                    <td className="HolidayCalenderTableTh"></td>
                                    <td className="HolidayCalenderTableTh"></td>
                                    <td className="HolidayCalenderTableTh"></td>
                                    <td className="HolidayCalenderTableTh"></td>
                                    <td className="HolidayCalenderTableTh"></td>
                                    <td className="HolidayCalenderTableTh"></td>
                                    <td className="HolidayCalenderTableTh"></td>
                                    <td className="HolidayCalenderTableTh"></td>
                                    <td className="HolidayCalenderTableTh"></td>
                                    <td className="HolidayCalenderTableTh"></td>
                                    <td className="HolidayCalenderTableTh"></td>
                                    <td className="HolidayCalenderTableTh"></td>
                                    <td className="HolidayCalenderTableTh"></td>
                                    <td className="HolidayCalenderTableTh"></td>
                                    <td className="HolidayCalenderTableTh"></td>
                                    <td className="HolidayCalenderTableTh"></td>
                                    <td className="HolidayCalenderTableTh"></td>
                                    <td className="HolidayCalenderTableTh"></td>



                                </tr>

                            ))}
                                
                                
                                    

                            </tbody>
                    </table>

                </div>


            </div>
        </>
    )
    
}