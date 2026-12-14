import {api, type Employee, type HolidayRequest, type SystemSettings} from "@/api/Api.ts";
import {useEffect, useState} from "react";
import {RequestHoliday} from "@/RequestHoliday.tsx";
import { useAuth } from "@/AuthProvider.tsx"


export function Calendar() {
    const [employees, setEmployees] = useState<Employee[]>([]);

    const months = [
        "January", "February", "March", "April",
        "May", "June", "July", "August",
        "September", "October", "November", "December"
    ];
    
    const currentDate = new Date();
    
    const [selectedMonth, setSelectedMonth] = useState<string>(months[currentDate.getMonth()] ?? "January");
    
    const currentYear = new Date().getFullYear()
    
    const years = [currentYear - 1, currentYear, currentYear + 1, currentYear + 2]
    const [selectedYear, setSelectedYear] = useState<number>(currentYear);
    
    
    const [approvedHolidays, setApprovedHolidays] = useState<HolidayRequest[]>()
    
    var daysInMonth = 31;
    var monthNumber = 0;
    if (selectedMonth == "January"){
        daysInMonth = 31;
        monthNumber = 1;
        
    }
    else if (selectedMonth == "February"){
        daysInMonth = 28;
        monthNumber = 2;
    }
    else if(selectedMonth == "March"){
        daysInMonth = 31;
        monthNumber = 3;
    }
    else if (selectedMonth == "April"){
        daysInMonth = 30;
        monthNumber = 4;
    }
    else if (selectedMonth == "May"){
        daysInMonth = 31;
        monthNumber = 5;
    }
    else if (selectedMonth == "June"){
        daysInMonth = 30;
        monthNumber = 6;
    }
    else if (selectedMonth == "July"){
        daysInMonth = 31;
        monthNumber = 7;
    }
    else if(selectedMonth == "August"){
        daysInMonth = 31;
        monthNumber = 8;
    }
    else if (selectedMonth == "September"){
        daysInMonth = 30;
        monthNumber = 9;
    }
    else if (selectedMonth == "October"){
        daysInMonth = 31;
        monthNumber = 10;
    }
    else if (selectedMonth == "November"){
        daysInMonth = 30;
        monthNumber = 11;
    }
    else if (selectedMonth == "December"){
        daysInMonth = 31;
        monthNumber = 12;
    }
    useEffect(() => {
        api.getAllEmployees.employeeQueriesGetAllEmployees()
            .then((r: Employee[]) => {
                setEmployees(r);
            })
        
        api.getApprovedHolidays.holidayBalanceQueriesGetApprovedHolidays()
            .then((r: HolidayRequest[]) => {
                setApprovedHolidays(r);
                
                r.map((approvedholiday) => {
                    console.log(approvedholiday);
                })
        })
        

    }, []);
    return (
        <>
            <div className="PageContent">
                <h1>Employee page - Welcome back {useAuth().username}</h1>
                

                <div className="CalendarTableDesign">
                    <h2 className="TableHeader">Holiday calendar</h2>
                    <p className="CalenderTextBelowTableHeader">A "h" symbol at a table cell next to an employee's name means that employee is having holiday that day</p>


                    <div className="FormField">
                    <label className="SelectMonthLabelText">Select holiday month</label>
                        
                        
                    </div>
                    <select className="SelectMonthCalendar" value={selectedMonth} onChange={(e) => setSelectedMonth(e.target.value)} required>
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
                    
                    <div className="FormField">
                    <label className="SelectMonthLabelText">Select year </label>
                    </div>

                    <select className="SelectMonthCalendar" value={selectedYear} onChange={(e) => setSelectedYear(Number(e.target.value))} required>
                        {years.map((year) => (
                            <option key={year} value={year}>
                                {year}
                            </option>
                        ))}


                    </select>
                    
                    


                    <table className="TableCalendar">
                        <thead>
                        <th className="EmployeeTh">Employee name</th>
                       
                        {Array.from({length: daysInMonth}, (_, index) => {
                            const day = index + 1;
                            
                            return (
                                <th className="HolidayCalendarTableDesignTh">{day}</th>
                            )
                        })}
                        
                      
                        
                        </thead>

                        
                            <tbody>
                            {employees.map((e) => (

                                <tr>
                                    <td className="EmployeeTh">
                                        {e.name}
                                    </td>
                                    {Array.from({length: daysInMonth}, (_, index) => {
                                        const hasHoliday = approvedHolidays?.some((ah) =>{
                                            const day = index + 1;
                                            const startDate = new Date(ah.startDate!);
                                            const endDate = new Date(ah.endDate!);
                                            const currentDate = new Date(selectedYear, monthNumber - 1, day);
                                            return (
                                            
                                            ah.employee?.id == e.id
                                            && currentDate >= startDate && currentDate <= endDate

                                            )
                                            }
                                        )
                                        
                                        return (
                                            <td className="HolidayCalendarTableTh">{hasHoliday ? "h" : ""}</td>
                                            
                                        )
                                    })}



                                </tr>

                            ))}
                                
                                
                                    

                            </tbody>
                    </table>

                </div>


            </div>
        </>
    )
    
}