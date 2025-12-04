import { useQuery } from "@tanstack/react-query";
import React, { useRef, useState } from "react";
import useAxiosSecure from "../../hook/useAxiosSecure";

const AssignRide = () => {
  const riderModalRef = useRef();
  const axiosSecure = useAxiosSecure();
  const [selectedPercel,setSelectedParcel] = useState(null)
  // console.log(selectedPercel)


  const { data: parcels = []} = useQuery({
    queryKey: ["parcels", "pending-pickup"],
    queryFn: async () => {
      const res = await axiosSecure.get(
        "/parcels?deliveryStatus=pending-pickup"
      );
      return res.data;
    },
  });


  const {data : riders = [],refetch} = useQuery({
    queryKey : ['riders',selectedPercel?.senderDistrict,'avilable'],
    enabled : !!selectedPercel,
    queryFn : async ()=>{
      const res = await axiosSecure.get(`/riders?status=approved&district=${selectedPercel?.senderDistrict}&workStatus=avilable`)
      return res.data
    }
  })
// console.log(riders)
  const handleAssignRider = rider=>{
    const riderAssignInfo = {
      riderId : rider._id,
      riderEmail : rider.riderEmail,
      riderName : rider.riderName,
      parcelId : selectedPercel._id,
      trakingId : selectedPercel.trakingId

    }
    axiosSecure.patch(`/parcels/${selectedPercel._id}`,riderAssignInfo)
    .then(res=>{
      // if(res.data.modifiedCount){
      //   refetch()
      //   alert("Parcel Assigned in Rider")
      // }
      refetch()
      alert("parcel assigned in rider",res)
    })
  }

  console.log(riders)
  const openAssignModal=parcel=>{
    setSelectedParcel(parcel)
    riderModalRef.current.showModal()
  }
  return (
    <div>
      <h2>Assign Ride</h2>
      <div className="overflow-x-auto">
        <table className="table table-zebra">
          {/* head */}
          <thead>
            <tr>
              <th></th>
              <th>Name</th>
              <th>Cost</th>
              <th>Created At</th>
              <th>Pickup District</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {parcels.map((i, idx) => (
              <tr>
                <th>{idx + 1}</th>
                <td>{i.parcelName}</td>
                <td>{i.cost}</td>
                <td>{i.createdAt}</td>
                <td>{i.senderDistrict}</td>
                <td>
                  <button onClick={()=>openAssignModal(i)} className="btn bg-indigo-600 text-white">
                    Find Rider
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Open the modal using document.getElementById('ID').showModal() method */}
{/* <button className="btn" onClick={()=>document.getElementById('my_modal_5').showModal()}>open modal</button> */}
<dialog ref={riderModalRef} className="modal modal-bottom sm:modal-middle">
  <div className="modal-box">
    <h3 className="font-bold text-lg">Rider! {riders.length}</h3>
    {/* <p className="py-4">Press ESC key or click the button below to close</p> */}
    <div className="overflow-x-auto">
  <table className="table table-zebra">
    {/* head */}
    <thead>
      <tr>
        <th>#</th>
        <th>Name</th>
        <th>Email</th>
        <th>Action</th>
      </tr>
    </thead>
    <tbody>
      {
        riders.map((i,idx)=><tr>
        <th>{idx+1}</th>
        <td>{i.riderName}</td>
        <td>{i.riderEmail}</td>
        <td>
          <button onClick={()=>handleAssignRider(i)} className="btn bg-primary text-white  ">Assign</button>
        </td>
      </tr>)
      }
      
    </tbody>
  </table>
</div>
    <div className="modal-action">
      <form method="dialog">
        {/* if there is a button in form, it will close the modal */}
        <button className="btn">Close</button>
      </form>
    </div>
  </div>
</dialog>
    </div>
  );
};

export default AssignRide;
