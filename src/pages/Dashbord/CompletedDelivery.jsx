import React, { use } from 'react'
import { AuthContext } from '../../provider/AuthProvider'
import useAxiosSecure from '../../hook/useAxiosSecure'
import { useQuery } from '@tanstack/react-query'

const CompletedDelivery = () => {
        const {user} = use(AuthContext)
    const axiosSecure = useAxiosSecure()
    const {data : parcels = [],refetch} = useQuery({
        queryKey : ['Driver_Assigned',user.email,'parcels'],
        queryFn : async ()=>{
            const res = await axiosSecure.get(`/parcels/rider?riderEmail=${user.email}&deliveryStatus=parcel_delivered`)
            return res.data
        }
    })
    const calculatePayout = parcel =>{
        if(parcel.senderDistrict===parcel.reciverDistrict){
            return parcel.cost*0.8
        }else{
            return parcel.cost*0.6;
        }
    }
  return (
    <div>
        <h1 className="text-3xl">Completed Deliveries :{parcels.length}</h1>
             <div className="overflow-x-auto">
        <table className="table table-zebra">
          {/* head */}
          <thead>
            <tr>
              <th></th>
              <th>Name</th>
              <th>Created At</th>
              <th>Pickup District</th>
              <th>Cost</th>
              <th>Payout</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {parcels.map((i, idx) => (
              <tr>
                <th>{idx + 1}</th>
                <td>{i.parcelName}</td>
                <td>{i.createdAt}</td>
                <td>{i.senderDistrict}</td>
                <td>{i.cost}</td>
                <td>{calculatePayout(i)}</td>
                <td>
                  <button className="btn bg-indigo-600 text-white">
                    Find Rider
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default CompletedDelivery