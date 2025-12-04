import React, { use } from "react";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../provider/AuthProvider";

const Navbar = () => {
  const { user, logout } = use(AuthContext);
// console.log(user)
  const handleLogout = () => {
    logout()
      .then((result) => {
        console.log(result);
      })
      .then((error) => {
        console.log(error);
      });
  };
  return (
    <div>
      <div className="navbar bg-base-100 shadow-sm">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <NavLink to="/home">Home</NavLink>
              </li>
              <li>
                <NavLink to="/coverage">Coverrage</NavLink>
              </li>
              <li>
                <NavLink to="/sendpercel">Send-Percel</NavLink>
              </li>
              <li>
                <NavLink to="/services">Services</NavLink>
              </li>
              {user && (
                <>
                  <li>
                    <NavLink to="/dashboard/my-parcels">My-Percel</NavLink>
                  </li>
                </>
              )}
            </ul>
          </div>
          <a className="btn btn-ghost text-xl">daisyUI</a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li>
              <NavLink to="/">Home</NavLink>
            </li>
            <li>
              <NavLink to="/coverage">Coverage</NavLink>
            </li>
            <li>
              <NavLink to="/sendpercel">Send-Percel</NavLink>
            </li>
            {user && (
                <>
                  <li>
                    <NavLink to="/dashboard/my-parcels">My-Percel</NavLink>
                  </li>
                </>
              )}
              
          </ul>
        </div>
        <div className="navbar-end">
          {user ? (
            <Link onClick={handleLogout} className="btn">
              Log Out
            </Link>
          ) : (
            <Link to="/login" className="btn">
              Login
            </Link>
          )}
          <Link to="/bearider" className="btn btn-primary">
            Be A Rider
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
