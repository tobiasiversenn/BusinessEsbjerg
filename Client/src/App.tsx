import { APITester } from "./APITester";
import {useState} from "react";
import {AdminPage} from "@/AdminPage.tsx";
import {BrowserRouter, Routes, Route, useLocation, useNavigate, Navigate, Link} from "react-router-dom";
import {HolidayApproval} from "@/HolidayApproval.tsx";
import {LoginPage} from "@/LoginPage.tsx";
import {AuthProvider} from "@/AuthProvider.tsx";
import {ProtectedRoute} from "@/ProtectedRoute.tsx";
import {AccountantPage} from "@/AccountantPage.tsx";
import {SystemSettingsPage} from "@/SystemSettingsPage.tsx";
import {RequestHoliday} from "@/RequestHoliday.tsx";
import {Calendar} from "@/Calendar.tsx";
import {MyHolidayRequests} from "@/MyHolidayRequests.tsx";
import {RequestHolidayTransfer} from "@/RequestHolidayTransfer.tsx"
import {HolidayTransferManagement} from "@/HolidayTransferManagement.tsx";
import {RequestSickness} from "@/RequestSickness.tsx";
import {ManageSicknessRequests} from "@/ManageSicknessRequests.tsx";


export function App() {




    return (
        <BrowserRouter>
            <AuthProvider>
            <AppLayout />
            </AuthProvider>
        </BrowserRouter>
    );
}

function AppLayout() {
    const navigate = useNavigate();
    const location = useLocation();
    
    const role = sessionStorage.getItem("role");

    function handleLogout() {
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("role");
        navigate("/login");
    }

    const isLoginPage =
        location.pathname === "/login" ||
        location.pathname === "/";

    return (
        <>
            {!isLoginPage && (
                <div className="TopBar">


               
                    <h1 className="WebsiteNameText">
                        Business Esbjerg
                    </h1>

                    <div className="TopBarLinks">
            

            {role === "Employee" && (
                <>

                            <Link to="/requestholiday">
                                <button className="ButtonNavigationBar">Request Holiday</button>
                            </Link>


                            <Link to="/myholidayrequests">
                                <button className="ButtonNavigationBar">My holiday requests</button>
                            </Link>

                    <Link to="/requestsickness">
                        <button className="ButtonNavigationBar">Request sickness</button>
                    </Link>

                    <Link to="/requestholidaytransfer">
                        <button className="ButtonNavigationBar">Request holiday transfer</button>
                    </Link>

                    <Link to="/calender">
                        <button className="ButtonNavigationBar">Calendar</button>
                    </Link>

                </>
            )
            
            }

            {role === "Admin" && (
                <>

                    

                            <Link to="/adminpage">
                                <button className="ButtonNavigationBar">Manage users</button>
                            </Link>


                            <Link to="/systemsettings">
                                <button className="ButtonNavigationBar">System settings</button>
                            </Link>

                    


                </>
            )

            }


            {role === "Accountant" && (
                <>

                            <Link to="/managerequests">
                                <button className="ButtonNavigationBar">Holiday requests</button>
                            </Link>
                    
                    <Link to="/transferrequests">
                        <button className="ButtonNavigationBar">Transfer requests</button>
                    </Link>
                    
                        <Link to="/managesicknessrequests">
                            <button className="ButtonNavigationBar">Sickness requests</button>
                        </Link>
                    
                    <Link to="/accountantpage">
                        <button className="ButtonNavigationBar">Assign monthly accrual</button>
                    </Link>

                </>
            )

            }
                    </div>
                    <button
                        className="LoggedInText"
                        onClick={handleLogout}
                    >
                        Log out
                    </button>
            
                </div>
            )}

            <div className="PageLayout">

            <Routes>

                <Route path="/adminpage" element={
                    <ProtectedRoute allowedRoles={["Admin"]}>
                    <AdminPage />
                    </ProtectedRoute>}/>

                <Route path="/systemsettings" element={
                                              <ProtectedRoute allowedRoles={["Admin"]}>
                                                 <SystemSettingsPage />
                                             </ProtectedRoute>}/>

                

                <Route path="/requestholiday" element={
                                                    <ProtectedRoute allowedRoles={["Employee"]}>
                                                       <RequestHoliday/>
                                                   </ProtectedRoute>}/>

                <Route path="/calender" element={
                                                   <ProtectedRoute allowedRoles={["Employee"]}>
                                                      <Calendar/>
                                                  </ProtectedRoute>}/>



                <Route path="/myholidayrequests" element={
                                             <ProtectedRoute allowedRoles={["Employee"]}>
                                                <MyHolidayRequests/>
                                            </ProtectedRoute>}/>
                
                
                
                
                <Route path="/holidayapproval" element={
                    <ProtectedRoute allowedRoles={["Accountant"]}>
                    <HolidayApproval/>
                </ProtectedRoute>}/>

                <Route path="/login" element={<LoginPage />}/>
                <Route path="*" element={<Navigate to="/login" replace />}/>
                
                

                <Route path="/accountantpage" element={
                                                 <ProtectedRoute allowedRoles={["Accountant", "Admin"]}>
                                                    <AccountantPage/>
                                                </ProtectedRoute>}/>
                <Route path="/managerequests" element={
                                                   <ProtectedRoute allowedRoles={["Accountant", "Admin"]}>
                                                      <HolidayApproval/>
                                                  </ProtectedRoute>}/>
                
                <Route path="/requestholidaytransfer" element={
                                                         <ProtectedRoute allowedRoles={["Employee"]}>
                                                             <RequestHolidayTransfer/>
                                                         </ProtectedRoute>
                                                     }/>

                <Route path="/transferrequests" element={
                                                     <ProtectedRoute allowedRoles={["Accountant"]}>
                                                         <HolidayTransferManagement/>
                                                     </ProtectedRoute>
                                                 }/>
                
                <Route path="/requestsickness" element={
                                                    <ProtectedRoute allowedRoles={["Employee"]}>
                                                       <RequestSickness/>
                                                       
                                                    </ProtectedRoute>
                                                   
                                               }/>

                <Route path="/managesicknessrequests" element={
                                                    <ProtectedRoute allowedRoles={["Accountant"]}>
                                                       <ManageSicknessRequests/>

                                                   </ProtectedRoute>

                                               }/>
                
                

            </Routes>
            
            </div>


            
                </>
                

                );
}

export default App;
