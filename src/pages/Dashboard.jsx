import React from 'react'
import { useSelector } from 'react-redux'
import {Outlet} from "react-router-dom"
import {logout} from'../services/operations/authAPI'
import {sidebarLinks} from'../data/dashboard-links'
import SidebarLink from '../components/core/Dashboard/SidebarLink'
import Sidebar from '../components/core/Dashboard/Sidebar'

const Dashboard = () => {

    const {loading: authLoading} =useSelector((state) => state.auth);
    const {user,loading: profileLoading} =useSelector((state) => state.profile);

    if(profileLoading || authLoading){
        return (
            <div className='mt-10'>
                Loading...
            </div>
        )
    }


  return (
  <div className="relative flex h-[calc(100vh-3.5rem)] overflow-hidden">
    <Sidebar />

    <div className="flex-1 overflow-y-auto">
      <div className="w-full px-8 py-10">
        <Outlet />
      </div>
    </div>
  </div>
);

}

export default Dashboard