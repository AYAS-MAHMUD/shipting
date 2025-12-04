import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import useAxiosSecure from '../../hook/useAxiosSecure'
import { set } from 'react-hook-form'

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams()
  const [paymentInfo,setPaymentInfo] = useState({})
  console.log(paymentInfo.transactionId)
  const sessionId = searchParams.get('session_id')
  // console.log(sessionId)
  const axiosSecure = useAxiosSecure()

  useEffect(()=>{
    if(sessionId){
      axiosSecure.patch(`/payment-success?session_id=${sessionId}`)
      .then(res=>{
        console.log(res.data)
        setPaymentInfo({transactionId:res.data.transactionId,trackingId:res.data.trackingId})
      })
    }
  },[sessionId,axiosSecure])
  return (
    <div>
        <h1 className='text-center text-4xl text-green-600'>Payment Successful</h1>
        <p className='text-center mt-4'>Transaction ID: {paymentInfo.transactionId}</p>
        <p className='text-center mt-2'>Tracking ID: {paymentInfo.trackingId}</p>
    </div>
  )
}

export default PaymentSuccess