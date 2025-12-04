import { useQuery } from '@tanstack/react-query'
import React, { use } from 'react'
import { AuthContext } from '../provider/AuthProvider'
import useAxiosSecure from './useAxiosSecure'

const useRole = () => {
    const {user} = use(AuthContext)
    const axiosSecure = useAxiosSecure()

    const {data : role ='admin',isLoading : roleLoading} = useQuery({
        queryKey : ['user-role',user?.email],

        queryFn : async()=>{
            const res = await axiosSecure.get(`/users/${user.email}/role`)
            return res.data.role
        }
    })
    console.log(role)
  return {role,roleLoading}
}

export default useRole