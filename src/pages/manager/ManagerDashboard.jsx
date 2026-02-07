import React, { useEffect } from 'react'
import { useAppContext } from '../../context/AppContext'
import { useUserContext } from '../../context/UserContext';
import { useAuthContext } from '../../context/AuthContext';

const ManagerDashboard = () => {

  const { issueOverview, getIssueOverview } = useAppContext();
  const {role} = useAuthContext();

  const { myProjectId } = useUserContext();

  useEffect(() => {

    if (myProjectId) {
      getIssueOverview(myProjectId);
    }

  }, [myProjectId, role])



  return (
    <div className="m-6 grid grid-cols-3 gap-8">
  {/* Total Issues */}
  <div className="h-56 rounded-2xl bg-gradient-to-br from-gray-700 to-gray-800
                  shadow-lg p-6 text-white
                  hover:scale-[1.02] transition-transform">
    <div className="flex flex-col h-full justify-center text-center">
      <h2 className="text-5xl font-bold tracking-tight">
        {issueOverview.totalIssues}
      </h2>
      <p className="mt-3 text-lg text-gray-300 font-medium">
        Total Issues
      </p>
    </div>
  </div>

  {/* Solved Issues */}
  <div className="h-56 rounded-2xl bg-gradient-to-br from-emerald-700 to-emerald-800
                  shadow-lg p-6 text-white
                  hover:scale-[1.02] transition-transform">
    <div className="flex flex-col h-full justify-center text-center">
      <h2 className="text-5xl font-bold tracking-tight">
        {issueOverview.solvedIssues}
      </h2>
      <p className="mt-3 text-lg text-emerald-200 font-medium">
        Solved Issues
      </p>
    </div>
  </div>

  {/* Members */}
  <div className="h-56 rounded-2xl bg-gradient-to-br from-indigo-700 to-indigo-800
                  shadow-lg p-6 text-white
                  hover:scale-[1.02] transition-transform">
    <div className="flex flex-col h-full justify-center text-center">
      <h2 className="text-5xl font-bold tracking-tight">
        {issueOverview.totalMembers}
      </h2>
      <p className="mt-3 text-lg text-indigo-200 font-medium">
        Project Members
      </p>
    </div>
  </div>
</div>

  )
}

export default ManagerDashboard
