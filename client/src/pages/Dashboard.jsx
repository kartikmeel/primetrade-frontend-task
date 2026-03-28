import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  
  // Get user info from local storage
  const user = JSON.parse(localStorage.getItem('user'));

  // 1. Fetch all tasks for the logged-in user
  const fetchTasks = async () => {
    try {
      const { data } = await API.get('/tasks');
      setTasks(data.tasks);
    } catch (err) {
      console.error("Error fetching tasks:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // 2. Create a new task
  const handleCreateTask = async (e) => {
    e.preventDefault();
    try {
      await API.post('/tasks', { title, description });
      setTitle('');
      setDescription('');
      fetchTasks(); // Refresh list immediately
    } catch (err) {
      alert('Failed to create task');
    }
  };

  // 3. Delete a task
  const handleDeleteTask = async (id) => {
    if (!window.confirm("Permanent delete? This cannot be undone.")) return;
    try {
      await API.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      alert("Delete failed");
    }
  };

  // 4. Update task status (Pending <-> Completed)
  const handleToggleStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === 'PENDING' ? 'COMPLETED' : 'PENDING';
    try {
      await API.put(`/tasks/${id}`, { status: newStatus });
      fetchTasks();
    } catch (err) {
      alert("Update failed");
    }
  };

  // 5. Logout
  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex font-sans">
      {/* --- Sidebar --- */}
      <aside className="w-72 bg-slate-900/40 border-r border-slate-800 p-8 hidden lg:flex flex-col backdrop-blur-md">
        <h2 className="text-2xl font-black text-white mb-10 tracking-tighter italic">
          PRIME<span className="text-indigo-500">TRADE</span>
        </h2>
        <nav className="flex-1 space-y-2">
          <div className="flex items-center space-x-3 bg-indigo-600/10 text-indigo-400 p-3 rounded-xl border border-indigo-500/20 shadow-lg shadow-indigo-500/5">
            <span className="font-bold">Sprints & Tasks</span>
          </div>
          <div className="flex items-center space-x-3 text-slate-600 p-3 rounded-xl hover:bg-slate-800/30 transition-all cursor-not-allowed">
            <span>Project Settings</span>
          </div>
        </nav>
        <div className="mt-auto p-5 bg-slate-900/80 rounded-2xl border border-slate-800 shadow-xl">
          <p className="text-[10px] text-slate-500 uppercase font-black mb-1">Authenticated As</p>
          <p className="text-sm text-slate-300 truncate font-medium mb-3">{user?.email}</p>
          <button 
            onClick={handleLogout}
            className="w-full py-2 rounded-lg text-xs font-bold bg-red-500/10 text-red-500 border border-red-500/20 hover:bg-red-500 hover:text-white transition-all"
          >
            Logout Session
          </button>
        </div>
      </aside>

      {/* --- Main Dashboard Area --- */}
      <main className="flex-1 p-6 lg:p-12 overflow-y-auto">
        <div className="max-w-5xl mx-auto">
          <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-4xl lg:text-5xl font-extrabold text-white mb-3">Project Hub</h1>
              <p className="text-slate-400 max-w-md">Engineering dashboard for real-time task management and deployment tracking.</p>
            </div>
            <div className="bg-slate-900 px-6 py-3 rounded-2xl border border-slate-800 text-sm font-bold">
              Active Tasks: <span className="text-indigo-400 ml-1">{tasks.length}</span>
            </div>
          </header>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
            {/* --- Left Column: Create Form --- */}
            <div className="xl:col-span-1">
              <div className="sticky top-10 bg-slate-900 border border-slate-800 p-8 rounded-[2rem] shadow-2xl">
                <h3 className="text-xl font-bold mb-6 text-white">Initialize Task</h3>
                <form onSubmit={handleCreateTask} className="space-y-4">
                  <div>
                    <input 
                      type="text" 
                      placeholder="Task Identifier" 
                      value={title} 
                      onChange={(e) => setTitle(e.target.value)} 
                      className="w-full bg-slate-800/40 border border-slate-700 rounded-xl p-4 text-white outline-none focus:border-indigo-500 transition-all placeholder:text-slate-600" 
                      required 
                    />
                  </div>
                  <div>
                    <textarea 
                      placeholder="Documentation / Notes..." 
                      value={description} 
                      onChange={(e) => setDescription(e.target.value)} 
                      className="w-full bg-slate-800/40 border border-slate-700 rounded-xl p-4 text-white outline-none focus:border-indigo-500 h-40 resize-none transition-all placeholder:text-slate-600" 
                    />
                  </div>
                  <button type="submit" className="w-full bg-white text-black font-black py-4 rounded-xl hover:bg-indigo-500 hover:text-white transition-all transform active:scale-95 shadow-xl shadow-indigo-500/10 uppercase tracking-widest text-xs">
                    Commit to Sprint
                  </button>
                </form>
              </div>
            </div>

            {/* --- Right Column: Task Cards --- */}
            <div className="xl:col-span-2 space-y-6">
              {loading ? (
                <div className="animate-pulse space-y-4">
                  <div className="h-32 bg-slate-900 rounded-3xl w-full border border-slate-800"></div>
                  <div className="h-32 bg-slate-900 rounded-3xl w-full border border-slate-800"></div>
                </div>
              ) : tasks.length === 0 ? (
                <div className="border-2 border-dashed border-slate-800 rounded-[2.5rem] py-24 text-center">
                  <p className="text-slate-600 font-bold uppercase tracking-widest text-sm">Waiting for task injection...</p>
                </div>
              ) : (
                tasks.map((task) => (
                  <div key={task.id} className="group bg-slate-900/80 border border-slate-800 p-8 rounded-[2rem] hover:border-indigo-500/50 transition-all relative overflow-hidden shadow-xl">
                    <div className="flex justify-between items-start mb-6">
                      <div className="max-w-[75%]">
                        <h4 className="text-2xl font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">
                          {task.title}
                        </h4>
                        <p className="text-slate-400 leading-relaxed text-sm line-clamp-3">
                          {task.description || "No documentation provided."}
                        </p>
                      </div>
                      <span className={`text-[10px] font-black uppercase tracking-[2px] px-4 py-1.5 rounded-full border ${
                        task.status === 'COMPLETED' 
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                        : 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20'
                      }`}>
                        {task.status}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 mt-8 pt-6 border-t border-slate-800">
                      <button 
                        onClick={() => handleToggleStatus(task.id, task.status)}
                        className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all border ${
                          task.status === 'COMPLETED' 
                          ? 'bg-slate-800 border-slate-700 text-slate-400 hover:text-white' 
                          : 'bg-indigo-600 border-indigo-500 text-white hover:bg-indigo-500'
                        }`}
                      >
                        {task.status === 'COMPLETED' ? 'Reopen Task' : 'Finalize Task'}
                      </button>
                      <button 
                        onClick={() => handleDeleteTask(task.id)}
                        className="p-3 bg-red-500/10 text-red-500 border border-red-500/20 rounded-xl hover:bg-red-500 hover:text-white transition-all shadow-lg shadow-red-500/5"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                      </button>
                    </div>

                    {/* Progress Indicator */}
                    <div className="absolute bottom-0 left-0 h-1.5 bg-slate-800 w-full overflow-hidden">
                       <div className={`h-full transition-all duration-700 ease-out ${
                         task.status === 'COMPLETED' 
                         ? 'w-full bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]' 
                         : 'w-1/4 bg-indigo-500'
                       }`}></div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;