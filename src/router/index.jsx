import App from "../App";
import {createBrowserRouter, Navigate} from 'react-router-dom'
import Login from '../components/Login'
import Register from "../components/Register";
import Dashboard from "../pages/Dashboard";
import Contact from "../components/Contact";
import ClientLayout from "../layouts/ClientLayout";
import ClientDashboard from "../pages/clients/ClientDashboard";
import AdminLayout from "../layouts/AdminLayout";
import AdminDashboard from "../pages/admin/AdminDashboard";
import AccessDenied from "../pages/AccessDenied";
import NotFound from "../pages/NotFound";
import UserManagement from "../pages/admin/UserManagement";
import CompanyManagement from "../pages/admin/CompanyManagement";
import ReviewManagement from "../pages/admin/ReviewManagement";
import SubscriptionManagement from "../pages/admin/SubscriptionManagement";
import PaymentManagement from "../pages/admin/PaymentManagement";
import ActivityLogManagement from "../pages/admin/ActivityLogManagement";
import StatisticsDashboard from "../pages/admin/StatisticsDashboard";
import AccountSettings from "../pages/admin/AccountSetting";
import ClientCompanies from "../pages/clients/ClientCompanies";
import ClientReviews from "../pages/clients/ClientReviews";
import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import Loader from "../components/Loader";
import ResetPassword from "../components/ResetPassword";

const ProtectedRoute = ({children})=>{
    const {user,loading} = useContext(AuthContext)
    if(loading) return <div><Loader/></div>
    if(!user) return <Navigate to='/auth/login' replace/>

    if(user.role === 'admin' && !window.location.pathname.startsWith('/admin')){
        return <Navigate to='/admin/dashboard' replace/>
    }
    if(user.role === 'client' && !window.location.pathname.startsWith('/client')){
        return <Navigate to='/client/dashboard' replace/>
    }
    return children
}

const PublicRoute = ({children})=>{
    const{user,loading} = useContext(AuthContext)
    if(loading) return <div><Loader/></div>
    if(user){
        switch(user.role){
            case 'admin':
                return <Navigate to='/admin/dashboard' replace/>
            case 'client':
                return <Navigate to='/client/dashboard' replace/>
            default:
                return <Navigate to='/' replace/>
        }
    }
    return children
}


export const router = createBrowserRouter([
    {
        path:'/',
        element:(
        <PublicRoute>
            <App/>
        </PublicRoute>)
    },
    {
        path:'*',
        element:<NotFound/>
    },
    {
        path:'/contact',
        element:(
        <PublicRoute>
            <Contact/>
        </PublicRoute>)
    },
    {
        path:'/dashboard',
        element:<Dashboard/>
    },
    {
        path:'/auth',
        children:[
            {
                path:'login',
                element:(
                <PublicRoute>
                    <Login/>
                </PublicRoute>)
            },
            {
                path:'forgot-password',
                element:(
                <PublicRoute>
                    <ResetPassword/>
                </PublicRoute>)
            },
            {
                path:'register',
                element:(
                <PublicRoute>
                    <Register/>
                </PublicRoute>)
            }
        ]
    },
    {
        path:'/client',
        element:(
                <ClientLayout/>
        ),
        children:[
            {
                path:'dashboard',
                element:<ClientDashboard/>
            },
            {
                path:'companies',
                element:<ClientCompanies/>
            },
            {
                path:'reviews',
                element:<ClientReviews/>
            }
        ]
    },
    {
        path:'/admin',
        element:(
            <ProtectedRoute>
                <AdminLayout/>
            </ProtectedRoute>
        ),
        children:[
            {
                path:'dashboard',
                element:<AdminDashboard/>
            },
            {
                path:'users',
                element:<UserManagement/>
            },
            {
                path:'companies',
                element:<CompanyManagement/>
            },
            {
                path:'reviews',
                element:<ReviewManagement/>
            },
            {
                path:'subscriptions',
                element:<SubscriptionManagement/>
            },
            {
                path:'payments',
                element:<PaymentManagement/>
            },
            {
                path:'activity-logs',
                element:<ActivityLogManagement/>
            },
            {
                path:'statistics',
                element:<StatisticsDashboard/>
            },
            {
                path:'setting',
                element:<AccountSettings/>
            },
        ]
    }
])