import React, { use } from "react";
import { AuthContext } from "../provider/AuthProvider";
import { useLocation, useNavigate } from "react-router";
import useAxiosSecure from "../hook/useAxiosSecure";

const GoogleLogin = () => {
    const {googleLogin} = use(AuthContext)
    // const location = useLocation()
    const navigate = useNavigate();
    const axiosSecure = useAxiosSecure();
    // console.log(location)
    const handleGoogleLogin=()=>{
        googleLogin()
        .then(result =>{
            console.log(result.user)
            navigate('/')
            const userInfo = {
              email : result.user.email,
              displayName : result.user.displayName,
              photoURL : result.user.photoURL
            }
            // save user info to data base
            axiosSecure.post('/users',userInfo)
            .then(data=>{
              console.log('user info saved',data)
            })
            

        })
        .then(errors=>{
            console.log(errors)
        })
    }
  return (
    <div>
      <div className="text-center"> 
        <div className="my-3">
            <p>or</p>
        </div>
        {/* Google */}
        <button onClick={handleGoogleLogin} className="btn bg-white text-black border-[#e5e5e5]">
          <svg
            aria-label="Google logo"
            width="16"
            height="16"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
          >
            <g>
              <path d="m0 0H512V512H0" fill="#fff"></path>
              <path
                fill="#34a853"
                d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
              ></path>
              <path
                fill="#4285f4"
                d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
              ></path>
              <path
                fill="#fbbc02"
                d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
              ></path>
              <path
                fill="#ea4335"
                d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
              ></path>
            </g>
          </svg>
          Login with Google
        </button>
      </div>
    </div>
  );
};

export default GoogleLogin;
