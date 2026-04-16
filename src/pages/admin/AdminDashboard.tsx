import { Link, useNavigate } from 'react-router-dom';
import { Plus, Edit2, Trash2, Home, FileJson } from 'lucide-react';
import { useTaskStore, TaskData } from '../../store/useTaskStore';

function AdminDashboard() {
  const { tasks, deleteTask } = useTaskStore();
  const navigate = useNavigate();

  const handleExport = (taskId: string) => {
    const task = tasks.find((t: TaskData) => t.taskId === taskId);
    if (!task) return;
    const blob = new Blob([JSON.stringify(task, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${taskId}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Header */}
      <header className="bg-indigo-600 text-white p-6 shadow-md">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="hover:text-indigo-200 transition-colors">
              <Home size={24} />
            </Link>
            <h1 className="text-2xl font-bold">星启航 - 任务管理大厅</h1>
          </div>
          <button 
            onClick={() => navigate('/admin/create')}
            className="flex items-center gap-2 bg-white text-indigo-600 px-4 py-2 rounded-lg font-bold shadow-sm hover:bg-indigo-50 transition-colors"
          >
            <Plus size={20} />
            新建任务
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto p-6 mt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tasks.map((task: TaskData) => (
            <div key={task.taskId} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col">
              <div className="mb-4 flex-1">
                <h2 className="text-xl font-bold text-gray-800 mb-1">{task.title}</h2>
                <p className="text-sm text-gray-500 font-mono">{task.taskId}</p>
                <div className="mt-4 inline-flex items-center bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium">
                  {task.steps.length} 个步骤 · {task.totalItemsToProcess} 次循环
                </div>
              </div>
              
              <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100">
                <div className="flex gap-2">
                  <button 
                    onClick={() => navigate(`/admin/edit/${task.taskId}`)}
                    className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    title="编辑任务"
                  >
                    <Edit2 size={20} />
                  </button>
                  <button 
                    onClick={() => handleExport(task.taskId)}
                    className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                    title="导出 JSON"
                  >
                    <FileJson size={20} />
                  </button>
                </div>
                <div className="flex gap-2">
                  <Link 
                    to={`/task/${task.taskId}`}
                    className="px-4 py-2 bg-indigo-50 text-indigo-600 rounded-lg text-sm font-bold hover:bg-indigo-100 transition-colors"
                  >
                    体验端
                  </Link>
                  <button 
                    onClick={() => {
                      if(window.confirm('确定要删除这个任务吗？')) {
                        deleteTask(task.taskId);
                      }
                    }}
                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="删除"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}

          {tasks.length === 0 && (
            <div className="col-span-full p-12 text-center text-gray-500 bg-white rounded-2xl border-2 border-dashed border-gray-200">
              <p className="text-lg">暂无配置的任务</p>
              <button 
                onClick={() => navigate('/admin/create')}
                className="mt-4 text-indigo-600 font-medium hover:underline"
              >
                立即创建一个新任务
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;