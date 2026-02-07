import React, { useEffect } from 'react'
import { useAppContext } from '../../context/AppContext';
import { jwtDecode } from 'jwt-decode';
import { useAuthContext } from '../../context/AuthContext';
import Loader from '../../components/Loader';

const AdminDashboard = () => {

  const {totalUsers, getUsersCount, totalIssues, totalProjects, getIssueCount, getProjectCount} = useAppContext();


  

  useEffect(()=>{
    getUsersCount();
    getIssueCount();
    getProjectCount();
  },[]);

 

 
  return (
    <div className="m-6 flex gap-8">
  {/* Card */}
  <div className="w-80 h-60 bg-gradient-to-br from-gray-700 to-gray-800
                  rounded-2xl shadow-lg p-5 text-white
                  hover:scale-[1.02] transition-transform">
    <div className="flex flex-col h-full justify-between">
      <div>
        {totalUsers !== null && (
          <h2 className="text-5xl font-bold">{totalUsers}</h2>
        )}
        <h3 className="mt-2 text-lg font-medium text-gray-200">
          Total Users
        </h3>
      </div>

      <div>
        <div className="w-full h-2 bg-gray-600 rounded-full overflow-hidden">
          <div className="w-[45%] h-2 bg-amber-400 rounded-full" />
        </div>
        <p className="mt-2 text-sm text-gray-300">45% growth</p>
      </div>
    </div>
  </div>

  {/* Card */}
  <div className="w-80 h-60 bg-gradient-to-br from-indigo-700 to-indigo-800
                  rounded-2xl shadow-lg p-5 text-white
                  hover:scale-[1.02] transition-transform">
    <div className="flex flex-col h-full justify-between">
      <div>
        {totalProjects !== null && (
          <h2 className="text-5xl font-bold">{totalProjects}</h2>
        )}
        <h3 className="mt-2 text-lg font-medium text-indigo-200">
          Total Projects
        </h3>
      </div>

      <div>
        <div className="w-full h-2 bg-indigo-600 rounded-full overflow-hidden">
          <div className="w-[45%] h-2 bg-amber-400 rounded-full" />
        </div>
        <p className="mt-2 text-sm text-indigo-200">45% growth</p>
      </div>
    </div>
  </div>

  {/* Card */}
  <div className="w-80 h-60 bg-gradient-to-br from-emerald-700 to-emerald-800
                  rounded-2xl shadow-lg p-5 text-white
                  hover:scale-[1.02] transition-transform">
    <div className="flex flex-col h-full justify-between">
      <div>
        {totalIssues !== null && (
          <h2 className="text-5xl font-bold">{totalIssues}</h2>
        )}
        <h3 className="mt-2 text-lg font-medium text-emerald-200">
          Total Issues
        </h3>
      </div>

      <div>
        <div className="w-full h-2 bg-emerald-600 rounded-full overflow-hidden">
          <div className="w-[45%] h-2 bg-amber-400 rounded-full" />
        </div>
        <p className="mt-2 text-sm text-emerald-200">45% growth</p>
      </div>
    </div>
  </div>
</div>

  )
}

export default AdminDashboard
