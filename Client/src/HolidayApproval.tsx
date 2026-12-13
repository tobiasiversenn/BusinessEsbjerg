import {useEffect, useState} from "react";
import { api } from "@/api/Api.ts"
import type {HolidayRequest} from "@/api/Api.ts";
import "./index.css";
import { useAuth } from "@/AuthProvider.tsx"


export function HolidayApproval() {
    const [holidayRequests, setHolidayRequests] = useState<HolidayRequest[]>([])

    useEffect(() => {
        api.getHolidayRequests.holidayRequestQueriesGetHolidayRequests()
            .then((r: HolidayRequest[]) => {
                setHolidayRequests(r);
            })

    }, []);
    

    return (
        <>
            <div className="PageContent">

            <h1>Accountant page - Welcome back {useAuth().username}</h1>

            <div className="UsersTableDesign">
                <h2 className="TableHeader">Manage holiday requests</h2>

                <table className="Table">
                    <thead>
                    <th className="UsersTableDesignTh">
                        Employee
                    </th>
                    <th className="UsersTableDesignTh">
                        Holiday period requested
                    </th>
                    <th className="UsersTableDesignTh">
                        Total days
                    </th>
                    <th className="UsersTableDesignTh">
                        Holiday account
                    </th>
                    <th className="UsersTableDesignTh">
                        Requested on</th>

                    <th className="UsersTableDesignTh">
                        Approve/decline
                    </th>

                    </thead>

                    {holidayRequests.map((h) => (

                        <tbody>
                        <tr>
                            <td className="UsersTableDesignTh">{h.employee?.name}</td>
                            <td className="UsersTableDesignTh">{h.startDate} - {h.endDate}</td>
                            <td className="UsersTableDesignTh">{h.requestedDays}</td>
                            <td className="UsersTableDesignTh">{h.holidayAccount}</td>
                            <td className="UsersTableDesignTh">{h.createdAtUtc}</td>
                            

                            <td className="UsersTableDesignTh">
                                <div className="ApproveButtonsContainer">
                                <button className="ApproveButton" onClick={() => {
                                    api.approveHolidayRequest.holidayRequestQueriesApproveHolidayRequest({
                                        holidayRequestId: h.id
                                        
                                    }).then(() => {
                                        return api.subtractHolidayBalance.holidayBalanceQueriesSubtractHolidayBalance({
                                        holidayRequestId: h.id
                                        })
                                        
                                    })
                                        .then(() => {
                                        setHolidayRequests(currentHolidayRequests => currentHolidayRequests.filter(holidayRequest => holidayRequest.id != h.id))
                                    })
                                    
                                }}>Approve</button>

                                <button className="DeclineButton" onClick={() => {
                                    api.declineHolidayRequest.holidayRequestQueriesDeclineHolidayRequest({
                                        holidayRequestId: h.id
                                    }).then(() => {
                                        setHolidayRequests(currentHolidayRequests => currentHolidayRequests.filter(holidayRequest => holidayRequest.id != h.id))
                                    })

                                }}>Decline</button>
                                </div>
                                
                                
                            </td>

                        </tr>

                        </tbody>
                    ))}
                </table>

            </div>
            </div>


        </>
    )

}