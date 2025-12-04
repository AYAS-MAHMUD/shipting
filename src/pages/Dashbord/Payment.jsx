import { useQuery } from '@tanstack/react-query'
import React from 'react'
import useAxiosSecure from '../../hook/useAxiosSecure'
import { useParams } from 'react-router'


const Payment = () => {
    const axiosSecure = useAxiosSecure()
    const id = useParams()
    // console.log(id.id)
    const {data : parcel = []} = useQuery({
        queryKey : ['payment'],
        queryFn : async()=>{
            const res = await axiosSecure.get(`/parcels/${id.id}`)
            return res.data
        }
    })
    console.log(parcel.cost)
    const handlePayment = async()=>{
      const paymentInfo = {
        cost : parcel.cost,
        parcelId : parcel._id,
        senderEmail : parcel.senderEmail,
        parcelName : parcel.parcelName
      }
      const res = await axiosSecure.post('/create-checkout-session',paymentInfo)
      console.log(res.data)
      window.location.href = res.data.url
    }
  return (
    <div>
      <button className='btn btn-primary' onClick={handlePayment}>Pay</button>
    </div>
  )
}

export default Payment