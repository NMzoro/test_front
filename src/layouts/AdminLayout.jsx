import React, { useState, useEffect, useMemo, useContext } from 'react';
import HeaderAdmin from '../components/admin/HeaderAdmin';
import SideBarAdmin from '../components/admin/SideBarAdmin';
import '../assets/css/global.css';
import { Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import Loader from '../components/Loader';
import { Toaster } from 'react-hot-toast';

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);
  const {user,loading,logoutUser} = useContext(AuthContext)
  if(loading)return <div><Loader/></div>
  if(!user || user.role!== 'admin')return <Navigate to='/auth/login'/>

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      setSidebarOpen(!mobile);
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  // Memoriser le rendu du Outlet pour qu'il ne se remonte pas à chaque re-render
  const outletContent = useMemo(() => <Outlet />, []);

  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen antialiased overflow-x-hidden">
      <Toaster
        position="top-center"
        reverseOrder={false}
      />
      <HeaderAdmin user={user} logout={logoutUser} toggleSidebar={toggleSidebar} />
      <SideBarAdmin isOpen={sidebarOpen} isMobile={isMobile} />
      
      <main 
        id="mainContent" 
        className="sidebar-transition pt-16 transition-all duration-300 ease-in-out" 
        style={{ marginLeft: isMobile ? 0 : (sidebarOpen ? 300 : 80) }}
      >
        <div className="p-4 lg:p-8 main-content-container">
          <div className="max-w-8xl mx-auto">
            {outletContent}
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
