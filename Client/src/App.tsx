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
                
                
                
                
                <div className="Header">
                    <h1 className="WebsiteNameText">
                        Business Esbjerg
                    </h1>

                    <button
                        className="LoggedInText"
                        onClick={handleLogout}
                    >
                        Log out
                    </button>
                </div>
            )}

            {role === "Employee" && (
                <>
                    <div className="PageLayout">

                        <div className="NavigationBar">

                            <p className="HeadingNavigationBar">MAIN</p>
                            <Link to="/employeepage">
                                <button className="ButtonNavigationBar">Employee page</button>
                            </Link>

                            <Link to="/requestholiday">
                                <button className="ButtonNavigationBar">Request Holiday</button>
                            </Link>


                            <Link to="/myholidayrequests">
                                <button className="ButtonNavigationBar">My holiday requests</button>
                            </Link>
                            

                        </div>
                    </div>
                </>
            )
            
            }

            {role === "Admin" && (
                <>
                    <div className="PageLayout">

                        <div className="NavigationBar">

                            <p className="HeadingNavigationBar">ADMINISTRATION</p>
                            <Link to="/admin">
                                <button className="ButtonNavigationBar">Admin page</button>
                            </Link>

                            <Link to="/adminpage">
                                <button className="ButtonNavigationBar">Manage users</button>
                            </Link>


                            <Link to="/systemsettings">
                                <button className="ButtonNavigationBar">System settings</button>
                            </Link>


                        </div>
                    </div>
                </>
            )

            }


            {role === "Accountant" && (
                <>
                    <div className="PageLayout">

                        <div className="NavigationBar">

                            <p className="HeadingNavigationBar">ACCOUNTING</p>
                            <Link to="/accountantpage">
                                <button className="ButtonNavigationBar">Accountant page</button>
                            </Link>

                            <Link to="/managerequests">
                                <button className="ButtonNavigationBar">Manage holiday requests</button>
                            </Link>
                            


                        </div>
                    </div>
                </>
            )

            }
            
            
            <Routes>

                <Route path="/adminpage" element={
                    <ProtectedRoute allowedRoles={["Admin"]}>
                    <AdminPage />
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

            </Routes>


            

                
                
            </>
        
    );
}

export default App;
