import {useEffect, useState} from "react";
import {api} from "@/api/Api.ts"
import type {Admin, Employee, Accountant} from "@/api/Api.ts";
import "./index.css";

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
    
    const [WorkingScheduleStartTime, setWorkingScheduleStartTime] = useState("");
    const [WorkingScheduleEndTime, setWorkingScheduleEndTime] = useState("");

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
        try {
            const newEmployee = await api.postEmployee.employeeQueriesPostEmployee({
                Name: usernameToCreate,
                Password: passwordToCreate,
            })

            await api.postWorkingSchedule.workingScheduleQueriesPostWorkingSchedule({
                UserId: (await newEmployee).id,
                StartTime: WorkingScheduleStartTime,
                EndTime: WorkingScheduleEndTime,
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
            setWorkingScheduleStartTime("");
            setWorkingScheduleEndTime("");
        
    } catch (error){
            console.log(error)
        }}


    const handleRegisterAdmin = () => {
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
        try {
        const newEmployee = api.editEmployee.employeeQueriesEditEmployee({
            employeeId: IdOfUserToEdit,
            newUsername: editedUsername,
            newPassword: editedPassword,
        })
            await api.postWorkingSchedule.workingScheduleQueriesPostWorkingSchedule({
                UserId: (await newEmployee).id,
                StartTime: WorkingScheduleStartTime,
                EndTime: WorkingScheduleEndTime,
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
        setWorkingScheduleStartTime("");
        setWorkingScheduleEndTime("");
    } catch (error){
            console.log(error)
        }}


    const handleEditAdmin = () => {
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


    return (
        <>
            <div className="PageContent">
            {createNewEmployeeForm && (
                <div className="ModalOverlay">
                    <div className="RegisterPopUp">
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
                        <label className="">Monday-Friday working hours</label>
                        
                        <div className="WorkingScheduleContainer">
                        <div className="WorkingScheduleField">
                        <label className="">From</label>
                        <input className="InputField" type="time" value={WorkingScheduleStartTime} onChange={(e) => setWorkingScheduleStartTime(e.target.value)} placeholder="08:00"></input>
                        </div>

                        <div className="WorkingScheduleField">
                        <label className="">To</label>
                        <input className="InputField" type="time" value={WorkingScheduleEndTime} onChange={(e) => setWorkingScheduleEndTime(e.target.value)} placeholder="15:00"></input>
                        </div>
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
                        <br/>
                        <h1 className="AlignTextToLeft">Register Admin</h1>
                        <label className="AlignTextToLeft" >Fill in the values to create a new Admin</label>

                        <br/>
                        <label className="AlignTextToLeft">Username</label>
                        <input className="InputField" value={usernameToCreate} onChange={(e) => setUsernameToCreate(e.target.value)}/>
                        <br/>
                        <br/>
                        <label className="AlignTextToLeft">Password</label>
                        <input className="InputField" type="password" value={passwordToCreate} onChange={(e) => setPasswordToCreate(e.target.value)}/>
                        <br/>
                        <br/>
                        <br/>

                        <button onClick={handleRegisterAdmin} className="Button">Register Admin</button>
                    </div>
                </div>
            )
            }


            {createNewAccountantForm && (
                <div className="ModalOverlay">
                    <div className="RegisterPopUp">
                        <br/>
                        <h1 className="AlignTextToLeft">Register Accountant</h1>
                        <label className="AlignTextToLeft" >Fill in the values to create a new Accountant</label>

                        <br/>
                        <label className="AlignTextToLeft">Username</label>
                        <input className="InputField" value={usernameToCreate} onChange={(e) => setUsernameToCreate(e.target.value)}/>
                        <br/>
                        <br/>
                        <label className="AlignTextToLeft">Password</label>
                        <input className="InputField" type="password" value={passwordToCreate} onChange={(e) => setPasswordToCreate(e.target.value)}/>
                        <br/>
                        <br/>
                        <br/>

                        <button onClick={handleRegisterAccountant} className="Button">Register Accountant</button>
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

                            <h2 className="">New Working schedule</h2>
                            <label className="">Monday-Friday working hours</label>

                            <div className="WorkingScheduleContainer">
                                <div className="WorkingScheduleField">
                                    <label className="">From</label>
                                    <input className="InputField" type="time" value={WorkingScheduleStartTime} onChange={(e) => setWorkingScheduleStartTime(e.target.value)} placeholder="08:00"></input>
                                </div>

                                <div className="WorkingScheduleField">
                                    <label className="">To</label>
                                    <input className="InputField" type="time" value={WorkingScheduleEndTime} onChange={(e) => setWorkingScheduleEndTime(e.target.value)} placeholder="15:00"></input>
                                </div>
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
                        <br/>
                        <h1 className="AlignTextToLeft">Edit Admin</h1>
                        <label className="AlignTextToLeft" >Fill in the values to edit the Admin</label>

                        <br/>
                        <label className="AlignTextToLeft">Username</label>
                        <input className="InputField" value={editedUsername} onChange={(e) => setEditedUsername(e.target.value)}/>
                        <br/>
                        <br/>
                        <label className="AlignTextToLeft">Password</label>
                        <input className="InputField" type="password" value={editedPassword} onChange={(e) => setEditedPassword(e.target.value)}/>
                        <br/>
                        <br/>
                        <br/>

                        <button onClick={handleEditAdmin} className="Button">Edit Admin</button>
                    </div>
                </div>
            )
            }


            {editAccountantForm && (
                <div className="ModalOverlay">
                    <div className="RegisterPopUp">
                        <br/>
                        <h1 className="AlignTextToLeft">Edit Accountant</h1>
                        <label className="AlignTextToLeft" >Fill in the values to edit the Accountant</label>

                        <br/>
                        <label className="AlignTextToLeft">Username</label>
                        <input className="InputField" value={editedUsername} onChange={(e) => setEditedUsername(e.target.value)}/>
                        <br/>
                        <br/>
                        <label className="AlignTextToLeft">Password</label>
                        <input className="InputField" type="password" value={editedPassword} onChange={(e) => setEditedPassword(e.target.value)}/>
                        <br/>
                        <br/>
                        <br/>

                        <button onClick={handleEditAccountant} className="Button">Edit Accountant</button>
                    </div>
                </div>
            )
            }


            <h2>Admin page</h2>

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
