import React, { use } from "react";
import { useForm, useWatch } from "react-hook-form";
import { AuthContext } from "../provider/AuthProvider";
import useAxiosSecure from "../hook/useAxiosSecure";
import { useLoaderData } from "react-router";

const BeArider = () => {
  const { register, handleSubmit ,control} = useForm();
  const servicesCenter = useLoaderData();
  const {user} = use(AuthContext);
  const axiosSecure = useAxiosSecure();

  // for region
  const regionDuplicate = servicesCenter.map((c) => c.region);
  const regions = [...new Set(regionDuplicate)];

  // for district
 const districtbyregion = (region) => {
    const regionsDistrict = servicesCenter.filter((c) => c.region === region);
    const districts = regionsDistrict.map((d) => d.district);
    return districts;
  };

  // observer
  const riderRegion = useWatch({ control, name: "riderRegion" });
  



  const handleBeaRider = (data) => {
    console.log("be a rider data", data);
    axiosSecure.post('/riders',data)
    .then(res=>{
      alert("You Post is added")
      console.log("result :",res)
    })
  };
  return (
    <div className="p-5">
      <h1 className="text-3xl mt-15 font-bold">Be a Rider</h1>
      <p>Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. <br /> From personal packages to business shipments — we deliver on time, every time.</p>
      <form onSubmit={handleSubmit(handleBeaRider)} className="mt-10 ">

        {/* two colum */}
        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <fieldset className="fieldset">
              <h1 className="text-2xl font-semibold">Rider Details</h1>
              {/* rider name */}
              <label className="label">Rider Name</label>
              <input
                type="text"
                className="input w-full"
                defaultValue={user?.displayName}
                {...register("riderName")}
                placeholder="Rider Name"
              />
              {/* rider email */}
              <label className="label">Rider Email</label>
              <input
                type="text"
                className="input w-full"
                defaultValue={user?.email}
                {...register("riderEmail")}
                placeholder="Rider Email"
              />
              <label className="label">Rider Address</label>
              <input
                type="text"
                className="input w-full"
                {...register("riderAddress")}
                placeholder="Rider Address"
              />

              {/* Region */}
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Rider Region</legend>
                <select
                  {...register("riderRegion")}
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
              
              {/* district */}
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Rider District</legend>
                <select
                  {...register("riderDistrict")}
                  defaultValue="Pick a District"
                  className="select"
                >
                  <option disabled={true}>Pick a District</option>
                  {districtbyregion(riderRegion).map((i, idx) => (
                    <option key={idx} value={i}>
                      {i}
                    </option>
                  ))}
                </select>
              </fieldset>
            </fieldset>



            <fieldset className="fieldset">
              <h1 className="text-2xl font-semibold">More Details</h1>
              {/* license */}
              <label className="label">Driving License</label>
              <input
                type="number"
                className="input w-full"
                {...register("licence")}
                placeholder="Driving License"
              />
              {/* NID */}
              <label className="label">NID</label>
              <input
                type="number"
                className="input w-full"
                {...register("nid")}
                placeholder="NID"
              />
              <label className="label">Bike</label>
              <input
                type="text"
                className="input w-full"
                {...register("bike")}
                placeholder="Bike"
              />


            </fieldset>
          </div>
        </div>
        <input type="submit" className="btn btn-primary" value="Send-Value" />
      </form>
    </div>
  );
};

export default BeArider;
