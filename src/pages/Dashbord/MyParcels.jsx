import { useQuery } from "@tanstack/react-query";
import React, { use } from "react";
import { AuthContext } from "../../provider/AuthProvider";
import useAxiosSecure from "../../hook/useAxiosSecure";
import { FileEdit } from "lucide-react";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { RiDeleteBinLine } from "react-icons/ri";
import Swal from "sweetalert2";
import { Link } from "react-router";

const MyParcels = () => {
  const { user } = use(AuthContext);
  const axiosSecure = useAxiosSecure();

  // TANSTAC START
  const {
    data: parcels = [],
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["myParcels", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/parcels?email=${user.email}`);
      return res.data;
    },
  });
  // console.log(parcels);
  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error...</p>;
  //TANSTAC END
  const handleDelete = (id) => {
    // console.log(id);
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        axiosSecure.delete(`/parcels/${id}`).then((res) => {
          if (res.data.deletedCount) {
            refetch();
            Swal.fire({
              title: "Deleted!",
              text: "Your file has been deleted.",
              icon: "success",
            });
          }
        });
      }
    });
  };

  const handlePayment=async(i)=>{
    const paymentInfo = {
        cost : i.cost,
        parcelId : i._id,
        senderEmail : i.senderEmail,
        parcelName : i.parcelName
      }
      console.log(paymentInfo)
      const res = await axiosSecure.post('/create-checkout-session',paymentInfo);
      console.log(res.data);
      window.location.assign(res.data.url);
  }
  return (
    <div>
      <div className="overflow-x-auto">
        <table className="table table-zebra">
          {/* head */}
          <thead>
            <tr>
              <th></th>
              <th>Name</th>
              <th>Cost</th>
              <th>Payment</th>
              <th>Tracking</th>
              <th>Delevary Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {/* row 1 */}
            {parcels.map((i, idx) => (
              <tr key={i._id} className="">
                <th>{idx + 1}</th>
                <td className="text-accent">{i.parcelName}</td>
                <td className="">{i.cost}</td>
                {i.paymentStatus === "paid" ? 
                  <span className="text-green-500 text-center btn">Paid</span>
                : 
                  // <Link to={`/dashboard/payment/${i._id}`}>
                  //   <button className="btn btn-sm btn-primary">Pay</button>
                  // </Link>
                  <button onClick={()=>handlePayment(i)} className="btn btn-sm btn-primary">Pay</button>
                }
                <td>
                  <Link to={`/parcel-track/${i.tracingId}`}>{i.tracingId}</Link>
                </td>
                <td>{i.deliveryStatus}</td>
                <td>
                  <button className="btn btn-square hover:bg-gray-700">
                    <FileEdit></FileEdit>
                  </button>
                  <button className="btn btn-square hover:bg-gray-700">
                    <FaMagnifyingGlass></FaMagnifyingGlass>
                  </button>
                  <button
                    onClick={() => handleDelete(i)}
                    className="btn btn-square hover:bg-gray-700"
                  >
                    <RiDeleteBinLine />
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

export default MyParcels;
