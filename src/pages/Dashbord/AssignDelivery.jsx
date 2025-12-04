import { useQuery } from "@tanstack/react-query";
import React, { use } from "react";
import { AuthContext } from "../../provider/AuthProvider";
import useAxiosSecure from "../../hook/useAxiosSecure";

const AssignDelivery = () => {
  const { user } = use(AuthContext);
  const axiosSecure = useAxiosSecure();
  const { data: parcels = [], refetch } = useQuery({
    queryKey: ["Driver_Assigned", user.email, "parcels"],
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/parcels/rider?riderEmail=${user.email}&deliveryStatus=Driver_Assigned`
      );
      return res.data;
    },
  });
  // console.log(parcels)
  const handleAcceptDelivery = (parcel, status) => {
    const statusInfo = { deliveryStatus: status, riderId: parcel.riderId ,trakingId : parcel.trakingId};
    axiosSecure
      .patch(`/parcels/${parcel._id}/status`, statusInfo)
      .then((res) => {
        if (res.data.modifiedCount) {
          alert("Status Updated");
          refetch();
        }
      });
  };
  return (
    <div>
      <h1 className="text-2xl text-center">
        Assign Delivery : {parcels.length}
      </h1>
      <div className="overflow-x-auto">
        <table className="table table-zebra">
          {/* head */}
          <thead>
            <tr>
              <th></th>
              <th>Product Name</th>
              <th>Reciver Address</th>
              <th>Action</th>
              <th>Other Action</th>
            </tr>
          </thead>
          <tbody>
            {parcels.map((i, idx) => (
              <tr>
                <th>{idx + 1}</th>
                <td>{i.parcelName}</td>
                <td>{i.reciverAddress}</td>
                <td>
                  {i.deliveryStatus === "Driver_Assigned" ? (
                    <>
                      <button
                        onClick={() =>
                          handleAcceptDelivery(i, "rider_arriving")
                        }
                        className="btn bg-green-600 text-white"
                      >
                        Confarm
                      </button>
                      <button className="btn bg-red-500 text-white">
                        Reject
                      </button>
                    </>
                  ) : (
                    <span>Accept</span>
                  )}
                </td>
                <td>
                  <button
                    onClick={() => handleAcceptDelivery(i, "parcel_picked_up")}
                    className="btn bg-green-600 text-white"
                  >
                    Mark as a Picked Up
                  </button>
                  <button
                    onClick={() => handleAcceptDelivery(i, "parcel_delivered")}
                    className="btn bg-green-600 text-white"
                  >
                    Mark as a Delivered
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

export default AssignDelivery;
