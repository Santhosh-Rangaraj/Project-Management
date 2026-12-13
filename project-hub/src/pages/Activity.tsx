import React from "react";
import {useState,useContext} from "react";
import {ActivityContext} from "@/context/ActivityContext";
import{ Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import {Input} from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";


const cardTitle= ['Today', 'Yesterday', 'Older'];


const Activity=()=>{
    const { activities } = useContext(ActivityContext);

    const currentDate = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'numeric', day: 'numeric' });

    const Today = activities.filter((activity:any) => activity.createdAt === currentDate);
    const Yesterday = activities.filter((activity:any) => {
        const yesterdayDate = new Date();
        yesterdayDate.setDate(yesterdayDate.getDate() - 1);
        const formattedYesterday = yesterdayDate.toLocaleDateString('en-US', { year: 'numeric', month: 'numeric', day: 'numeric' });
        return activity.createdAt === formattedYesterday;
    });

    const Older = activities.filter((activity:any) => {
        const yesterdayDate = new Date();
        yesterdayDate.setDate(yesterdayDate.getDate() - 1);
        const formattedYesterday = yesterdayDate.toLocaleDateString('en-US', { year: 'numeric', month: 'numeric', day: 'numeric' });
        const activityDate = new Date(activity.createdAt);
        return activityDate < new Date(formattedYesterday);
    });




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
            { cardTitle.map((title)=>(
            <Card className="mb-4" key={title}>
                <CardHeader>
                    <CardTitle>{title}</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex justify-between items-center">
                    <p>{title === 'Today' ? Today.length : title === 'Yesterday' ? Yesterday.length : Older.length} activities</p>
                      <Badge variant="secondary" className="px-2 py-2 mb-2 text-sm font-semibold">
          hello
          </Badge>
                    <p>{new Date(new Date().toLocaleDateString()).getTime()}</p>
                    </div>
                </CardContent>
            </Card>
))}
        </div>
      </div>
      </>
    )
}

export default Activity;