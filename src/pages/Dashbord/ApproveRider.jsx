import { useQuery } from "@tanstack/react-query";
import React from "react";
import useAxiosSecure from "../../hook/useAxiosSecure";
// import { TiUserDelete, FaUserCheck } from "react-icons/fa";

const ApproveRider = () => {
  const axiosSecure = useAxiosSecure();
  const { data: rider = [], isloading ,refetch} = useQuery({
    queryKey: ["rider"],
    queryFn: async () => {
      const res = await axiosSecure.get("/riders");
      return res.data;
    },
  });
  if (isloading) return <p>Loading....</p>;
  // console.log(rider);

  const updateRiderStatus=(i,status)=>{
    const  updateInfo = {status : status,email : i.riderEmail}
    axiosSecure.patch(`/riders/${i._id}`,updateInfo)
    .then(data=>{
      
      console.log(data)
      alert("Rider Accepted")
      refetch()
    })
  }
  const handleApprovel=(i)=>{
    updateRiderStatus(i,'approved')
  }
  
  const handleRejection =(i) =>{
    updateRiderStatus(i,"Rejected");
  }
  
  const handleDelete=(id)=>{
    axiosSecure.delete(`/riders/${id}`)
    .then(res=>{
      console.log(res);
      alert("Rider Deleted")
      refetch()
    })
  }
  return (
    <div>
      <h1 className="text-3xl text-center">Approve Rider</h1>
      <div className="overflow-x-auto">
        <table className="table table-zebra">
          {/* head */}
          <thead>
            <tr>
              <th>Sl</th>
              <th>Name</th>
              <th>Email</th>
              <th>District</th>
              <th>Application Status</th>
              <th>Work Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {/* row 1 */}
            {rider.map((i, idx) => (
              <tr key={i._id}>
                <th>{idx + 1}</th>
                <td>{i.riderName}</td>
                <td>{i.riderEmail}</td>
                <td>{i.riderDistrict}</td>
                <td>{i.status}</td>
                <td>{i.workStatus}</td>
                <td>
                  <button onClick={()=>handleApprovel(i)} className="btn bg-green-600">
                    Add
                  </button>
                  <button onClick={()=>handleRejection(i)} className="btn">
                    Reje
                  </button>
                  <button onClick={()=>handleDelete(i._id)} className='btn bg-amber-700'>
                    Del
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ApproveRider;
