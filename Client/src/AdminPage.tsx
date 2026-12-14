import {useEffect, useState} from "react";
import {api} from "@/api/Api.ts"
import type {Admin, Employee, Accountant} from "@/api/Api.ts";
import "./index.css";
import { useAuth } from "@/AuthProvider.tsx"

export function AdminPage(){
    const [employee, setEmployees] = useState<Employee[]>([])
    const [admin, setAdmins] = useState<Admin[]>([])
    const [accountant, setAccountants] = useState<Accountant[]>([])


    const [createNewEmployeeForm, setCreateNewEmployeeForm] = useState(false);
    const [createNewAdminForm, setCreateNewAdminForm] = useState(false);
    const [createNewAccountantForm, setCreateNewAccountantForm] = useState(false);

    const [usernameToCreate, setUsernameToCreate] = useState("");
    const [passwordToCreate, setPasswordToCreate] = useState("");


    const [editEmployeeForm, setEditEmployeeForm] = useState(false);
    const [editAdminForm, setEditAdminForm] = useState(false);
    const [editAccountantForm, setEditAccountantForm] = useState(false);

    const [editedUsername, setEditedUsername] = useState("");
    const [editedPassword, setEditedPassword] = useState("");
    const [IdOfUserToEdit, setIdOfUserToEdit] =  useState<string | undefined>(undefined)
    
    const [WorkingScheduleStartTimeMonday, setWorkingScheduleStartTimeMonday] = useState("");
    const [WorkingScheduleEndTimeMonday, setWorkingScheduleEndTimeMonday] = useState("");

    const [WorkingScheduleStartTimeTuesday, setWorkingScheduleStartTimeTuesday] = useState("");
    const [WorkingScheduleEndTimeTuesday, setWorkingScheduleEndTimeTuesday] = useState("");

    const [WorkingScheduleStartTimeWednesday, setWorkingScheduleStartTimeWednesday] = useState("");
    const [WorkingScheduleEndTimeWednesday, setWorkingScheduleEndTimeWednesday] = useState("");

    const [WorkingScheduleStartTimeThursday, setWorkingScheduleStartTimeThursday] = useState("");
    const [WorkingScheduleEndTimeThursday, setWorkingScheduleEndTimeThursday] = useState("");

    const [WorkingScheduleStartTimeFriday, setWorkingScheduleStartTimeFriday] = useState("");
    const [WorkingScheduleEndTimeFriday, setWorkingScheduleEndTimeFriday] = useState("");

    const [SelectedParameter, setSelectedParameter] = useState<string>("");

    const [WorkingScheduleUsagePeriodStartDate, setWorkingScheduleUsagePeriodStartDate] = useState("");
    const [WorkingScheduleUsagePeriodEndDate, setWorkingScheduleUsagePeriodEndDate] = useState("");

    const date = new Date();

    const minDate = date.toISOString().split("T")[0];


    useEffect(() => {
        api.getAllEmployees.employeeQueriesGetAllEmployees()
            .then((r: Employee[]) => {
                setEmployees(r);
            })

    }, []);




    useEffect(() => {
        api.getAllAdmins.adminQueriesGetAllAdmins()
            .then((r: Admin[]) => {
                setAdmins(r);
            })

    }, []);


    useEffect(() => {
        api.getAllAccountants.accountantQueriesGetAllAccountants()
            .then((r: Accountant[]) => {
                setAccountants(r);
            })

    }, []);

    const handleRegisterEmployee = async () => {
        
        if (!usernameToCreate.trim() || !passwordToCreate.trim()) {
            alert("Please enter both username and password");
            return;
        }

        if (
            !WorkingScheduleStartTimeMonday ||
            !WorkingScheduleEndTimeMonday ||
            !WorkingScheduleStartTimeTuesday ||
            !WorkingScheduleEndTimeTuesday ||
            !WorkingScheduleStartTimeWednesday ||
            !WorkingScheduleEndTimeWednesday ||
            !WorkingScheduleStartTimeThursday ||
            !WorkingScheduleEndTimeThursday ||
            !WorkingScheduleStartTimeFriday ||
            !WorkingScheduleEndTimeFriday ||
            !WorkingScheduleUsagePeriodStartDate ||
            !WorkingScheduleUsagePeriodEndDate
        ) {
            alert("Please fill in the entire working schedule");
            return;
        }
        if (WorkingScheduleUsagePeriodEndDate < WorkingScheduleUsagePeriodStartDate){
            alert("End date of the usage period must come after start date")
            return;
        }
        
        if (!validateWorkingScheduleTimes()) {
            return;
        }
        
        try {
            const newEmployee = await api.postEmployee.employeeQueriesPostEmployee({
                Name: usernameToCreate,
                Password: passwordToCreate,
            })

            await api.postWorkingSchedule.workingScheduleQueriesPostWorkingSchedule({
                UserId: (await newEmployee).id,
                StartTimeMonday: WorkingScheduleStartTimeMonday,
                EndTimeMonday: WorkingScheduleEndTimeMonday,
                StartTimeTuesday: WorkingScheduleStartTimeTuesday,
                EndTimeTuesday: WorkingScheduleEndTimeTuesday,
                StartTimeWednesday: WorkingScheduleStartTimeWednesday,
                EndTimeWednesday: WorkingScheduleEndTimeWednesday,
                StartTimeThursday: WorkingScheduleStartTimeThursday,
                EndTimeThursday: WorkingScheduleEndTimeThursday,
                StartTimeFriday: WorkingScheduleStartTimeFriday,
                EndTimeFriday: WorkingScheduleEndTimeFriday,
                UsagePeriodStartDate: WorkingScheduleUsagePeriodStartDate,
                UsagePeriodEndDate: WorkingScheduleUsagePeriodEndDate,
            })
                .then(() => {
                    return api.getAllEmployees.employeeQueriesGetAllEmployees()


                })
                .then(r => {
                    setEmployees(r);
                })
            setCreateNewEmployeeForm(false);
            setUsernameToCreate("");
            setPasswordToCreate("");
            setWorkingScheduleStartTimeMonday("");
            setWorkingScheduleEndTimeMonday("");
            setWorkingScheduleStartTimeTuesday("");
            setWorkingScheduleEndTimeTuesday("");
            setWorkingScheduleStartTimeWednesday("");
            setWorkingScheduleEndTimeWednesday("");
            setWorkingScheduleStartTimeThursday("");
            setWorkingScheduleEndTimeThursday("");
            setWorkingScheduleStartTimeFriday("");
            setWorkingScheduleEndTimeFriday("");
            setWorkingScheduleUsagePeriodStartDate("");
            setWorkingScheduleUsagePeriodEndDate("");
            
        
    } catch (error){
            console.log(error)
        }}


    const handleRegisterAdmin = () => {
        if (!usernameToCreate.trim() || !passwordToCreate.trim()) {
            alert("Please enter both username and password");
            return;
        }
        
        api.postAdmin.adminQueriesPostAdmin({
            Name: usernameToCreate,
            Password: passwordToCreate,
        })
            .then(() => {
                return api.getAllAdmins.adminQueriesGetAllAdmins()


            })
            .then(r => {
                setAdmins(r);
            })
        setCreateNewAdminForm(false);
        setUsernameToCreate("");
        setPasswordToCreate("");
    }


    const handleRegisterAccountant = () => {
        if (!usernameToCreate.trim() || !passwordToCreate.trim()) {
            alert("Please enter both username and password");
            return;
        }
        
        api.postAccountant.accountantQueriesPostAccountant({
            Name: usernameToCreate,
            Password: passwordToCreate,
        })
            .then(() => {
                return api.getAllAccountants.accountantQueriesGetAllAccountants()


            })
            .then(r => {
                setAccountants(r);
            })
        setCreateNewAccountantForm(false);
        setUsernameToCreate("");
        setPasswordToCreate("");
    }



    const handleEditEmployee = async () => {
        
        if (!editedUsername.trim() || !editedPassword.trim()) {
            alert("Please enter both username and password");
            return;
        }

        if (
            !WorkingScheduleStartTimeMonday ||
            !WorkingScheduleEndTimeMonday ||
            !WorkingScheduleStartTimeTuesday ||
            !WorkingScheduleEndTimeTuesday ||
            !WorkingScheduleStartTimeWednesday ||
            !WorkingScheduleEndTimeWednesday ||
            !WorkingScheduleStartTimeThursday ||
            !WorkingScheduleEndTimeThursday ||
            !WorkingScheduleStartTimeFriday ||
            !WorkingScheduleEndTimeFriday ||
            !WorkingScheduleUsagePeriodStartDate ||
            !WorkingScheduleUsagePeriodEndDate
        ) {
            alert("Please fill in the entire working schedule");
            return;
        }
        if (WorkingScheduleUsagePeriodEndDate < WorkingScheduleUsagePeriodStartDate){
            alert("End date of the usage period must come after start date")
            return;
        }
        if (!validateWorkingScheduleTimes()) {
            return;
        }
        
        try {
        const newEmployee = api.editEmployee.employeeQueriesEditEmployee({
            employeeId: IdOfUserToEdit,
            newUsername: editedUsername,
            newPassword: editedPassword,
        })
            await api.postWorkingSchedule.workingScheduleQueriesPostWorkingSchedule({
                UserId: (await newEmployee).id,
                StartTimeMonday: WorkingScheduleStartTimeMonday,
                EndTimeMonday: WorkingScheduleEndTimeMonday,
                StartTimeTuesday: WorkingScheduleStartTimeTuesday,
                EndTimeTuesday: WorkingScheduleEndTimeTuesday,
                StartTimeWednesday: WorkingScheduleStartTimeWednesday,
                EndTimeWednesday: WorkingScheduleEndTimeWednesday,
                StartTimeThursday: WorkingScheduleStartTimeThursday,
                EndTimeThursday: WorkingScheduleEndTimeThursday,
                StartTimeFriday: WorkingScheduleStartTimeFriday,
                EndTimeFriday: WorkingScheduleEndTimeFriday,
                UsagePeriodStartDate: WorkingScheduleUsagePeriodStartDate,
                UsagePeriodEndDate: WorkingScheduleUsagePeriodEndDate,
            })
            .then(() => {
                return api.getAllEmployees.employeeQueriesGetAllEmployees()


            })
            .then(r => {
                setEmployees(r);
            })
        setEditEmployeeForm(false);
        setEditedUsername("");
        setEditedPassword("");
        setIdOfUserToEdit("");
            setWorkingScheduleStartTimeMonday("");
            setWorkingScheduleEndTimeMonday("");
            setWorkingScheduleStartTimeTuesday("");
            setWorkingScheduleEndTimeTuesday("");
            setWorkingScheduleStartTimeWednesday("");
            setWorkingScheduleEndTimeWednesday("");
            setWorkingScheduleStartTimeThursday("");
            setWorkingScheduleEndTimeThursday("");
            setWorkingScheduleStartTimeFriday("");
            setWorkingScheduleEndTimeFriday("");
            setWorkingScheduleUsagePeriodStartDate("");
            setWorkingScheduleUsagePeriodEndDate("");
    } catch (error){
            console.log(error)
        }}


    const handleEditAdmin = () => {
        if (!editedUsername.trim() || !editedPassword.trim()) {
            alert("Please enter both username and password");
            return;
        }
        api.editAdmin.adminQueriesEditAdmin({
            adminId: IdOfUserToEdit,
            newUsername: editedUsername,
            newPassword: editedPassword
        })
            .then(() => {
                return api.getAllAdmins.adminQueriesGetAllAdmins()


            })
            .then(r => {
                setAdmins(r);
            })
        setEditAdminForm(false);
        setEditedUsername("");
        setEditedPassword("");
        setIdOfUserToEdit("");

    }


    const handleEditAccountant = () => {
        if (!editedUsername.trim() || !editedPassword.trim()) {
            alert("Please enter both username and password");
            return;
        }
        
        api.editAccountant.accountantQueriesEditAccountant({
            accountantId: IdOfUserToEdit,
            newUsername: editedUsername,
            newPassword: editedPassword
        })
            .then(() => {
                return api.getAllAccountants.accountantQueriesGetAllAccountants()


            })
            .then(r => {
                setAccountants(r);
            })
        setEditAccountantForm(false);
        setEditedUsername("");
        setEditedPassword("");
        setIdOfUserToEdit("");

    }


    const validateWorkingScheduleTimes = () => {
        if (WorkingScheduleEndTimeMonday <= WorkingScheduleStartTimeMonday) {
            alert("End time must come after start time on Monday");
            return false;
        }

        if (WorkingScheduleEndTimeTuesday <= WorkingScheduleStartTimeTuesday) {
            alert("End time must come after start time on Tuesday");
            return false;
        }

        if (WorkingScheduleEndTimeWednesday <= WorkingScheduleStartTimeWednesday) {
            alert("End time must come after start time on Wednesday");
            return false;
        }

        if (WorkingScheduleEndTimeThursday <= WorkingScheduleStartTimeThursday) {
            alert("End time must come after start time on Thursday");
            return false;
        }

        if (WorkingScheduleEndTimeFriday <= WorkingScheduleStartTimeFriday) {
            alert("End time must come after start time on Friday");
            return false;
        }

        return true;
    };
    
    return (
        <>
            <div className="PageContent">
            {createNewEmployeeForm && (
                <div className="ModalOverlay">
                    <div className="RegisterPopUpEmployee">
                        <div className="WorkingScheduleDiv">
                            <div className="RegisterEmployeeHeader">
                        <h1 className="">Register employee</h1>
                            
                        <label className="">Fill in the values to create a new employee</label>
                            </div>

                        <div className="FormField">
                        <label className="">Username</label>
                        <input className="FullInputField" value={usernameToCreate} onChange={(e) => setUsernameToCreate(e.target.value)}/>
                        </div>

                        <div className="FormField">
                        <label className="">Password</label>
                        <input className="FullInputField" type="password" value={passwordToCreate} onChange={(e) => setPasswordToCreate(e.target.value)}/>
                        </div>

                        <h2 className="">Working schedule</h2>


                            <select className="DropDownMenuSystemSettingsPage" value={SelectedParameter} onChange={(e) => setSelectedParameter(e.target.value)}>
                                <option value="">Choose day to edit working schedule</option>
                                <option value="Monday">Monday</option>
                                <option value="Tuesday">Tuesday</option>
                                <option value="Wednesday">Wednesday</option>
                                <option value="Thursday">Thursday</option>
                                <option value="Friday">Friday</option>
                            </select>



                            {SelectedParameter == "Monday" && (
                                <div>
                                    <label className="">Monday working hours</label>

                                    <div className="WorkingScheduleContainer">
                                        <div className="WorkingScheduleField">
                                            <label className="">From</label>
                                            <input className="InputField" type="time" value={WorkingScheduleStartTimeMonday} onChange={(e) => setWorkingScheduleStartTimeMonday(e.target.value)} placeholder="08:00"></input>
                                        </div>

                                        <div className="WorkingScheduleField">
                                            <label className="">To</label>
                                            <input className="InputField" type="time" value={WorkingScheduleEndTimeMonday} onChange={(e) => setWorkingScheduleEndTimeMonday(e.target.value)} placeholder="15:00"></input>
                                        </div>
                                    </div>

                                </div>
                            )}



                            {SelectedParameter == "Tuesday" && (
                                <div>
                                    <label className="">Tuesday working hours</label>

                                    <div className="WorkingScheduleContainer">
                                        <div className="WorkingScheduleField">
                                            <label className="">From</label>
                                            <input className="InputField" type="time" value={WorkingScheduleStartTimeTuesday} onChange={(e) => setWorkingScheduleStartTimeTuesday(e.target.value)} placeholder="08:00"></input>
                                        </div>

                                        <div className="WorkingScheduleField">
                                            <label className="">To</label>
                                            <input className="InputField" type="time" value={WorkingScheduleEndTimeTuesday} onChange={(e) => setWorkingScheduleEndTimeTuesday(e.target.value)} placeholder="15:00"></input>
                                        </div>
                                    </div>

                                </div>
                            )}

                            {SelectedParameter == "Wednesday" && (
                                <div>
                                    <label className="">Wednesday working hours</label>

                                    <div className="WorkingScheduleContainer">
                                        <div className="WorkingScheduleField">
                                            <label className="">From</label>
                                            <input className="InputField" type="time" value={WorkingScheduleStartTimeWednesday} onChange={(e) => setWorkingScheduleStartTimeWednesday(e.target.value)} placeholder="08:00"></input>
                                        </div>

                                        <div className="WorkingScheduleField">
                                            <label className="">To</label>
                                            <input className="InputField" type="time" value={WorkingScheduleEndTimeWednesday} onChange={(e) => setWorkingScheduleEndTimeWednesday(e.target.value)} placeholder="15:00"></input>
                                        </div>
                                    </div>

                                </div>
                            )}


                            {SelectedParameter == "Thursday" && (
                                <div>
                                    <label className="">Thursday working hours</label>

                                    <div className="WorkingScheduleContainer">
                                        <div className="WorkingScheduleField">
                                            <label className="">From</label>
                                            <input className="InputField" type="time" value={WorkingScheduleStartTimeThursday} onChange={(e) => setWorkingScheduleStartTimeThursday(e.target.value)} placeholder="08:00"></input>
                                        </div>

                                        <div className="WorkingScheduleField">
                                            <label className="">To</label>
                                            <input className="InputField" type="time" value={WorkingScheduleEndTimeThursday} onChange={(e) => setWorkingScheduleEndTimeThursday(e.target.value)} placeholder="15:00"></input>
                                        </div>
                                    </div>

                                </div>
                            )}


                            {SelectedParameter == "Friday" && (
                                <div>
                                    <label className="">Friday working hours</label>

                                    <div className="WorkingScheduleContainer">
                                        <div className="WorkingScheduleField">
                                            <label className="">From</label>
                                            <input className="InputField" type="time" value={WorkingScheduleStartTimeFriday} onChange={(e) => setWorkingScheduleStartTimeFriday(e.target.value)} placeholder="08:00"></input>
                                        </div>

                                        <div className="WorkingScheduleField">
                                            <label className="">To</label>
                                            <input className="InputField" type="time" value={WorkingScheduleEndTimeFriday} onChange={(e) => setWorkingScheduleEndTimeFriday(e.target.value)} placeholder="15:00"></input>
                                        </div>
                                    </div>

                                </div>
                            )}


                            <div className="DateFieldSystemSettingsPage">
                                <p>Working schedule usage period start date</p>
                                <input className="SystemSettingsInputField" value={WorkingScheduleUsagePeriodStartDate ?? ""} min={minDate} type="date" onChange={(e) => setWorkingScheduleUsagePeriodStartDate(e.target.value)}/>
                            </div>


                            <div className="DateFieldSystemSettingsPage">
                                <p>Working schedule usage period end date</p>
                                <input className="SystemSettingsInputField" value={WorkingScheduleUsagePeriodEndDate} min={minDate} type="date" onChange={(e) => setWorkingScheduleUsagePeriodEndDate(e.target.value)}/>
                            </div>

                        

                        <button onClick={handleRegisterEmployee} className="ButtonRegisterEmployee">Register Employee</button>
                    </div>
                    </div>
                </div>
            )
            }

            {createNewAdminForm && (
                <div className="ModalOverlay">
                    <div className="RegisterPopUp">
                        <div className="RegisterEmployeeHeader">

                        <h1 className="">Register Admin</h1>
                        <label className="">Fill in the values to create a new Admin</label>
                        </div>
                            
                        
                        <label className="">Username</label>
                        <input className="FullInputField" value={usernameToCreate} onChange={(e) => setUsernameToCreate(e.target.value)}/>
                        
                        <label className="">Password</label>
                        <input className="FullInputField" type="password" value={passwordToCreate} onChange={(e) => setPasswordToCreate(e.target.value)}/>
                        

                        <button onClick={handleRegisterAdmin} className="ButtonRegisterEmployee">Register Admin</button>
                    </div>
                </div>
            )
            }


            {createNewAccountantForm && (
                <div className="ModalOverlay">
                    <div className="RegisterPopUp">
                        <div className="RegisterEmployeeHeader">

                        <h1 className="">Register Accountant</h1>
                        <label className="" >Fill in the values to create a new Accountant</label>
                        </div>
                        
                        <label className="">Username</label>
                        <input className="FullInputField" value={usernameToCreate} onChange={(e) => setUsernameToCreate(e.target.value)}/>
                        
                        
                        <label className="">Password</label>
                        <input className="FullInputField" type="password" value={passwordToCreate} onChange={(e) => setPasswordToCreate(e.target.value)}/>

                        <button onClick={handleRegisterAccountant} className="ButtonRegisterEmployee">Register Accountant</button>
                    </div>
                </div>
            )
            }
            

            {editEmployeeForm && (
                <div className="ModalOverlay">
                    <div className="RegisterPopUp">
                        <div className="WorkingScheduleDiv">
                        <div className="RegisterEmployeeHeader">
                        <h1 className="">Edit user</h1>
                        <label className="">Fill in the values to edit the user</label>
                        </div>

                        <div className="FormField">
                        <label className="">New Username</label>
                        <input className="FullInputField" value={editedUsername} onChange={(e) => setEditedUsername(e.target.value)}/>
                        </div>

                        <div className="FormField">
                        <label className="">New Password</label>
                        <input className="FullInputField" type="password" value={editedPassword} onChange={(e) => setEditedPassword(e.target.value)}/>
                        </div>

                            <h2 className="">Working schedule</h2>


                            <select className="DropDownMenuSystemSettingsPage" value={SelectedParameter} onChange={(e) => setSelectedParameter(e.target.value)}>
                                <option value="">Choose day to edit working schedule</option>
                                <option value="Monday">Monday</option>
                                <option value="Tuesday">Tuesday</option>
                                <option value="Wednesday">Wednesday</option>
                                <option value="Thursday">Thursday</option>
                                <option value="Friday">Friday</option>
                            </select>



                            {SelectedParameter == "Monday" && (
                                <div>
                                    <label className="">Monday working hours</label>

                                    <div className="WorkingScheduleContainer">
                                        <div className="WorkingScheduleField">
                                            <label className="">From</label>
                                            <input className="InputField" type="time" value={WorkingScheduleStartTimeMonday} onChange={(e) => setWorkingScheduleStartTimeMonday(e.target.value)} placeholder="08:00"></input>
                                        </div>

                                        <div className="WorkingScheduleField">
                                            <label className="">To</label>
                                            <input className="InputField" type="time" value={WorkingScheduleEndTimeMonday} onChange={(e) => setWorkingScheduleEndTimeMonday(e.target.value)} placeholder="15:00"></input>
                                        </div>
                                    </div>

                                </div>
                            )}



                            {SelectedParameter == "Tuesday" && (
                                <div>
                                    <label className="">Tuesday working hours</label>

                                    <div className="WorkingScheduleContainer">
                                        <div className="WorkingScheduleField">
                                            <label className="">From</label>
                                            <input className="InputField" type="time" value={WorkingScheduleStartTimeTuesday} onChange={(e) => setWorkingScheduleStartTimeTuesday(e.target.value)} placeholder="08:00"></input>
                                        </div>

                                        <div className="WorkingScheduleField">
                                            <label className="">To</label>
                                            <input className="InputField" type="time" value={WorkingScheduleEndTimeTuesday} onChange={(e) => setWorkingScheduleEndTimeTuesday(e.target.value)} placeholder="15:00"></input>
                                        </div>
                                    </div>

                                </div>
                            )}

                            {SelectedParameter == "Wednesday" && (
                                <div>
                                    <label className="">Wednesday working hours</label>

                                    <div className="WorkingScheduleContainer">
                                        <div className="WorkingScheduleField">
                                            <label className="">From</label>
                                            <input className="InputField" type="time" value={WorkingScheduleStartTimeWednesday} onChange={(e) => setWorkingScheduleStartTimeWednesday(e.target.value)} placeholder="08:00"></input>
                                        </div>

                                        <div className="WorkingScheduleField">
                                            <label className="">To</label>
                                            <input className="InputField" type="time" value={WorkingScheduleEndTimeWednesday} onChange={(e) => setWorkingScheduleEndTimeWednesday(e.target.value)} placeholder="15:00"></input>
                                        </div>
                                    </div>

                                </div>
                            )}


                            {SelectedParameter == "Thursday" && (
                                <div>
                                    <label className="">Thursday working hours</label>

                                    <div className="WorkingScheduleContainer">
                                        <div className="WorkingScheduleField">
                                            <label className="">From</label>
                                            <input className="InputField" type="time" value={WorkingScheduleStartTimeThursday} onChange={(e) => setWorkingScheduleStartTimeThursday(e.target.value)} placeholder="08:00"></input>
                                        </div>

                                        <div className="WorkingScheduleField">
                                            <label className="">To</label>
                                            <input className="InputField" type="time" value={WorkingScheduleEndTimeThursday} onChange={(e) => setWorkingScheduleEndTimeThursday(e.target.value)} placeholder="15:00"></input>
                                        </div>
                                    </div>

                                </div>
                            )}


                            {SelectedParameter == "Friday" && (
                                <div>
                                    <label className="">Friday working hours</label>

                                    <div className="WorkingScheduleContainer">
                                        <div className="WorkingScheduleField">
                                            <label className="">From</label>
                                            <input className="InputField" type="time" value={WorkingScheduleStartTimeFriday} onChange={(e) => setWorkingScheduleStartTimeFriday(e.target.value)} placeholder="08:00"></input>
                                        </div>

                                        <div className="WorkingScheduleField">
                                            <label className="">To</label>
                                            <input className="InputField" type="time" value={WorkingScheduleEndTimeFriday} onChange={(e) => setWorkingScheduleEndTimeFriday(e.target.value)} placeholder="15:00"></input>
                                        </div>
                                    </div>

                                </div>
                            )}


                            <div className="DateFieldSystemSettingsPage">
                                <p>Usage period start date</p>
                                <input className="SystemSettingsInputField" value={WorkingScheduleUsagePeriodStartDate ?? ""} min={minDate} type="date" onChange={(e) => setWorkingScheduleUsagePeriodStartDate(e.target.value)}/>
                            </div>


                            <div className="DateFieldSystemSettingsPage">
                                <p>Usage period end date</p>
                                <input className="SystemSettingsInputField" value={WorkingScheduleUsagePeriodEndDate} min={minDate} type="date" onChange={(e) => setWorkingScheduleUsagePeriodEndDate(e.target.value)}/>
                            </div>
                            
                            
                            <button onClick={handleEditEmployee} className="ButtonRegisterEmployee">Edit user</button>
                    </div>
                    </div>
                </div>
            )
            }


            {editAdminForm && (
                <div className="ModalOverlay">
                    <div className="RegisterPopUp">

                        <div className="RegisterEmployeeHeader">
                        <h1 className="">Edit Admin</h1>
                        <label className="" >Fill in the values to edit the Admin</label>
                        </div>
                        
                        <label className="">Username</label>
                        <input className="FullInputField" value={editedUsername} onChange={(e) => setEditedUsername(e.target.value)}/>
                        
                        
                        <label className="">Password</label>
                        <input className="FullInputField" type="password" value={editedPassword} onChange={(e) => setEditedPassword(e.target.value)}/>
                       

                        <button onClick={handleEditAdmin} className="ButtonRegisterEmployee">Edit Admin</button>
                    </div>
                </div>
            )
            }


            {editAccountantForm && (
                <div className="ModalOverlay">
                    <div className="RegisterPopUp">

                        <div className="RegisterEmployeeHeader">
                        <h1 className="">Edit Accountant</h1>
                        <label className="" >Fill in the values to edit the Accountant</label>
                        </div>

                        <label className="">Username</label>
                        <input className="FullInputField" value={editedUsername} onChange={(e) => setEditedUsername(e.target.value)}/>
                        
                        
                        <label className="">Password</label>
                        <input className="FullInputField" type="password" value={editedPassword} onChange={(e) => setEditedPassword(e.target.value)}/>
                       

                        <button onClick={handleEditAccountant} className="ButtonRegisterEmployee">Edit Accountant</button>
                    </div>
                </div>
            )
            }


            <h1>Admin page - Welcome back {useAuth().username}</h1>

            <div className="UsersTableDesign">
                <h2 className="TableHeader">Manage employees</h2>
                <button className="AddUser" onClick={() => setCreateNewEmployeeForm(true)}>Create a new employee</button>

                <table className="Table">
                    <thead>
                    <th className="UsersTableDesignTh">
                        Username
                    </th>
                    <th className="UsersTableDesignTh">
                        Role
                    </th>
                    <th className="UsersTableDesignTh">
                        Email
                    </th>
                    <th className="UsersTableDesignTh">
                        Edit user

                    </th>

                    <th className="UsersTableDesignTh">
                        Delete user
                    </th>

                    </thead>

                    {employee.map((e) => (

                        <tbody>
                        <tr>
                            <td className="UsersTableDesignTh">{e.name}</td>
                            <td className="UsersTableDesignTh">User</td>
                            <td className="UsersTableDesignTh">{e.email}</td>
                            <td className="UsersTableDesignTh">
                                <button className="EditUserButton" onClick={() => {
                                    setEditEmployeeForm(true)
                                    setIdOfUserToEdit(e.id)
                                }}>Edit</button>
                            </td>
                            <td className="UsersTableDesignTh">
                                <button className="DeleteUserButton" onClick={() => {
                                    api.deleteEmployee.employeeQueriesDeleteEmployee({
                                        employeeId: e.id,
                                    })
                                        .then(() => {
                                            api.getAllEmployees.employeeQueriesGetAllEmployees()
                                                .then(r => {
                                                    setEmployees(r);
                                                })
                                        })
                                }}>Delete</button>
                            </td>
                        </tr>

                        </tbody>
                    ))}
                </table>

            </div>








            <div className="UsersTableDesign">
                <h2 className="TableHeader">Manage Admins</h2>

                <button className="AddUser" onClick={() => setCreateNewAdminForm(true)}>Create a new admin</button>
                <table className="Table">
                    <thead>
                    <th className="UsersTableDesignTh">
                        Username
                    </th>
                    <th className="UsersTableDesignTh">
                        Role
                    </th>
                    <th className="UsersTableDesignTh">
                        Email
                    </th>
                    <th className="UsersTableDesignTh">
                        Edit user

                    </th>

                    <th className="UsersTableDesignTh">
                        Delete user
                    </th>

                    </thead>


                    {admin.map((a) => (

                        <tbody>
                        <tr>
                            <td className="UsersTableDesignTh">{a.name}</td>
                            <td className="UsersTableDesignTh">Admin</td>
                            <td className="UsersTableDesignTh">{a.email}</td>
                            <td className="UsersTableDesignTh">
                                <button className="EditUserButton" onClick={() => {
                                    setEditAdminForm(true)
                                    setIdOfUserToEdit(a.id)

                                }}>Edit</button>
                            </td>
                            <td className="UsersTableDesignTh">
                                <button className="DeleteUserButton" onClick={() => {
                                    api.deleteAdmin.adminQueriesDeleteAdmin({
                                        adminId: a.id
                                    })
                                        .then(() => {
                                            api.getAllAdmins.adminQueriesGetAllAdmins()
                                                .then(r => {
                                                    setAdmins(r);
                                                })
                                        })
                                }
                                }>Delete</button>
                            </td>
                        </tr>
                        </tbody>
                    ))}
                </table>
            </div>



            <div className="UsersTableDesign">
                <h2 className="TableHeader">Manage Accountants</h2>

                <button className="AddUser" onClick={() => setCreateNewAccountantForm(true)}>Create a new accountant</button>
                <table className="Table">
                    <thead>
                    <th className="UsersTableDesignTh">
                        Username
                    </th>
                    <th className="UsersTableDesignTh">
                        Role
                    </th>
                    <th className="UsersTableDesignTh">
                        Email
                    </th>
                    <th className="UsersTableDesignTh">
                        Edit user

                    </th>

                    <th className="UsersTableDesignTh">
                        Delete user
                    </th>

                    </thead>


                    {accountant.map((ac) => (

                        <tbody>
                        <tr>
                            <td className="UsersTableDesignTh">{ac.name}</td>
                            <td className="UsersTableDesignTh">Accountant</td>
                            <td className="UsersTableDesignTh">{ac.email}</td>
                            <td className="UsersTableDesignTh">
                                <button className="EditUserButton" onClick={() => {
                                    setEditAccountantForm(true)
                                    setIdOfUserToEdit(ac.id)

                                }}>Edit</button>
                            </td>
                            <td className="UsersTableDesignTh">
                                <button className="DeleteUserButton" onClick={() => {
                                    api.deleteAccountant.accountantQueriesDeleteAccountant({
                                        accountantId: ac.id
                                    })
                                        .then(() => {
                                            api.getAllAccountants.accountantQueriesGetAllAccountants()
                                                .then(r => {
                                                    setAccountants(r);
                                                })
                                        })
                                }
                                }>Delete</button>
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
