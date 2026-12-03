import React from 'react';
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";


const createTeam=()=>{

    return(
        <div>
          <form>
            <FieldGroup>
                <FieldGroup className="flex flex-row gap-4">
                <Field>
                <FieldLabel htmlFor="name">Name</FieldLabel>
                <input type="text" id="name" name="name" className="border-2 rounded p-2 w-full" />
                </Field>
                <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <input type="email" id="email" name="email" className="border-2 rounded p-2 w-full" />
                </Field>
                </FieldGroup>
                <FieldGroup className="flex flex-row gap-4">
                <Field>
                <FieldLabel htmlFor="role">Role</FieldLabel>
                <select id="role" name="role" className="border-2 rounded p-2 w-full">
                    <option value="member">Member</option>
                    <option value="admin">Admin</option>
                </select>
                </Field>
                <Field>
                <FieldLabel htmlFor="status">Status</FieldLabel>
                <select id="status" name="status" className="border-2 rounded p-2 w-full">
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                </select>
                </Field>
                </FieldGroup>
                <FieldGroup className="flex flex-row gap-4">
                <Field>
                <FieldLabel htmlFor="department">Department</FieldLabel>
                <select id="department" name="department" className="border-2 rounded p-2 w-full">
                    <option value="engineering">Engineering</option>
                    <option value="marketing">Marketing</option>
                    <option value="sales">Sales</option>
                    <option value="hr">HR</option>
                </select>
                </Field>
                <Field>
                <FieldLabel htmlFor="location">phone</FieldLabel>
                <input type="text" id="location" name="location" className="border-2 rounded p-2 w-full" />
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