import {http} from "./http";

export const projectApi = {
    getProject: ()=> http.get("/projects"),

    getProjectsCount: ()=> http.get("/projects/count"),

    getProjectDetails: (projectId)=> http.get(`/projects/${projectId}`),

    addMemberToProject: (projectId, memberId)=> http.patch(`projects/${projectId}/${memberId}`),

    removeMemberFromProject: (projectId, memberId)=> http.delete(`/projects/${projectId}/${memberId}`),

    getAllProjectMembers: (projectId)=> http.get(`/projects/${projectId}/members`),

    createProject: (projectDetails)=> http.post("/projects", projectDetails),

    getProjectId: ()=> http.get("/manager"),
}