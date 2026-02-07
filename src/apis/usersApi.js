import { http } from "./http";

export const usersApi = {
    getAllUsers: ()=> http.get("/users"),
    getUserCount: ()=> http.get("/users/count"),
    getMyProfile: ()=> http.get("/users/profile"),
    deleteUser: (userId)=>http.delete(`/users/${userId}`),
    updateUserRole: (userId, role)=>http.patch(`/users/${userId}/role`, role)
}