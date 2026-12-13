import {useState} from "react";
import {useNavigate} from "react-router-dom";
import type {LoginRequest} from "@/api/Api.ts";
import {useAuth} from "@/AuthProvider.tsx";

export function LoginPage(){


    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const {login} = useAuth();

    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const credentials: LoginRequest = {
            username: username,
            password: password
        }
        try {
            const role = await login(credentials);

            if (role === "Employee") {
                navigate("/requestholiday");
            }
            else if (role === "Accountant"){
                navigate("/managerequests");
            }
            else if (role === "Admin") {
                navigate("/adminpage");
            }
            

        }
        catch (error) {
            console.log(error);
            alert("Incorrect credentials");
        }


    }
    return (
        <>
            <form className="LoginPage" onSubmit={handleLogin}>
                <div className="LoginHeader">
                <h1>Login</h1>
                <label>Log in with your credentials to access Business Esbjerg</label>
                </div>

               <div className="LoginPageFormField">
                <label htmlFor="username">Username</label>
                <input id="username" className="FullInputField" value={username} onChange={(e) => setUsername(e.target.value)} required/>
               </div>

                <div className="LoginPageFormField">
                <label htmlFor="password">Password</label>
                <input id="password" className="FullInputField" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required/>
                </div>

                <button type="submit" className="ButtonLoginPage">Log in</button>
            </form>
        </>
    )
}