import React, { use } from 'react'
import { AuthContext } from './AuthProvider'
import useRole from '../hook/useRole'

const AdminRoute = ({children}) => {
    const {loading} = use(AuthContext)
    const {role,roleLoading} = useRole()

    if(loading || roleLoading){
        return <span className="loading loading-bars loading-xl"></span>
    }
    if(role!=='admin'){
        return <h1>Forbidden Access</h1>
    }
  return children
}

export default AdminRoute