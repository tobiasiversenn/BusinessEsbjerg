import {api, type HolidayRequest, type HolidayTransferRequest} from "@/api/Api.ts";
import {useEffect, useState} from "react";
import { useAuth } from "@/AuthProvider.tsx"


export function HolidayTransferManagement(){
    const [holidayTransferRequests, setHolidayTransferRequests] = useState<HolidayTransferRequest[]>([])

    useEffect(() => {
        api.getHolidayTransferRequests.holidayTransferRequestsGetHolidayTransferRequests()
            .then((r: HolidayTransferRequest[]) => {
                setHolidayTransferRequests(r);
            })

    }, []);
    return (
        <>
            
                <div className="PageContent">

                    <h1>Accountant page - Welcome back {useAuth().username}</h1>

                    <div className="UsersTableDesign">
                        <h2 className="TableHeader">Manage holiday transfer requests</h2>
                        <h2 className="HolidayTransferWarningNotImplemented">Disclaimer: Currently this function with holiday transfers is not implemented so approving/declining holiday transfer requests will not do anything</h2>

                        <table className="Table">
                            <thead>
                            <th className="UsersTableDesignTh">
                                Employee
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

                            {holidayTransferRequests.map((h) => (

                                <tbody>
                                <tr>
                                    <td className="UsersTableDesignTh">{h.employee?.name}</td>
                                    <td className="UsersTableDesignTh">5</td>
                                    <td className="UsersTableDesignTh">{h.holidayAccount}</td>
                                    <td className="UsersTableDesignTh">{h.createdAtUtc}</td>
                                    <td className="UsersTableDesignTh">
                                            <div className="ApproveButtonsContainer">
                                                <button className="ApproveButton" onClick={() => {

                                                   

                                                }}>Approve</button>

                                                <button className="DeclineButton" onClick={() => {
                                                    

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