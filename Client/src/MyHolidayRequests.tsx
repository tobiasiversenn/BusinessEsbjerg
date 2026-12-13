import {useEffect, useState} from "react";
import {api, type HolidayRequest} from "@/api/Api.ts"
import { useAuth } from "@/AuthProvider.tsx"



export function MyHolidayRequests(){
    const [holidayRequest, setHolidayRequests] = useState<HolidayRequest[]>([])


    useEffect(() => {
        api.getHolidayRequestsForUser.holidayRequestQueriesGetHolidayRequestsForUser()
            .then((r: HolidayRequest[]) => {
                setHolidayRequests(r);
            })
    }, [])
        
        
        return (
        <>
            <div className="PageContent">
                
                <h1>Employee page - Welcome back {useAuth().username}</h1>

                <div className="UsersTableDesign">
                    <h2 className="TableHeader">See your holiday requests</h2>

                    <table className="Table">
                        <thead>
                        <th className="UsersTableDesignTh">
                            Employee
                        </th>
                        <th className="UsersTableDesignTh">
                            Requested period
                        </th>
                        <th className="UsersTableDesignTh">
                            Total days
                        </th>
                        <th className="UsersTableDesignTh">
                            Holiday account
                        </th>
                        <th className="UsersTableDesignTh">
                            Requested on
                        </th>
                        <th className="UsersTableDesignTh">
                            Holiday status: 

                        </th>
                        

                        </thead>

                        {holidayRequest.map((h) => (

                            <tbody>
                            <tr>
                                <td className="UsersTableDesignTh">{h.employee?.name}</td>
                                <td className="UsersTableDesignTh">{h.startDate} - {h.endDate}</td>
                                <td className="UsersTableDesignTh">{h.requestedDays}</td>
                                <td className="UsersTableDesignTh">{h.holidayAccount}</td>
                                <td className="UsersTableDesignTh">{h.createdAtUtc}</td>
                                <td className="UsersTableDesignTh">{h.status}</td>
                                <td className="UsersTableDesignTh"></td>
                            </tr>

                            </tbody>
                        ))}
                    </table>

                </div>
            </div>
        
        </>
    )
}