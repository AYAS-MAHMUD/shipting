import { createBrowserRouter } from "react-router";
import Rootlayout from "./layout/Rootlayout";
import Home from "./ui/Home";
import Coverage from "./pages/Coverage";
import Authlayout from "./layout/Authlayout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PrivetRouter from "./provider/PrivetRouter";
import BeArider from "./pages/BeArider";
import SendParcel from "./pages/SendParcel";
import DashboardLayout from "./layout/DashboardLayout";
import MyParcels from "./pages/Dashbord/MyParcels";
import Payment from "./pages/Dashbord/Payment";
import PaymentSuccess from "./pages/Dashbord/PaymentSuccess";
import PaymentCancel from "./pages/PaymentCancel";
import PaymentHistory from "./pages/Dashbord/PaymentHistory";
import ApproveRider from "./pages/Dashbord/ApproveRider";
import UserMangement from "./pages/Dashbord/UserMangement";
import AdminRoute from "./provider/AdminRoute";
import AssignRide from "./pages/Dashbord/AssignRide";
import RiderRoute from "./provider/RiderRoute";
import AssignDelivery from "./pages/Dashbord/AssignDelivery";
import CompletedDelivery from "./pages/Dashbord/CompletedDelivery";
import ParcelTrack from "./pages/Public/ParcelTrack";
import DashboardHome from "./pages/DashbordHome/DashboardHome";

export const router = createBrowserRouter([
    {
        path : '/',
        Component : Rootlayout,
        children :[
            {
                index : true,
                Component : Home
            },
            {
                path : 'coverage',
                Component : Coverage,
                loader : ()=>fetch('warehouses.json').then(res=>res.json())
            },
            {
                path : 'bearider',
                element : <PrivetRouter>
                    <BeArider></BeArider>
                </PrivetRouter>,
                loader : ()=>fetch('warehouses.json').then(res=>res.json())
            },
            {
                path : 'sendpercel',
                element : <PrivetRouter>
                    <SendParcel/>
                </PrivetRouter>,
                loader : ()=>fetch('warehouses.json').then(res=>res.json())
            },
            {
                path  : 'parcel-track/:trackingId',
                Component : ParcelTrack
            }
        ]
    },
    {
        path : '/',
        Component : Authlayout,
        children:[
            {
                path : 'login',
                Component : Login
            },
            {
                path : 'register',
                Component : Register
            }
        ]
    },
    {
        path : 'dashboard',
        element : <PrivetRouter>
            <DashboardLayout></DashboardLayout>
        </PrivetRouter>,
        children:[
            {
                index : true,
                Component : DashboardHome
            },
            {
                path : 'my-parcels',
                Component : MyParcels
            },
            {
                path : 'payment/:id',
                Component: Payment,
            },
            {
                path : 'payment-success',
                Component : PaymentSuccess,
            },
            {
                path : 'payment-canceled',
                Component : PaymentCancel
            },
            {
                path : 'payment-history',
                Component : PaymentHistory
            },
            // rider releted route
            {
                path : 'assigned-deliveries',
                element : <RiderRoute>
                    <AssignDelivery></AssignDelivery>
                </RiderRoute>

            },
            {
                path : 'completed-deliveries',
                element : <RiderRoute>
                    <CompletedDelivery></CompletedDelivery>
                </RiderRoute>

            },
            // admin related route
            {
                path : 'aprove-rider',
                Component : ApproveRider
            },
            {
                path : 'user-management',
                element :
                    <AdminRoute>
                        <UserMangement></UserMangement>
                    </AdminRoute>
                
            },
            {
                path : 'assign-rider',
                element : <AdminRoute>
                    <AssignRide/>
                </AdminRoute>
            }
        ]
    }
])