import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';
import { Save, ArrowLeft, Plus, Trash2, GripVertical } from 'lucide-react';
import { useTaskStore, TaskData, TaskStep } from '../../store/useTaskStore';

const ICONS = ['MapPin', 'BoxSelect', 'Eye', 'CalendarDays', 'CheckCircle2', 'AlertCircle', 'Star'];

function AdminEditor() {
  const { taskId } = useParams<{ taskId: string }>();
  const navigate = useNavigate();
  const { tasks, saveTask } = useTaskStore();
  
  const [task, setTask] = useState<TaskData>({
    taskId: '',
    title: '',
    totalItemsToProcess: 10,
    steps: []
  });

  useEffect(() => {
    if (taskId) {
      const existing = tasks.find(t => t.taskId === taskId);
      if (existing) setTask(existing);
    } else {
      setTask({
        taskId: `task_${Date.now()}`,
        title: '新任务',
        totalItemsToProcess: 10,
        steps: [
          {
            id: uuidv4(),
            step_id: 1,
            type: 'action',
            instruction: '新指令',
            icon: 'CheckCircle2'
          }
        ]
      });
    }
  }, [taskId, tasks]);

  const handleSave = () => {
    if (!task.taskId || !task.title) {
      alert('请填写任务ID和标题');
      return;
    }
    // Update step_ids sequentially
    const updatedTask = {
      ...task,
      steps: task.steps.map((s, idx) => ({ ...s, step_id: idx + 1 }))
    };
    saveTask(updatedTask);
    navigate('/admin');
  };

  const addStep = () => {
    setTask(prev => ({
      ...prev,
      steps: [
        ...prev.steps,
        {
          id: uuidv4(),
          step_id: prev.steps.length + 1,
          type: 'action',
          instruction: '新指令',
          icon: 'CheckCircle2'
        }
      ]
    }));
  };

  const removeStep = (id: string) => {
    setTask(prev => ({
      ...prev,
      steps: prev.steps.filter(s => s.id !== id)
    }));
  };

  const updateStep = (id: string, updates: Partial<TaskStep>) => {
    setTask(prev => ({
      ...prev,
      steps: prev.steps.map(s => s.id === id ? { ...s, ...updates } : s)
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20 font-sans">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/admin')} className="text-gray-500 hover:text-gray-800">
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-xl font-bold text-gray-900">{taskId ? '编辑任务' : '新建任务'}</h1>
          </div>
          <button 
            onClick={handleSave}
            className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2 rounded-lg font-bold hover:bg-indigo-700 transition-colors shadow-sm"
          >
            <Save size={20} /> 保存配置
          </button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-8">
        {/* 基础信息 */}
        <section className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8">
          <h2 className="text-lg font-bold text-gray-800 mb-6 flex items-center">
            <span className="bg-indigo-100 text-indigo-700 w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">1</span>
            基础信息
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">任务 ID (英文/数字)</label>
              <input 
                type="text" 
                value={task.taskId} 
                disabled={!!taskId}
                onChange={e => setTask({...task, taskId: e.target.value})}
                className="w-full border-gray-300 rounded-lg shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2.5 border"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">任务标题</label>
              <input 
                type="text" 
                value={task.title} 
                onChange={e => setTask({...task, title: e.target.value})}
                className="w-full border-gray-300 rounded-lg shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2.5 border"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">循环处理总数 (如: 10个面包)</label>
              <input 
                type="number" 
                value={task.totalItemsToProcess} 
                onChange={e => setTask({...task, totalItemsToProcess: parseInt(e.target.value) || 1})}
                className="w-full md:w-1/3 border-gray-300 rounded-lg shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2.5 border"
              />
            </div>
          </div>
        </section>

        {/* 步骤编排 */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-800 flex items-center">
              <span className="bg-indigo-100 text-indigo-700 w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">2</span>
              步骤编排
            </h2>
            <button 
              onClick={addStep}
              className="flex items-center gap-2 text-indigo-600 font-medium hover:bg-indigo-50 px-3 py-1.5 rounded-lg transition-colors"
            >
              <Plus size={20} /> 新增步骤
            </button>
          </div>

          <div className="space-y-6">
            {task.steps.map((step, index) => (
              <div key={step.id} className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden relative group">
                <div className="absolute top-4 right-4 flex gap-2">
                  <button 
                    onClick={() => removeStep(step.id!)}
                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-3 mb-6 border-b border-gray-100 pb-4">
                    <div className="cursor-move text-gray-300 hover:text-gray-500">
                      <GripVertical size={24} />
                    </div>
                    <span className="text-xl font-bold text-gray-800">步骤 {index + 1}</span>
                  </div>

                  <div className="grid gap-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">步骤类型</label>
                        <select 
                          value={step.type}
                          onChange={e => {
                            const newType = e.target.value as 'action' | 'decision';
                            updateStep(step.id!, { 
                              type: newType,
                              validation: newType === 'decision' 
                                ? { correct: {desc:'', action:''}, error: {desc:'', action:''} } 
                                : undefined 
                            });
                          }}
                          className="w-full border-gray-300 rounded-lg shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2.5 border bg-white"
                        >
                          <option value="action">动作执行 (Action)</option>
                          <option value="decision">判断决策 (Decision)</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">显示图标</label>
                        <select 
                          value={step.icon}
                          onChange={e => updateStep(step.id!, { icon: e.target.value })}
                          className="w-full border-gray-300 rounded-lg shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2.5 border bg-white"
                        >
                          {ICONS.map(i => <option key={i} value={i}>{i}</option>)}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">主指令 (大字体显示)</label>
                      <textarea 
                        value={step.instruction}
                        onChange={e => updateStep(step.id!, { instruction: e.target.value })}
                        className="w-full border-gray-300 rounded-lg shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-3 border text-lg font-medium"
                        rows={2}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">容错提示 (黄色帮助框)</label>
                      <textarea 
                        value={step.helpMessage || ''}
                        onChange={e => updateStep(step.id!, { helpMessage: e.target.value })}
                        className="w-full border-gray-300 rounded-lg shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2.5 border bg-yellow-50 text-gray-800"
                        rows={2}
                        placeholder="选填：如'慢慢看，不着急'"
                      />
                    </div>

                    {step.type === 'decision' && step.validation && (
                      <div className="bg-gray-50 rounded-xl p-5 mt-2 border border-gray-200">
                        <h4 className="text-sm font-bold text-gray-800 mb-4">判断反馈配置</h4>
                        <div className="grid md:grid-cols-2 gap-6">
                          {/* Correct config */}
                          <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
                            <label className="block text-xs font-bold text-green-800 mb-2">✅ 正确项 (描述)</label>
                            <input 
                              type="text" 
                              value={step.validation.correct.desc}
                              onChange={e => updateStep(step.id!, { 
                                validation: { ...step.validation!, correct: { ...step.validation!.correct, desc: e.target.value } } 
                              })}
                              className="w-full border-green-300 rounded focus:ring-green-500 p-2 mb-3 text-sm"
                              placeholder="如：没过期"
                            />
                            <label className="block text-xs font-bold text-green-800 mb-2">✅ 正确项 (动作)</label>
                            <input 
                              type="text" 
                              value={step.validation.correct.action}
                              onChange={e => updateStep(step.id!, { 
                                validation: { ...step.validation!, correct: { ...step.validation!.correct, action: e.target.value } } 
                              })}
                              className="w-full border-green-300 rounded focus:ring-green-500 p-2 text-sm"
                              placeholder="如：放回原位"
                            />
                          </div>

                          {/* Error config */}
                          <div className="bg-red-50 border border-red-200 p-4 rounded-lg">
                            <label className="block text-xs font-bold text-red-800 mb-2">❌ 错误项 (描述)</label>
                            <input 
                              type="text" 
                              value={step.validation.error.desc}
                              onChange={e => updateStep(step.id!, { 
                                validation: { ...step.validation!, error: { ...step.validation!.error, desc: e.target.value } } 
                              })}
                              className="w-full border-red-300 rounded focus:ring-red-500 p-2 mb-3 text-sm"
                              placeholder="如：过期了"
                            />
                            <label className="block text-xs font-bold text-red-800 mb-2">❌ 错误项 (动作)</label>
                            <input 
                              type="text" 
                              value={step.validation.error.action}
                              onChange={e => updateStep(step.id!, { 
                                validation: { ...step.validation!, error: { ...step.validation!.error, action: e.target.value } } 
                              })}
                              className="w-full border-red-300 rounded focus:ring-red-500 p-2 text-sm"
                              placeholder="如：放进红筐"
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}

            <button 
              onClick={addStep}
              className="w-full py-4 border-2 border-dashed border-indigo-200 text-indigo-600 rounded-2xl hover:bg-indigo-50 transition-colors font-bold flex items-center justify-center gap-2"
            >
              <Plus size={24} /> 继续添加步骤
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default AdminEditor;