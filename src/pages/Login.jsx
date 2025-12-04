import React, { use } from 'react'
import { useForm } from 'react-hook-form'
import { AuthContext } from '../provider/AuthProvider'
import GoogleLogin from '../Extra/GoogleLogin'
import { Link, useLocation, useNavigate } from 'react-router'

const Login = () => {
  const location = useLocation()
  // console.log(location)
  const {handleSubmit,register,formState:{errors}} = useForm()
  const {signInuser} = use(AuthContext)
  const navigate = useNavigate()

  const handleLogin=(data)=>{
    signInuser(data.email,data.password)
    .then(result=>{
      console.log(result)
      navigate('/')
    })
    .then(errors=>{
      console.log(errors)
    })
  }
  return (
    <div>
      <form onClick={handleSubmit(handleLogin)}>
            <fieldset className="fieldset">
          <label className="label">Email</label>
          <input type="email" {...register('email',{required: true})} className="input" placeholder="Email" />
          {
            errors.email?.type==='required' && <p className='text-red-500'>Email is Required</p>
          }
          <label className="label">Password</label>
          <input type="password" {...register('password',{required:true,minLength:6})} className="input" placeholder="Password" />
          {
            errors.password?.type==='minLength' && <p className='text-red-500'>Password minimum 6 character</p>
          }
          <div><a className="link link-hover">Forgot password?</a></div>
          <button type='submit' className="btn btn-neutral mt-4">Login</button>
        </fieldset>
        </form>
        <GoogleLogin/>
        <div>
          <p>Don't have an account? <Link to='/register' className='text-blue-600 underline'>Register</Link></p>
        </div>
    </div>
  )
}

export default Login