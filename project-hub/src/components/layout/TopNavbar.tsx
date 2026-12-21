import { PanelLeft,Bell,Sun } from 'lucide-react';
import '../../styles/TopNavbar.css'
import {useNavigate} from "react-router-dom";
import { Badge } from "@/components/ui/badge"




const TopNavbar=()=>{
    const navigate=useNavigate();
    return (
    
        <header className="top-navbar">
            <PanelLeft size={25} />
            <input type="text" placeholder="Search..." className="search-input" />
            <div className="left-section">
    <button className="notification-button relative" onClick={()=>navigate('/notification')}>
    <Bell className="text-muted-foreground" size={25} />
    <Badge variant="destructive" className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5  text-xs">
        5
    </Badge>
</button>
                <Sun size={25}  />
            </div>
        </header>
        
    )
}

export default TopNavbar;