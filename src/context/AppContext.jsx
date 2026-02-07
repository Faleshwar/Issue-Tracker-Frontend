import { createContext, useContext, useState } from "react";
import { projectApi } from "../apis/projectApi";
import { usersApi } from "../apis/usersApi";
import { issuesApi } from "../apis/issuesApi";
import toast from "react-hot-toast";

export const AppContext = createContext(null);

export const AppProvider = ({ children }) => {

    const [projects, setProjects] = useState([]);
    const [users, setUsers] = useState([]);
    const [totalUsers, setTotalUsers] = useState(null);
    const [totalIssues, setTotalIssues] = useState(null);
    const [totalProjects, setTotalProjects] = useState(null);
    const [projectMembers, setProjectMembers] = useState([]);
    const [issueOverview, setIssueOverview] = useState({});
    const [assignedIssues, setAssignedIssues] = useState([]);
    const [issueComments, setIssueComments] = useState([])
    const [myProject, setMyProject] = useState({});
    const [issues, setIssues] = useState([]);


    const getProjects = async () => {
        try {
            const res = await projectApi.getProject();
            if (res.status === 200) {
                setProjects(res.data);
            }
            
        } catch (err) {
            console.error(err);
        }
    }

    const getUsers = async () => {
       
        try{
            const res = await usersApi.getAllUsers();
            // console.log(res.data);
            if (res.status === 200) {
                setUsers(res.data);
            }

        } catch (err) {
            console.error(err);
        }
    }

    const getUsersCount = async () => {

        try {
            const res = await usersApi.getUserCount();
            if (res.status === 200) {
                setTotalUsers(res.data.totalUsers);
            }
        } catch (err) {
            console.error(err);
        }
    }

    const getIssueCount = async () => {
        try {
            const res = await issuesApi.getIssueCount();
            if (res.status === 200) {
                setTotalIssues(res.data.totalIssues);
            }
        } catch (err) {
            console.error(err);
        }
        
    }

    const getProjectCount = async () => {
        try {
            const res = await projectApi.getProjectsCount();
            if (res.status === 200) {
                setTotalProjects(res.data.totalProjects);
            }
        } catch (err) {
            console.error(err);
        }
    }

    const projectIssues = async (projectId) => {
        
        try {
            const res = await issuesApi.getProjectAllIssues(projectId);
            if (res.status === 200) {
                setIssues(res.data);
            }

        } catch (err) {
            console.error(err);
        }
    }

    const addMember = async (projectId, memberId) => {
        
        try {
            const res = await projectApi.addMemberToProject(projectId, memberId);
            if (res.status === 200) {
                toast.success("Member added successfully");
            }
        } catch (err) {
            toast.error("Failed to add member");
            console.error(err);
        }
    }

    const getProjectMembers = async (projectId) => {
        
        try {
            const res = await projectApi.getAllProjectMembers(projectId);
            if (res.status === 200) {
                setProjectMembers(res.data);
            }
        } catch (err) {
            console.error(err);
        }
    }

    const createProject = async (projectDetails) => {
    
        try {
            const res = await projectApi.createProject(projectDetails);
            if (res.status === 201) {
                toast.success("Project created successfully");
            }
        } catch (err) {
            toast.error("Failed to create project")
            console.error(err);
        }
    }

    const getIssueOverview = async (projectId) => {
        
        try {
            const res = await issuesApi.getIssueOverview(projectId);
            if (res.status === 200) {
                //console.log(res)
                setIssueOverview(res.data);
            }
        } catch (err) {
            console.error(err);
        }
    }

    const createIssue = async (projectId, issueDetails) => {
        
        try {
            const res = await issuesApi.createIssue(projectId, issueDetails);
            if (res.status === 201) {
                toast.success("Issue created successfully");
            }
        } catch (err) {
            toast.error("Failed to create issue");
            console.error(err);
        }
    }

    const assignIssue = async (projectId, issueId, userId)=>{
        
        try {
            const res = await issuesApi.assignIssue(projectId, issueId, userId);
          
            if (res.status === 200) {
                toast.success("Issue assigned successfully");
                console.log(res)
            }
        } catch (err) {
            console.error(err);
        }
    }

    const getAssignedIssues = async ()=>{
        
        try {
            const res = await issuesApi.getAssignedIssues();
            if (res.status === 200) {
                setAssignedIssues(res.data);
            }
        } catch (err) {
            console.error(err);
        }
    }

    const getIssueComments = async (issueId)=>{
        
        try{
            const res = await issuesApi.getIssueComments(issueId);
            if(res.status === 200){
                setIssueComments(res.data)
            }
        }catch(err){
            console.error(err.message);
        }
    }

    const createComment = async (issueId, issueDetails)=>{
        
        try{
            const res = await issuesApi.createIssueComment(issueId, issueDetails);
            if(res.status === 201){
                setIssueComments([...issueComments, res.data]);
            }
        }catch(err){
            console.error(err);
        }
    }

    const getProjectDetails = async (projectId)=>{
        
        try{
            const res = await projectApi.getProjectDetails(projectId);
            setMyProject(res.data);
        }catch(err){
            console.error(err);
        }
    }

    const changeIssueStatus = async (issueId, issueStatus)=>{
        
         try{
            const res = await issuesApi.changeIssueStatus(issueId, {issueStatus: issueStatus});
            if(res.status === 200){
                toast.success("Issue status updated successfully");
            }
        }catch(err){
            toast.error("Failed to update issue status");
            console.error(err);
        }
    }

    const deleteUser = async (userId)=>{
        try{
            const res = await usersApi.deleteUser(userId);
            if(res.status === 200){
                setUsers(users.filter(u=>u.id!==userId));
                toast.success("User deleted successfully");
            }
            
        }catch(err){
            toast.error("Failed to delete user");
            console.error(err);
        }
    }

    const updateRole = async (userId, role)=>{
        try{
            const res = await usersApi.updateUserRole(userId, {userRole: role});
            if(res.status === 200){
                setUsers(users.map(u=>u.id===userId?{...u, userRole: role}:u));
                toast.success("User role updated successfully");
            }
            
        }catch(err){
            toast.error("Failed to update user role");
            console.error(err);
        }
    }



    return <AppContext.Provider value={{ getProjects, updateRole, deleteUser, setAssignedIssues, changeIssueStatus, getProjectDetails, myProject, createComment, issueComments, getIssueComments, getAssignedIssues, assignIssue, assignedIssues, issueOverview, getIssueOverview, createIssue, createProject, getProjectMembers, projectMembers, addMember, projectIssues, issues, projects, users, getUsers, getUsersCount, totalUsers, totalIssues, totalProjects, getIssueCount, getProjectCount }}>{children}</AppContext.Provider>
}

export const useAppContext = () => useContext(AppContext);