import { FaTruckMoving } from "react-icons/fa";

const services = [
  {
    title: "Booking Pick & Drop",
    desc: "From personal packages to business shipments — we deliver on time, every time.",
  },
  {
    title: "Cash On Delivery",
    desc: "From personal packages to business shipments — we deliver on time, every time.",
  },
  {
    title: "Delivery Hub",
    desc: "From personal packages to business shipments — we deliver on time, every time.",
  },
  {
    title: "Booking SME & Corporate",
    desc: "From personal packages to business shipments — we deliver on time, every time.",
  },
];

export default function HowItwork() {
  return (
    <div className="w-[90%] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-4">
      {services.map((item, index) => (
        <div
          key={index}
          className="bg-white rounded-xl shadow-sm hover:shadow-md transition p-6 border border-gray-100"
        >
          {/* Icon */}
          <FaTruckMoving className="text-4xl text-gray-800 mb-5" />

          {/* Title */}
          <h2 className="text-xl font-semibold text-gray-900 mb-3">
            {item.title}
          </h2>
          {/* <video src="user-managemen"></video> */}
          {/* Description */}
          <p className="text-gray-500 leading-relaxed">{item.desc}</p>
        </div>
      ))}
      <div className="card bg-base-100 w-96 shadow-sm">
  <figure className="border-2 border-amber-700">
    <img
    className="pt-5"
      src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
      alt="Shoes" />
      
  </figure>
  <div className="card-body">
    <h2 className="card-title">
      ;laksdjf;lkasdf
      <div className="badge badge-secondary">NEW</div>
    </h2>
    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
    <div className="card-actions justify-end">
      <div className="badge badge-outline">Fashion</div>
      <div className="badge badge-outline">Products</div>
    </div>
  </div>
</div>
    </div>
  );
}
