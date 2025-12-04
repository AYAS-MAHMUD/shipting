import React, { use, useEffect, useState } from "react";
import { AuthContext } from "../../provider/AuthProvider";

const PaymentHistory = () => {
  const [data, setData] = useState([]);
  const {user} = use(AuthContext)
//   console.log(data);
  useEffect(() => {
    fetch(`http://localhost:3000/payments?email=${user.email}`)
      .then((res) => res.json())
      .then((data) => setData(data));
  }, []);
  return (
    <div>
      {/* <h1>Payment History</h1> */}
      <table className="table table-zebra w-full">
        {/* head */}
        <thead>
          <tr>
            <th>Sl No</th>
            <th>Parcel Name</th>
            <th>Sender Email</th>
            <th>Cost</th>
            <th>Transaction ID</th>
          </tr>
        </thead>

        <tbody>
          {data.map((i, idx) => (
            <tr key={i._id}>
              <th>{idx + 1}</th>
              <td>{i.parcelName}</td>
              <td>{i.customerEmail}</td>
              <td>{i.amount}</td>
              <td>{i.transactionId}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PaymentHistory;
