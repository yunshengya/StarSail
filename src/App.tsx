import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { Settings, PlayCircle } from 'lucide-react';
import ClientTask from './pages/ClientTask';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminEditor from './pages/admin/AdminEditor';

function Portal() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
      <div className="max-w-2xl w-full bg-white rounded-3xl p-12 shadow-xl text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">星启航 (StarSail)</h1>
        <p className="text-xl text-gray-500 mb-12">零认知负担的工作向导与任务配置系统</p>
        
        <div className="grid md:grid-cols-2 gap-6">
          <Link 
            to="/admin" 
            className="flex flex-col items-center p-8 bg-indigo-50 rounded-2xl hover:bg-indigo-100 transition-colors border-2 border-transparent hover:border-indigo-200 group"
          >
            <Settings size={48} className="text-indigo-600 mb-4 group-hover:rotate-90 transition-transform duration-500" />
            <h2 className="text-2xl font-bold text-indigo-900 mb-2">带教老师 / 管理端</h2>
            <p className="text-indigo-700 font-medium">配置与管理任务流</p>
          </Link>
          
          <Link 
            to="/task/check_expired_bread" 
            className="flex flex-col items-center p-8 bg-blue-50 rounded-2xl hover:bg-blue-100 transition-colors border-2 border-transparent hover:border-blue-200 group"
          >
            <PlayCircle size={48} className="text-blue-600 mb-4 group-hover:scale-110 transition-transform duration-300" />
            <h2 className="text-2xl font-bold text-blue-900 mb-2">心障青年 / 员工端</h2>
            <p className="text-blue-700 font-medium">体验极简工作向导</p>
          </Link>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Portal />} />
        <Route path="/task/:taskId" element={<ClientTask />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/create" element={<AdminEditor />} />
        <Route path="/admin/edit/:taskId" element={<AdminEditor />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;