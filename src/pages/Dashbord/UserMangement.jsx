import { useQuery } from "@tanstack/react-query";
import React, { useEffect, useState } from "react";
import useAxiosSecure from "../../hook/useAxiosSecure";
import { LucideShieldOff } from "lucide-react";
import { IoShieldCheckmark } from "react-icons/io5";

const UserMangement = () => {
  const axiosSecure = useAxiosSecure();
  const { data: user= [],refetch } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const res = await axiosSecure.get("/users");
      return res.data;
    },
  });


  const updatemake = (i,status)=>{
    const roleInfo = {role : status}
    axiosSecure.patch(`/users/${i._id}/role`,roleInfo)
    .then((result) => {
        refetch()
        if(result.data.modifiedCount){
            alert("User role changed")
        }
    })
  }
  const handleMakeUser = (i)=>{
    updatemake(i,"admin")
  }
  const handleadminOFF = (i)=>{
    updatemake(i,"user")
  }
  return (
    <div>
      <h1 className="text-3xl text-center">User Management {user.length}</h1>
      <div className="overflow-x-auto">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th>
                #
              </th>
              <th>User</th>
              <th>Email</th>
              <th>Role</th>
              <th>Admin Action</th>
              <th>Other Action</th>
            </tr>
          </thead>
          <tbody>
            {
                user.map((i,idx)=><tr>
              <th>
                {idx+1}
              </th>
              <td>
                <div className="flex items-center gap-3">
                  <div className="avatar">
                    <div className="mask mask-squircle h-12 w-12">
                      <img
                        src={i.imageURL}
                        alt="Avatar Tailwind CSS Component"
                      />
                    </div>
                  </div>
                  <div>
                    <div className="font-bold">{i.displayName}</div>
                  </div>
                </div>
              </td>
              <td>
                {i.email}
              </td>
              <td>{i.role}</td>
              <th>
                {
                    i.role==='admin'? <button onClick={()=>handleadminOFF(i)} className="btn"><LucideShieldOff  /></button>: <button onClick={()=>handleMakeUser(i)} className="btn"><IoShieldCheckmark /></button>
                }
              </th>
              <th>
                <button className="btn btn-ghost btn-xs">details</button>
              </th>
            </tr>)
            }
            
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserMangement;
