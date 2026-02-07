import { Link, NavLink } from "react-router-dom"
import { useAuthContext } from "../context/AuthContext"



const Sidebar = ({role="developer"}) => {

    const {logout} = useAuthContext();
    

    const menus = {
        system_admin: [{name:"Dashboard", path:"/sys-admin/dashboard"},{name:"Users", path:"/sys-admin/users"}],
        admin:[{name:"Profile", path:"/admin/profile"},{name: "Dashboard", path:"/admin/dashboard"}, {name: "Projects", path:"/admin/projects"}, {name: "Create Project", path:"/admin/create-project"}, {name: "Users", path:"/admin/users"}],
        manager: [{name:"Profile", path:"/manager/profile"}, {name: "Dashboard", path:"/manager/dashboard"}, {name:"Project Details", path:"/project/1"}, {name:"Create Issue", path:"/manager/create-issue"}, {name: "Issues", path:"/manager/issues"}, {name: "Team", path:"/manager/team"}],
        developer: [{name:"Profile", path:"/developer/profile"}, {name:"My Issues", path:"/developer/issues"}, {name: "Kanban Board", path: "/developer/board"}]
    }

    

  return (
   <aside className="h-screen w-60 bg-gray-900 text-white flex flex-col fixed shadow-xl">
  {/* App name */}
  <div className="px-6 py-5 border-b border-gray-800">
    <h3 className="text-2xl font-bold tracking-tight">
      Issue<span className="text-blue-500">Flow</span>
    </h3>
    <p className="text-xs text-gray-400 uppercase mt-1 tracking-wide">
      {role}
    </p>
  </div>

  {/* Menu */}
  <nav className="flex-1 px-3 py-4 space-y-1">
    {menus[role].map((item) => (
      <NavLink
        key={item.name}
        to={item.path}
        className={({ isActive }) =>
          `flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium
           transition-all duration-200
           ${
             isActive
               ? "bg-blue-600 text-white shadow"
               : "text-gray-300 hover:bg-gray-800 hover:text-white"
           }`
        }
      >
        {/* Optional icon space */}
        <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />
        <span>{item.name}</span>
      </NavLink>
    ))}
  </nav>

  {/* Footer */}
  <div className="border-t border-gray-800">
    <button
      onClick={logout}
      className="w-full text-left px-6 py-3 text-sm font-semibold
                 text-red-400 hover:bg-gray-800 hover:text-red-300
                 transition"
    >
      Log out
    </button>

    <div className="px-6 py-3 text-xs text-gray-500">
      © 2026 IssueFlow
    </div>
  </div>
</aside>

  )
}

export default Sidebar
