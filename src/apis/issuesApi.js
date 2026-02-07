import { http } from "./http";

export const issuesApi ={
    getIssueCount: ()=> http.get("/projects/issues/count"),

    getProjectAllIssues: (projectId)=>http.get(`/projects/${projectId}/issues`),

    createIssue: (projectId, issueDetails)=> http.post(`/projects/${projectId}/issues`, issueDetails),

    getIssueOverview: (projectId)=> http.get(`/projects/${projectId}/issues/overview`),

    assignIssue: (projectId, issueId, userId)=> http.patch(`/projects/${projectId}/issues/${issueId}/user/${userId}`),

    getAssignedIssues: ()=> http.get("/projects/issues/assigned"),

    createIssueComment: (issueId, commentDetails)=> http.post(`/projects/issues/${issueId}/comments`, commentDetails),

    getIssueComments: (issueId)=> http.get(`/projects/issues/${issueId}/comments`),

    changeIssueStatus: (issueId, issueStatus)=> http.patch(`/projects/issues/${issueId}/status`, issueStatus),
}