const IssueFilterBar = () => {
  return (
    <div className="bg-white p-4 rounded-lg shadow flex items-center gap-4">
      
      {/* Search */}
      <input
        type="text"
        placeholder="Search issues..."
        defaultValue=""
        className="flex-1 px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {/* Status */}
      <select
        defaultValue=""
        className="px-3 py-2 border rounded-md text-sm"
      >
        <option value="">All Status</option>
        <option value="OPEN">Open</option>
        <option value="IN_PROGRESS">In Progress</option>
        <option value="DONE">Done</option>
      </select>

      {/* Priority */}
      <select
        defaultValue=""
        className="px-3 py-2 border rounded-md text-sm"
      >
        <option value="">All Priority</option>
        <option value="HIGH">High</option>
        <option value="MEDIUM">Medium</option>
        <option value="LOW">Low</option>
      </select>

      {/* Assignee (optional but professional) */}
      <select
        defaultValue=""
        className="px-3 py-2 border rounded-md text-sm"
      >
        <option value="">All Assignees</option>
        <option>Rahul</option>
        <option>Amit</option>
        <option>Neha</option>
      </select>

      {/* Clear */}
      <button className="px-4 py-2 bg-gray-200 rounded-md text-sm hover:bg-gray-300">
        Clear
      </button>
    </div>
  );
};

export default IssueFilterBar;