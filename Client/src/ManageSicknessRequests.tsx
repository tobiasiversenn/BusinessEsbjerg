import {useEffect, useState} from "react";
import {api, type SicknessRequest} from "@/api/Api.ts"
import type {HolidayRequest} from "@/api/Api.ts";
import "./index.css";
import { useAuth } from "@/AuthProvider.tsx"



export function ManageSicknessRequests() {
    const [sicknessRequests, setSicknessRequests] = useState<SicknessRequest[]>([])

    useEffect(() => {
        api.getSicknessRequests.holidaySicknessRequestsGetSicknessRequests()
            .then((r: SicknessRequest[]) => {
                setSicknessRequests(r);
            })

    }, []);


    return (
        <>
            <div className="PageContent">

                <h1>Accountant page - Welcome back {useAuth().username}</h1>

                <div className="UsersTableDesign">
                    <h2 className="TableHeader">Manage sickness requests</h2>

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

                        {sicknessRequests.map((s) => (

                            <tbody>
                            <tr>
                                <td className="UsersTableDesignTh">{s.employee?.name}</td>
                                <td className="UsersTableDesignTh">{s.holidayRequest?.startDate} - {s.holidayRequest?.endDate}</td>
                                <td className="UsersTableDesignTh">{s.holidayRequest?.requestedDays}</td>
                                <td className="UsersTableDesignTh">{s.holidayRequest?.holidayAccount}</td>
                                <td className="UsersTableDesignTh">{s.holidayRequest?.createdAtUtc}</td>


                                <td className="UsersTableDesignTh">
                                    <div className="ApproveButtonsContainer">
                                        <button className="ApproveButton" onClick={() => {
                                            api.approveSicknessRequest.holidaySicknessRequestsApproveSicknessRequest({
                                                sicknessRequestId: s.id
                                            })
                                                .then(() => {
                                                    setSicknessRequests(currentSicknessRequests => currentSicknessRequests.filter(sicknessRequest => sicknessRequest.id != s.id))
                                                })

                                        }}>Approve</button>

                                        <button className="DeclineButton" onClick={() => {
                                            api.denySicknessRequest.holidaySicknessRequestsDenySicknessRequest({
                                                Id: s.id
                                            }).then(() => {
                                                setSicknessRequests(currentSicknessRequests => currentSicknessRequests.filter(sicknessRequest => sicknessRequest.id != s.id))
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