import { PanelLeft,Bell,Sun } from 'lucide-react';
import '../../styles/TopNavbar.css'
import {useNavigate} from "react-router-dom";



const TopNavbar=()=>{
    const navigate=useNavigate();
    return (
    
        <header className="top-navbar">
            <PanelLeft size={25} />
            <input type="text" placeholder="Search..." className="search-input" />
            <div className="left-section">
                <Bell size={25} onClick={() => navigate('/notification')} />
                <Sun size={25}  />
            </div>
        </header>
        
    )
}

export default TopNavbar;