import React from 'react'
import AdminDashboardHome from './AdminDashboardHome'
import useRole from '../../hook/useRole'
import RiderDashboard from './RiderDashboard'
import UserDashboard from './UserDashboard'

const DashboardHome = () => {
        const {role,roleLoading} = useRole()
    if(roleLoading){
        <span className="loading loading-bars loading-xl"></span>
    }
    if(role === 'admin'){
        return <AdminDashboardHome/>
    }
    else if (role==='rider'){
        return <RiderDashboard/>
    }else{
        return <UserDashboard/>
    }
}

export default DashboardHome