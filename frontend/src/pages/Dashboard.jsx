import { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import AuthContext from '../context/AuthContext';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [message, setMessage] = useState({ text: '', type: '' });
  const [fetchingTasks, setFetchingTasks] = useState(true);
  const [creatingTask, setCreatingTask] = useState(false);
  const { user, logout } = useContext(AuthContext);

  useEffect(() => {
    fetchTasks();
  }, []);

  const showMessage = (text, type = 'success') => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 3000);
  };

  const fetchTasks = async () => {
    setFetchingTasks(true);
    try {
      const { data } = await api.get('/tasks');
      setTasks(data);
    } catch (error) {
      showMessage('Error fetching tasks', 'error');
    } finally {
      setFetchingTasks(false);
    }
  };

  const createTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setCreatingTask(true);
    try {
      const { data } = await api.post('/tasks', { title, description });
      setTasks([...tasks, data]);
      setTitle('');
      setDescription('');
      showMessage('Task created successfully!');
    } catch (error) {
      showMessage('Error creating task', 'error');
    } finally {
      setCreatingTask(false);
    }
  };

  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks(tasks.filter((task) => task._id !== id));
      showMessage('Task deleted');
    } catch (error) {
      showMessage('Error deleting task', 'error');
    }
  };

  const toggleStatus = async (task) => {
    try {
      const newStatus = task.status === 'pending' ? 'completed' : 'pending';
      const { data } = await api.put(`/tasks/${task._id}`, { status: newStatus });
      setTasks(tasks.map((t) => (t._id === task._id ? data : t)));
      showMessage(`Task marked as ${newStatus}`);
    } catch (error) {
      showMessage('Error updating task', 'error');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Navbar */}
      <nav className="bg-white/5 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold text-white">
            📋 <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">TaskManager</span>
          </h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-300">
              {user?.email}
              <span className="ml-2 px-2 py-0.5 text-xs rounded-full bg-blue-500/30 text-blue-300 border border-blue-500/30">
                {user?.role}
              </span>
            </span>
            <button
              onClick={logout}
              className="px-4 py-2 text-sm bg-white/10 hover:bg-white/20 text-gray-300 rounded-lg border border-white/10 transition"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Toast Message */}
        {message.text && (
          <div className={`mb-6 px-4 py-3 rounded-lg text-sm border ${
            message.type === 'error'
              ? 'bg-red-500/20 border-red-500/50 text-red-200'
              : 'bg-green-500/20 border-green-500/50 text-green-200'
          }`}>
            {message.text}
          </div>
        )}

        {/* Create Task Form */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 mb-8">
          <h2 className="text-lg font-semibold text-white mb-4">Create New Task</h2>
          <form onSubmit={createTask} className="flex flex-col sm:flex-row gap-3">
            <input
              placeholder="Task title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              disabled={creatingTask}
              className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition disabled:opacity-50"
            />
            <input
              placeholder="Description (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={creatingTask}
              className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={creatingTask}
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-blue-500/25 transition-all duration-200 whitespace-nowrap disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {creatingTask ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                  </svg>
                  Adding...
                </>
              ) : (
                '+ Add Task'
              )}
            </button>
          </form>
        </div>

        {/* Task List */}
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-white mb-4">
            {user?.role === 'admin' ? 'All Tasks' : 'Your Tasks'}
            {!fetchingTasks && <span className="ml-2 text-sm text-gray-400 font-normal">({tasks.length})</span>}
          </h2>

          {fetchingTasks ? (
            <div className="bg-white/5 rounded-2xl p-12 text-center border border-white/10">
              <svg className="animate-spin h-10 w-10 text-blue-400 mx-auto mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
              </svg>
              <p className="text-gray-400 text-lg">Loading tasks...</p>
              <p className="text-gray-500 text-xs mt-2 animate-pulse">Server may take a moment to wake up on first request</p>
            </div>
          ) : tasks.length === 0 ? (
            <div className="bg-white/5 rounded-2xl p-12 text-center border border-white/10">
              <p className="text-gray-400 text-lg">No tasks yet. Create one above!</p>
            </div>
          ) : (
            tasks.map((task) => (
              <div
                key={task._id}
                className={`bg-white/10 backdrop-blur-sm rounded-xl p-5 border transition-all duration-200 hover:bg-white/15 ${
                  task.status === 'completed'
                    ? 'border-green-500/30'
                    : 'border-white/10'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className={`font-semibold text-white ${task.status === 'completed' ? 'line-through opacity-60' : ''}`}>
                        {task.title}
                      </h3>
                      <span className={`px-2 py-0.5 text-xs rounded-full ${
                        task.status === 'completed'
                          ? 'bg-green-500/20 text-green-300 border border-green-500/30'
                          : 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30'
                      }`}>
                        {task.status}
                      </span>
                    </div>
                    {task.description && (
                      <p className="text-gray-400 text-sm">{task.description}</p>
                    )}
                    {user?.role === 'admin' && task.user && (
                      <p className="text-xs text-gray-500 mt-1">
                        Owner: {task.user.email || task.user}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => toggleStatus(task)}
                      className={`px-3 py-1.5 text-xs rounded-lg border transition ${
                        task.status === 'pending'
                          ? 'bg-green-500/10 text-green-300 border-green-500/30 hover:bg-green-500/20'
                          : 'bg-yellow-500/10 text-yellow-300 border-yellow-500/30 hover:bg-yellow-500/20'
                      }`}
                    >
                      {task.status === 'pending' ? '✓ Complete' : '↩ Reopen'}
                    </button>
                    <button
                      onClick={() => deleteTask(task._id)}
                      className="px-3 py-1.5 text-xs bg-red-500/10 text-red-300 border border-red-500/30 rounded-lg hover:bg-red-500/20 transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
