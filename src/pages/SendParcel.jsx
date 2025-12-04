import React, { use } from "react";
import { useForm, useWatch } from "react-hook-form";
import { useLoaderData, useNavigate } from "react-router";
import Swal from "sweetalert2";
import useAxiosSecure from "../hook/useAxiosSecure";
import { AuthContext } from '../provider/AuthProvider';

const SendParcel = () => {
  const servicesCenter = useLoaderData();
  const {user} = use(AuthContext)
  const navigate = useNavigate();
  // for region
  const regionDuplicate = servicesCenter.map((c) => c.region);
  const regions = [...new Set(regionDuplicate)];

  const districtbyregion = (region) => {
    const regionsDistrict = servicesCenter.filter((c) => c.region === region);
    const districts = regionsDistrict.map((d) => d.district);
    return districts;
  };
  const axiosSecure = useAxiosSecure();
  const { register, handleSubmit, control } = useForm();

  // this is one kind of observer
  const senderRegion = useWatch({ control, name: "senderRegion" });
  const reciverRegion = useWatch({ control, name: "reciverRegion" });

  const handlesendpercel = (data) => {
    const sameDistrict = data.senderDistrict === data.reciverDistrict;
    console.log(data);
    const weight = parseFloat(data.parcelweight);
    const isDocument = data.parceltype === "document";
    let cost = 0;
    
    if (isDocument) {
      cost = sameDistrict ? 60 : 80;
    } else {
      if (weight < 3) {
        cost = sameDistrict ? 110 : 150;
      } else {
        const minCharge = sameDistrict ? 110 : 150;
        const extraWeight = weight - 3;
        const extraCharge = sameDistrict
          ? extraWeight * 40
          : extraWeight * 40 + 40;
        cost = minCharge + extraCharge;
      }
    }
    console.log("cost :", cost);
    data.cost = cost;

    Swal.fire({
      title: `Your Total cost: ${cost}`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes!",
    }).then((result) => {
      if (result.isConfirmed) {
        axiosSecure.post('/parcels',data)
        .then(res=>{
          console.log("after saving parcel ",res.data)
           Swal.fire({
          title: "Order comfarmed!",
          text: "Your order has been added.",
          icon: "success",
          }).then(() => {
            navigate('/dashboard/my-parcels');
          });
        });
       
      }
    });
  };
  return (
    <div>
      <form onSubmit={handleSubmit(handlesendpercel)} className="mt-15 p-5">
        {/* documentation */}
        <div>
          <label className="label mr-4">
            <input
              type="radio"
              {...register("parceltype")}
              value="document"
              className="radio"
              defaultChecked
            />{" "}
            Document
          </label>
          <label className="label">
            <input
              type="radio"
              {...register("parceltype")}
              value="non-document"
              className="radio"
            />
            Non-Document
          </label>
        </div>
        {/* percel name and width */}
        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-8">
            <fieldset className="fieldset ">
              <label className="label text-secondary">Percel Name</label>
              <input
                type="text"
                className="input w-full"
                {...register("parcelName")}
                placeholder="Percel Name"
              />
            </fieldset>
            <fieldset className="fieldset">
              <label className="label">Parcel Weight</label>
              <input
                type="text"
                className="input w-full"
                {...register("parcelweight")}
                placeholder="Percel Weight"
              />
            </fieldset>
          </div>
        </div>
        {/* two colum */}
        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <fieldset className="fieldset">
              <h1 className="text-2xl font-semibold">Sender Details</h1>
              {/* sender name */}
              <label className="label">Sender Name</label>
              <input
                type="text"
                className="input w-full"
                defaultValue={user?.displayName}
                {...register("senderName")}
                placeholder="Sender Name"
              />
              {/* sender email */}
              <label className="label">Sender Email</label>
              <input
                type="text"
                className="input w-full"
                defaultValue={user?.email}
                {...register("senderEmail")}
                placeholder="Sender Email"
              />
              <label className="label">Sender Address</label>
              <input
                type="text"
                className="input w-full"
                {...register("senderAddress")}
                placeholder="Sender Address"
              />
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Sender Region</legend>
                <select
                  {...register("senderRegion")}
                  defaultValue="Pick a region"
                  className="select"
                >
                  <option disabled={true}>Pick a Region</option>
                  {regions.map((i, idx) => (
                    <option key={idx} value={i}>
                      {i}
                    </option>
                  ))}
                </select>
              </fieldset>
              
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Sender District</legend>
                <select
                  {...register("senderDistrict")}
                  defaultValue="Pick a District"
                  className="select"
                >
                  <option disabled={true}>Pick a District</option>
                  {districtbyregion(senderRegion).map((i, idx) => (
                    <option key={idx} value={i}>
                      {i}
                    </option>
                  ))}
                </select>
              </fieldset>
            </fieldset>
            <fieldset className="fieldset">
              <h1 className="text-2xl font-semibold">Reciver Details</h1>
              {/* reciver name  */}
              <label className="label">Reciver Name</label>
              <input
                type="text"
                className="input w-full"
                {...register("reciverName")}
                placeholder="Reciver Name"
              />
              {/* reciver email */}
              <label className="label">Reciver Email</label>
              <input
                type="text"
                className="input w-full"
                {...register("reciverEmail")}
                placeholder="Reciver Email"
              />
              <label className="label">Reciver Address</label>
              <input
                type="text"
                className="input w-full"
                {...register("reciverAddress")}
                placeholder="Reciver Address"
              />
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Reciver Region</legend>
                <select
                  {...register("reciverRegion")}
                  defaultValue="Pick a region"
                  className="select"
                >
                  <option disabled={true}>Pick a Region</option>
                  {regions.map((i, idx) => (
                    <option key={idx} value={i}>
                      {i}
                    </option>
                  ))}
                </select>
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Reciver District</legend>
                <select
                  {...register("reciverDistrict")}
                  defaultValue="Pick a district"
                  className="select"
                >
                  <option disabled={true}>Pick a District</option>
                  {districtbyregion(reciverRegion).map((r, ix) => (
                    <option key={ix} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </fieldset>
            </fieldset>
          </div>
        </div>
        <input type="submit" className="btn btn-primary" value="Send-Value" />
      </form>
    </div>
  );
};

export default SendParcel;
