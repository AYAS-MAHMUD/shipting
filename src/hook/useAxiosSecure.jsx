import axios from "axios";
import React, { use, useEffect } from "react";
import { AuthContext } from "../provider/AuthProvider";

const axiosSecure = axios.create({
  baseURL: "http://localhost:3000",
});
const useAxiosSecure = () => {
  const { user } = use(AuthContext);
  // console.log("access token from useAxiosSecure", user?.accessToken);
  useEffect(() => {
    // axiosSecure.interceptors.request.use(config=>{
    //   config.headers.Authorization = `Bearer ${user?.accessToken}`
    //   return config
    // })
    fetch("http://localhost:3000", {
      method: "GET",   
      // get or post
      headers: {
        Authorization: `Bearer ${user?.accessToken}`,
        "Content-Type": "application/json",
      },
    })
      .then((r) => r.text())
      .then(console.log)
      .catch(console.error);
  }, [user]);
  return axiosSecure;
};

export default useAxiosSecure;
