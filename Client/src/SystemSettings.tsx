import {useState} from "react";

export function SystemSettings(){
    const [systemSettings, setSystemSettings] = useState<SystemSetting>
    return (
        <>
            <div className="PageContent">
            <h1>Hello</h1>
                
                <div className="SystemSettingsDiv">
                    <h2>Manage system settings</h2>
                    <h2></h2>
                    
                    
                </div>
            </div>
        </>
    )
}