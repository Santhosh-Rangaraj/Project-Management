import { createContext, useState,Dispatch } from "react";


export const TeamContext = createContext({
  team: [],
  setTeam: () => {},
});

export const TeamProvider = ({ children }) => {
    const [team, setTeam] = useState([]);
    return (
        <TeamContext.Provider value={{ team, setTeam }}>
            {children}
        </TeamContext.Provider>
    );
}