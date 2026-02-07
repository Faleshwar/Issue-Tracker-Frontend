import { Route, Routes } from "react-router-dom"
import PublicRoutes from "./pages/PublicRoutes"
import Login from "./pages/Login"
import Register from "./pages/Register"
import ProtectedRoute from "./pages/ProtectedRoute"
import Workspace from "./pages/Workspace"
import PageNotFound from "./pages/PageNotFound"
import Issues from "./pages/manager/Issues"
import Projects from "./pages/admin/Projects"
import Users from "./pages/admin/Users"
import ManagerDashboard from "./pages/manager/ManagerDashboard"
import AdminDashboard from "./pages/admin/AdminDashboard"
import Team from "./pages/manager/Team"
import MyIssues from "./pages/developer/MyIssues"
import CreateNewProject from "./pages/admin/CreateNewProject"
import { useAuthContext } from "./context/AuthContext"
import CreateIssue from "./pages/manager/CreateIssue"
import Comment from "./pages/general/Comment"
import Kanban from "./components/Kanban"
import ProjectDetails from "./pages/general/ProjectDetails"
import Profile from "./pages/general/Profile"

function App() {

  const {role} = useAuthContext();
  


  return (
    <>
      <Routes>

        <Route element={<PublicRoutes role={role} />}>
          <Route path="/" element={<Login/>}/>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        <Route element={<ProtectedRoute  />}>
          <Route element={<Workspace role={role} />}>
            {/* System Admin */}
            <Route path="/sys-admin/dashboard" element={<AdminDashboard/>}/>
            <Route path="/sys-admin/users" element={<Users/>}/>

            {/* Admin */}
            <Route path="/admin/projects" element={<Projects/>}/>
            <Route path="/admin/users" element={<Users/>}/>
            <Route path="/admin/create-project" element={<CreateNewProject/>}/>
            <Route path="/admin/dashboard" element={<AdminDashboard/>}/>
            
            {/* Manager */}
            <Route path="/manager/dashboard" element={<ManagerDashboard/>}/>
            <Route path="/manager/issues" element={<Issues/>}/>
            <Route path="/manager/create-issue" element={<CreateIssue/>}/>
            <Route path="/manager/team" element={<Team/>}/>
            

            {/* Developer */}
            <Route path="/developer/issues" element={<MyIssues/>} />
            <Route path="/developer/board" element={<Kanban/>} />
            

            {/* Common */}
             <Route path="/comment/:issueId" element={<Comment/>}/>
             <Route path={`/${role}/profile`} element={<Profile/>}/>
             <Route path="/project/:projectId" element={<ProjectDetails/>}/>
          </Route>

         
        </Route>



        <Route path="*" element={<PageNotFound />} />

      </Routes>
    </>
  )
}

export default App
