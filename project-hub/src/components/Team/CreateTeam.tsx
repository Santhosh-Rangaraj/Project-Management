import React from 'react';
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import {TeamContext} from "@/context/TeamContext";
import { useContext } from 'react';
import { useForm } from "react-hook-form"
import { useEffect } from 'react';
import {ActivityContext} from "@/context/ActivityContext";


const createTeam=({onUpdate,editTeam}:{editTeam?: any,onUpdate: (data: any) => void})=>{
  const { logActivities } = useContext(ActivityContext);

    const {team, setTeam}=useContext(TeamContext);
    const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm()
console.log(editTeam);

useEffect(() => {
    if (editTeam) {
      reset({
        name: editTeam.name,
        email: editTeam.email,
        role: editTeam.role,
        status: editTeam.status,
        department: editTeam.department,
        location: editTeam.location,
      });
    }
},[editTeam, reset]);



  const onSubmit = (data: any) => {
    if (editTeam) {
        const updatedMember = {
            name: data.name,
            email: data.email,
            role: data.role,
            status: data.status,
            department: data.department,
            location: data.location,
            id: editTeam.id
        };
        onUpdate(updatedMember);
    }
    else{
    const newMember = {
      id:crypto.randomUUID(),
      name: data.name,
      email: data.email,
      role: data.role,
      status: data.status,
      department: data.department,
      location: data.location,
    };
    setTeam((prevTeam: any) => [...prevTeam, newMember]);
    logActivities({
      category: "team",
      action: "created",
      target: newMember.name,
      actor: "User",
    });
    onUpdate(newMember);
    reset();
  }
}



    return(
        <div>
          <form onSubmit={handleSubmit(onSubmit)}>
            <FieldGroup>
                <FieldGroup className="flex flex-row gap-4">
                <Field>
                <FieldLabel htmlFor="name">Name</FieldLabel>
                <input type="text" id="name" name="name" className="border-2 rounded p-2 w-full" {...register("name", { required: true })} />
                </Field>
                <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <input type="email" id="email" className="border-2 rounded p-2 w-full" {...register("email", { required: true })} />
                </Field>
                </FieldGroup>
                <FieldGroup className="flex flex-row gap-4">
                <Field>
                <FieldLabel htmlFor="role">Role</FieldLabel>
                <select id="role" className="border-2 rounded p-2 w-full" {...register("role", { required: true })}>
                    <option value="member">Member</option>
                    <option value="admin">Admin</option>
                </select>
                </Field>
                <Field>
                <FieldLabel htmlFor="status">Status</FieldLabel>
                <select id="status"  className="border-2 rounded p-2 w-full" {...register("status", { required: true })}>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                </select>
                </Field>
                </FieldGroup>
                <FieldGroup className="flex flex-row gap-4">
                <Field>
                <FieldLabel htmlFor="department">Department</FieldLabel>
                <select id="department"  className="border-2 rounded p-2 w-full" {...register("department", { required: true })}>
                    <option value="engineering">Engineering</option>
                    <option value="marketing">Marketing</option>
                    <option value="sales">Sales</option>
                    <option value="hr">HR</option>
                </select>
                </Field>
                <Field>
                <FieldLabel htmlFor="location">Phone</FieldLabel>
                <input type="text" id="location" className="border-2 rounded p-2 w-full" {...register("location", { required: true })} />
                </Field>
                </FieldGroup>
            </FieldGroup>
            <FieldGroup className="flex flex-row  justify-between mt-4 p-4">               
                <button type="button" className="bg-gray-600 text-white py-2 px-4 rounded hover:bg-gray-700 ml-2">
                    Cancel
                </button>
                 <button type="submit" className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700">
                    Create Member
                </button>
            </FieldGroup>
          </form>


        </div>
    )
}


export default createTeam;