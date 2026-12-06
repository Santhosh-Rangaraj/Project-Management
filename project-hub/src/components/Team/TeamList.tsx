import { useState } from "react";
import { useContext } from "react";
import { TeamContext } from "../../context/TeamContext";
import { useForm } from "react-hook-form";
import ReusableTable from "../common/Reuseable_Table";


const TeamList = ({teamData, onEdit, onDelete}:{teamData: any[], onEdit: (data: any) => void, onDelete: (data: any) => void}) => {

    const tableHeaders = [
        { key: "name", label: "Name" },
        { key: "email", label: "Email" },
        { key: "role", label: "Role" },
        { key: "status", label: "Status" },
        { key: "department", label: "Department" },
        { key: "location", label: "Phone" },
    ];

    return(
        <div>
            <ReusableTable data={teamData} tableHeaders={tableHeaders} onEdited={onEdit} onDeleted={onDelete} />
       </div>
    )
}

export default TeamList;