const Topbar = () => {
  return (
    <header className="h-14 bg-gray-900 text-white flex items-center justify-between px-6 border-b border-gray-700">
      <h2 className="font-semibold">Dashboard</h2>

      {/* Right section */}
      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-300">Rahul</span>
        <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center">
          👤
        </div>
      </div>
    </header>
  );
};

export default Topbar;