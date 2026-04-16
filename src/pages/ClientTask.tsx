import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  PhoneCall, 
  HelpCircle, 
  CheckCircle2, 
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  ThumbsUp,
  MapPin,
  Eye,
  CalendarDays,
  BoxSelect,
  LogOut
} from 'lucide-react';
import { useTaskStore } from '../store/useTaskStore';

function ClientTask() {
  const { taskId } = useParams<{ taskId: string }>();
  const navigate = useNavigate();
  const tasks = useTaskStore(state => state.tasks);
  
  // Find the task or fallback
  const rawTask = tasks.find(t => t.taskId === taskId) || tasks[0];

  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [processedCount, setProcessedCount] = useState(0);
  const [expiredCount, setExpiredCount] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [taskData, setTaskData] = useState(rawTask);

  useEffect(() => {
    if (rawTask) {
      const today = new Date().toLocaleDateString('zh-CN');
      const updatedTaskData = JSON.parse(JSON.stringify(rawTask));
      updatedTaskData.steps = updatedTaskData.steps.map((step: any) => ({
        ...step,
        instruction: step.instruction.replace('{today}', today)
      }));
      setTaskData(updatedTaskData);
    }
  }, [rawTask]);

  if (!taskData) {
    return <div className="p-8 text-center text-xl text-gray-500">任务未找到</div>;
  }

  const step = taskData.steps[currentStepIndex];

  // 图标映射
  const getIcon = (iconName: string) => {
    switch(iconName) {
      case 'MapPin': return <MapPin size={64} className="text-blue-500 mb-4" />;
      case 'BoxSelect': return <BoxSelect size={64} className="text-blue-500 mb-4" />;
      case 'Eye': return <Eye size={64} className="text-blue-500 mb-4" />;
      case 'CalendarDays': return <CalendarDays size={64} className="text-blue-500 mb-4" />;
      default: return <CheckCircle2 size={64} className="text-blue-500 mb-4" />;
    }
  };

  const handleNext = () => {
    if (currentStepIndex < taskData.steps.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
    } else {
      // 模拟处理完一个物品，循环回到第一步(其实是第二步)
      const newProcessedCount = processedCount + 1;
      setProcessedCount(newProcessedCount);
      
      // 随机模拟发现问题
      if (Math.random() > 0.7) {
        setExpiredCount(prev => prev + 1);
      }

      if (newProcessedCount >= taskData.totalItemsToProcess) {
        setIsFinished(true);
      } else {
        // 如果有超过1步，通常回到第2步（拿起新物品），如果没有则回第1步
        setCurrentStepIndex(taskData.steps.length > 1 ? 1 : 0);
      }
    }
  };

  const handlePrev = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1);
    }
  };

  const handleHelp = () => {
    setShowHelpModal(true);
    setTimeout(() => setShowHelpModal(false), 3000);
  };

  // --- 任务完成页 ---
  if (isFinished) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6 font-sans relative">
        <button 
          onClick={() => navigate('/')} 
          className="absolute top-6 left-6 p-4 bg-white rounded-full shadow-md text-gray-500 active:bg-gray-100"
        >
          <LogOut size={32} />
        </button>

        <div className="bg-white rounded-3xl p-10 w-full max-w-md shadow-xl text-center">
          <ThumbsUp size={80} className="text-green-500 mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-gray-800 mb-4">你已经完成了今天的任务 👍</h1>
          <div className="bg-green-50 rounded-2xl p-6 mb-8">
            <p className="text-xl text-gray-700 mb-2">一共处理了 <strong className="text-3xl text-blue-600">{processedCount}</strong> 个</p>
            <p className="text-xl text-gray-700">发现 <strong className="text-3xl text-red-500">{expiredCount}</strong> 个需要处理</p>
          </div>
          <h2 className="text-2xl font-bold text-green-600 mb-8">做得很好！</h2>
          <button 
            onClick={() => {
              setIsFinished(false);
              setProcessedCount(0);
              setExpiredCount(0);
              setCurrentStepIndex(0);
            }}
            className="w-full py-5 bg-blue-600 text-white rounded-2xl text-2xl font-bold shadow-lg active:bg-blue-700"
          >
            再做一次
          </button>
        </div>
      </div>
    );
  }

  if (!step) return null;

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-4 sm:p-6 font-sans relative">
      <button 
        onClick={() => navigate('/')} 
        className="absolute top-4 left-4 p-3 bg-white rounded-full shadow-sm text-gray-400 hover:text-gray-600 active:bg-gray-50"
      >
        <LogOut size={24} />
      </button>

      <div className="w-full max-w-md flex-1 flex flex-col relative mt-12 sm:mt-0">
        
        {/* 顶部：极简标题和进度 */}
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">{taskData.title}</h1>
          <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full inline-block font-medium">
            进度: {processedCount} / {taskData.totalItemsToProcess} 
          </div>
        </div>

        {/* 中部核心区：超大字体单步指令 */}
        <div className="bg-white rounded-3xl p-8 shadow-lg mb-6 flex-1 flex flex-col items-center justify-center text-center">
          {getIcon(step.icon || '')}
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight mb-8 whitespace-pre-line">
            {step.instruction}
          </h2>

          {/* 错误容忍提示 */}
          {step.helpMessage && (
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-xl mb-6 w-full text-left flex items-start">
              <HelpCircle className="text-yellow-500 mr-3 flex-shrink-0 mt-1" size={24} />
              <p className="text-lg text-gray-700 font-medium whitespace-pre-line">{step.helpMessage}</p>
            </div>
          )}

          {/* 视觉对比校验 */}
          {step.type === 'decision' && step.validation && (
            <div className="flex w-full gap-4 mt-4">
              <div className="flex-1 bg-green-50 border-2 border-green-200 rounded-2xl p-4 flex flex-col items-center">
                <CheckCircle2 size={40} className="text-green-500 mb-2" />
                <span className="text-xl font-bold text-green-700 mb-1">{step.validation.correct.desc}</span>
                <span className="text-gray-600 font-medium">{step.validation.correct.action}</span>
              </div>
              <div className="flex-1 bg-red-50 border-2 border-red-200 rounded-2xl p-4 flex flex-col items-center">
                <AlertCircle size={40} className="text-red-500 mb-2" />
                <span className="text-xl font-bold text-red-700 mb-1">{step.validation.error.desc}</span>
                <span className="text-gray-600 font-medium">{step.validation.error.action}</span>
              </div>
            </div>
          )}
        </div>

        {/* 操作区：上一步 / 下一步 */}
        <div className="flex gap-4 mb-6">
          <button 
            onClick={handlePrev}
            disabled={currentStepIndex === 0}
            className={`flex-1 py-5 rounded-2xl text-xl font-bold flex items-center justify-center ${
              currentStepIndex === 0 
                ? 'bg-gray-200 text-gray-400' 
                : 'bg-white text-gray-700 shadow-md active:bg-gray-50'
            }`}
          >
            <ArrowLeft className="mr-2" /> 上一步
          </button>
          <button 
            onClick={handleNext}
            className="flex-[2] py-5 bg-blue-600 text-white rounded-2xl text-2xl font-bold shadow-lg active:bg-blue-700 flex items-center justify-center"
          >
            {currentStepIndex === taskData.steps.length - 1 ? '下一个' : '做好了'} <ArrowRight className="ml-2" />
          </button>
        </div>

        {/* 底部固定区：状态反馈按钮 */}
        <div className="grid grid-cols-2 gap-3 mt-auto">
          <button 
            onClick={handleHelp}
            className="col-span-2 py-4 bg-red-50 border-2 border-red-200 text-red-600 rounded-2xl text-xl font-bold flex items-center justify-center active:bg-red-100"
          >
            <PhoneCall className="mr-2" /> 我需要帮助
          </button>
          <button className="py-4 bg-gray-50 border-2 border-gray-200 text-gray-700 rounded-2xl text-lg font-bold active:bg-gray-100">
            我没听懂
          </button>
          <button className="py-4 bg-gray-50 border-2 border-gray-200 text-gray-700 rounded-2xl text-lg font-bold active:bg-gray-100">
            我有点紧张
          </button>
        </div>

        {/* 求助弹窗 */}
        {showHelpModal && (
          <div className="absolute inset-0 bg-black/60 rounded-3xl flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded-3xl w-5/6 text-center animate-pulse">
              <PhoneCall size={64} className="text-red-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-800 mb-2">正在呼叫辅导员...</h3>
              <p className="text-gray-600 text-lg">别着急，老师马上就来帮你！</p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default ClientTask;