import React from "react";
import {useState,useContext} from "react";
import {ActivityContext} from "@/context/ActivityContext";
import{ Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import ReusableTable from "../components/common/Reuseable_Table";
import {Input} from "@/components/ui/input";


const Activity=()=>{
    const { activities } = useContext(ActivityContext);
    console.log('activities: ', activities);


    return(
      <>
      <div className="p-4">
        <div>
            <h1>Activity</h1>
            <p className="mt-1 text-gray-600">View all activities performed by users</p>
        </div>
        <div className="flex justify-between items-center m-4">
            <Input placeholder="Search activities..." />
            <Select>
                <SelectTrigger className="w-64 h-12 p-5 rounded-lg border-2">
                    <SelectValue placeholder="Filter by Category" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        <SelectLabel>Member</SelectLabel>
                        <SelectItem value="all">All Members</SelectItem>
                        <SelectItem value="arun">Arun</SelectItem>
                        <SelectItem value="deepak">Deepak</SelectItem>
                    </SelectGroup>
                </SelectContent>
            </Select>
        </div>
        <div>
        <ReusableTable data={activities} tableHeaders={[
            { key: "category", label: "Category" },
            { key: "action", label: "Action" },
        ]}
        onEdited={(item)=>console.log('Edited: ', item)}
        onDeleted={(id)=>console.log('Deleted: ', id)} 
        />
        </div>
      </div>
      </>
    )
}

export default Activity;