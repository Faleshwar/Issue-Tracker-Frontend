import{ useEffect, useState } from 'react'
import { useAppContext } from '../../context/AppContext';
import Modal from '../../components/Modal';
import { useAuthContext } from '../../context/AuthContext';
import Loader from '../../components/Loader';

const Projects = () => {

  const { getProjects, projects, getUsers, users , addMember} = useAppContext();

  const [isOpen, setIsOpen] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState(null);



  const handleOpenDailog =  (e, projectId)=>{
    e.preventDefault();
    setSelectedProjectId(projectId);
    getUsers();
    setIsOpen(true);
  }

  const handleAddMember = (e, memberId)=>{
    e.preventDefault();
    addMember(selectedProjectId, memberId);
  }


  useEffect(() => {
    getProjects();
  }, [])




  return (
    <div className="px-6">
  <div className="flex py-10 flex-wrap justify-center gap-8">
    {projects &&
      projects.map((p) => (
        <div
          key={p.id}
          className="w-80 bg-white rounded-xl border border-gray-200
                     shadow-md hover:shadow-lg transition-shadow duration-300
                     flex flex-col"
        >
          {/* Header */}
          <div className="px-4 py-3 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">
              {p.name}
            </h3>
          </div>

          {/* Description */}
          <div className="px-4 py-3 text-sm text-gray-600 flex-1 leading-relaxed line-clamp-3">
            {p.description.length > 100
              ? p.description.substring(0, 100) + "..."
              : p.description}
          </div>

          {/* Status */}
          <div className="px-4">
            <span className="inline-block px-2.5 py-1 text-xs font-semibold rounded-full
              bg-amber-500/20 text-amber-600 border border-amber-500/30">
              {p.status}
            </span>
          </div>

          {/* Action */}
          <div className="px-4 py-4 mt-2">
            <button
              onClick={(e) => handleOpenDailog(e, p.id)}
              className="w-full px-3 py-2 text-sm font-semibold rounded-lg
                         bg-orange-600 text-white
                         hover:bg-orange-700 transition-colors duration-200"
            >
              Add Members
            </button>
          </div>
        </div>
      ))}
  </div>

  {/* Modal */}
  <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
    <h2 className="text-lg font-semibold mb-4 text-gray-800">
      Project Members
    </h2>

    <div className="space-y-3">
      {users &&
        users.map((u) => (
          <div
            key={u.id}
            className="flex items-center justify-between
                       bg-gray-100 border border-gray-200
                       px-3 py-2 rounded-lg"
          >
            <div>
              <p className="text-sm font-medium text-gray-800">{u.name}</p>
              <span className="inline-block mt-1 text-xs font-semibold
                px-2 py-0.5 rounded-full
                bg-purple-500/20 text-purple-600 border border-purple-500/30">
                {u.userRole}
              </span>
            </div>

            <button
              onClick={(e) => handleAddMember(e, u.id)}
              className="px-3 py-1.5 text-sm font-semibold rounded-md
                         bg-green-600 text-white
                         hover:bg-green-700 transition-colors"
            >
              Add
            </button>
          </div>
        ))}
    </div>
  </Modal>
</div>

  )
}

export default Projects
