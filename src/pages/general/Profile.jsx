import React, { useEffect } from 'react'
import { useUserContext } from '../../context/UserContext';

const Profile = () => {

    const {myProfile, getMyProfile} = useUserContext();
    

    useEffect(()=>{
      getMyProfile();
    }, [])

   
    
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white rounded-xl shadow-md w-full max-w-md p-6">

        {/* Avatar */}
        <div className="flex justify-center mb-4">
          <div className="h-20 w-20 rounded-full bg-blue-500 flex items-center justify-center text-white text-2xl font-bold">
            {myProfile.name?.charAt(0)}
          </div>
        </div>

        {/* User Info */}
        <div className="text-center space-y-2">
          <h2 className="text-xl font-semibold">{myProfile.name}</h2>
          <p className="text-gray-600">{myProfile.email}</p>

          <span className="inline-block px-3 py-1 text-sm rounded-full bg-blue-100 text-blue-700">
            {myProfile.userRole}
          </span>

          <p className="text-sm text-gray-500">
            Status: <span className="font-medium">
                {myProfile.active ? "Active":"Inactive"}
            </span>
          </p>

          <p className="text-sm text-gray-500">
            Joined on 1 Aug, 2025
          </p>
        </div>

      </div>
    </div>
  )
}

export default Profile
