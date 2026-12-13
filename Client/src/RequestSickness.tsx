import {useEffect, useState} from "react";
import {api, type HolidayRequest, type SicknessRequest} from "@/api/Api.ts"
import { useAuth } from "@/AuthProvider.tsx"


export function RequestSickness(){
    const [holidayRequest, setHolidayRequests] = useState<HolidayRequest[]>([])
    const [sicknessRequest, setSicknessRequests] = useState<SicknessRequest[]>([])


    useEffect(() => {
        api.getApprovedHolidaysReadyToBeUsed.holidaySicknessRequestsGetApprovedHolidaysReadyToBeUsed()
            .then((r: HolidayRequest[]) => {
                setHolidayRequests(r);
            })

        api.getSicknessRequestsForSpecificUser.holidaySicknessRequestsGetSicknessRequestsForSpecificUser()
            .then((r: SicknessRequest[]) => {
                setSicknessRequests(r);
            })
    }, [])
    
    return (
        <>
            <div className="PageContent">

                <h1>Employee page - Welcome back {useAuth().username}</h1>

                <div className="UsersTableDesign">
                    <h2 className="TableHeader">Request holiday sickness</h2>
                    <div className="SicknessDescription">
                    <p>See your holiday requests that have been approved by an accountant but where the holidays have not been used yet. Click on the request sickness button next to a specific holiday in order to appeal a sickness request to that holiday which will be sent to the accountant</p>
                    </div>
                    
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
                            Request sickness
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
                                <td className="UsersTableDesignTh"> <button className="ApproveButton" onClick={() => {
                                    api.postSicknessRequest.holidaySicknessRequestsPostSicknessRequest({
                                        HolidayRequestId: h.id,
                                    
                                    }).then(() => {
                                        setHolidayRequests(currentHolidayRequests => currentHolidayRequests.filter(holidayRequest => holidayRequest.id != h.id))
                                        
                                        api.getSicknessRequestsForSpecificUser.holidaySicknessRequestsGetSicknessRequestsForSpecificUser()
                                            .then((r: SicknessRequest[]) => {
                                                setSicknessRequests(r);
                                            })
                                    })

                                }}>Request sickness</button></td>
                            </tr>

                            </tbody>
                        ))}
                    </table>

                </div>







                <div className="UsersTableDesign">
                    <h2 className="TableHeader">My holiday sickness requests</h2>
                    <div className="SicknessDescription">
                        <p>Keep track of your holiday sickness requests. When a holiday sickness request gets the status "approved", the holiday hours or days will be refunded to your holiday balance.</p>
                    </div>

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
                            Sickness status
                        </th>


                        </thead>

                        {sicknessRequest.map((s) => (

                            <tbody>
                            <tr>
                                <td className="UsersTableDesignTh">{s.employee?.name}</td>
                                <td className="UsersTableDesignTh">{s.holidayRequest?.startDate} - {s.holidayRequest?.endDate}</td>
                                <td className="UsersTableDesignTh">{s.holidayRequest?.requestedDays}</td>
                                <td className="UsersTableDesignTh">{s.holidayRequest?.holidayAccount}</td>
                                <td className="UsersTableDesignTh">{s.createdAtUtc}</td>
                                <td className="UsersTableDesignTh">{s.status}</td>
                            </tr>

                            </tbody>
                        ))}
                    </table>

                </div>





            </div>

        </>
    )
}