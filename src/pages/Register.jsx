import React, { use } from 'react'
import { useForm } from 'react-hook-form'
import { AuthContext } from '../provider/AuthProvider'
import GoogleLogin from '../Extra/GoogleLogin'
import { Link, useNavigate } from 'react-router'
import useAxiosSecure from '../hook/useAxiosSecure'

const Register = () => {
    const axiosSecure = useAxiosSecure()
    const {register,handleSubmit,formState:{errors}} = useForm()
    const {registerUser} = use(AuthContext)
    const navigate = useNavigate()
    
    const handleRegister =(data)=>{
      console.log(" data",data)
        registerUser(data.email,data.password)
        .then(result =>{
            console.log(result.user)
            navigate('/')
        })
        .catch(error=>{
            console.log(error)
        })
        
    }
  return (
    <div className='w-[50%] mx-auto'>
        <form onClick={handleSubmit(handleRegister)}>
            <fieldset className="fieldset">
              {/* name */}
          <label className="label">Name</label>
          <input type="text" {...register('name',{required: true})} className="input" placeholder="Name" />
          {
            errors.name?.type==='required' && <p className='text-red-500'>Name is Required</p>
          }
          {/* photo upload */}
          <label className="label">Photo</label>
          <input type="file" {...register('photo')} className="file-input file-input-ghost" />
          {
            errors.photo?.type==='required' && <p className='text-red-500'>Photo is Required</p>
          }
          {/* email */}
          <label className="label">Email</label>
          <input type="email" {...register('email',{required: true})} className="input" placeholder="Email" />
          {
            errors.email?.type==='required' && <p className='text-red-500'>Email is Required</p>
          }
          {/* password */}
          <label className="label">Password</label>
          <input type="password" {...register('password',{required:true,minLength:6})} className="input" placeholder="Password" />
          {
            errors.password?.type==='minLength' && <p className='text-red-500'>Password minimum 6 character</p>
          }
          <div><a className="link link-hover">Forgot password?</a></div>
          <button type='submit' className="btn btn-neutral mt-4">Register</button>
        </fieldset>
        </form>
        <GoogleLogin/>
        <div>
          <p>Already have an account? <Link to='/login' className="text-blue-600 underline">Login</Link></p>
        </div>
    </div>
  )
}

export default Register