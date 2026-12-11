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
                navigate("/accountantpage");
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
                <h1>Login</h1>
                <label>Log in with your credentials to access Business Esbjerg</label>

                <br/>
                <br/>
                <label className="AlignTextToLeft">Username</label>
                <input className="InputFieldLoginPage" value={username} onChange={(e) => setUsername(e.target.value)} required/>
                <br/>
                <br/>
                <label className="AlignTextToLeft">Password</label>
                <input className="InputFieldLoginPage" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required/>
                <br/>
                <br/>

                <button type="submit" className="ButtonLoginPage">Log in</button>
            </form>
        </>
    )
}