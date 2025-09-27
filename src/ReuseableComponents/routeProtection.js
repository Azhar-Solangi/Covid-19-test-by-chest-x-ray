import React from "react";
import { Navigate, Outlet } from "react-router-dom";

const RouteProtection = () => {
    const token = localStorage.getItem("user");
    return (

        token ?
            <Outlet />
            :
            <Navigate to='/' />

    )
};
export default RouteProtection;