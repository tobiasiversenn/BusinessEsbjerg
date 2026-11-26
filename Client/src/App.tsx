import { APITester } from "./APITester";
import {useState} from "react";
import {AdminPage} from "@/AdminPage.tsx";
import {BrowserRouter, Routes, Route, useLocation, useNavigate, Navigate, Link} from "react-router-dom";
import {HolidayApproval} from "@/HolidayApproval.tsx";
import {LoginPage} from "@/LoginPage.tsx";
import {AuthProvider} from "@/AuthProvider.tsx";
import {EmployeePage} from "@/EmployeePage.tsx";
import {ProtectedRoute} from "@/ProtectedRoute.tsx";
import {AccountantPage} from "@/AccountantPage.tsx";
import {SystemSettingsPage} from "@/SystemSettingsPage.tsx";
import {RequestHoliday} from "@/RequestHoliday.tsx";
import {Calender} from "@/Calender.tsx";
import {MyHolidayRequests} from "@/MyHolidayRequests.tsx";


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
                    
                            <Link to="/employeepage">
                                <button className="ButtonNavigationBar">Employee page</button>
                            </Link>

                            <Link to="/requestholiday">
                                <button className="ButtonNavigationBar">Request Holiday</button>
                            </Link>


                            <Link to="/myholidayrequests">
                                <button className="ButtonNavigationBar">My holiday requests</button>
                            </Link>

                    <Link to="/calender">
                        <button className="ButtonNavigationBar">Calender</button>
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


                            <Link to="/accountantpage">
                                <button className="ButtonNavigationBar">Accountant page</button>
                            </Link>

                            <Link to="/managerequests">
                                <button className="ButtonNavigationBar">Holiday requests</button>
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
                                                      <Calender/>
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
                
                <Route path="/employeepage" element={
                    <ProtectedRoute allowedRoles={["Employee", "Admin"]}>
                                                    <EmployeePage/>
                    </ProtectedRoute>}/>

                <Route path="/accountantpage" element={
                                                 <ProtectedRoute allowedRoles={["Accountant", "Admin"]}>
                                                    <AccountantPage/>
                                                </ProtectedRoute>}/>
                <Route path="/managerequests" element={
                                                   <ProtectedRoute allowedRoles={["Accountant", "Admin"]}>
                                                      <HolidayApproval/>
                                                  </ProtectedRoute>}/>
                

            </Routes>
            
            </div>






                </>
                

                );
}

export default App;
