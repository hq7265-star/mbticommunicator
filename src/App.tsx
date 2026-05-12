/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRightLeft, 
  MessageSquare, 
  Sparkles, 
  AlertCircle, 
  ChevronDown, 
  BrainCircuit,
  Info,
  Send,
  RefreshCcw,
  User,
  Quote
} from 'lucide-react';
import { MBTI_TYPES, MBTITypeInfo, FUNCTION_NAMES, FUNCTION_DESCRIPTIONS, CognitiveFunction } from './lib/mbtiData';
import { translateMBTIMessage } from './services/geminiService';

// --- Sub-components ---

const MBTISelector = ({ 
  label, 
  value, 
  onChange 
}: { 
  label: string; 
  value: MBTITypeInfo; 
  onChange: (type: MBTITypeInfo) => void 
}) => {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{label}</label>
      <div className="relative group">
        <select 
          value={value.type}
          onChange={(e) => {
            const found = MBTI_TYPES.find(t => t.type === e.target.value);
            if (found) onChange(found);
          }}
          className="w-full appearance-none bg-white border border-gray-200 rounded-xl px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 cursor-pointer transition-all duration-200 text-gray-700 font-medium"
        >
          {MBTI_TYPES.map(type => (
            <option key={type.type} value={type.type}>
              {type.type} - {type.name}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-hover:text-indigo-500 transition-colors pointer-events-none" />
      </div>
    </div>
  );
};

const FunctionStack = ({ functions }: { functions: CognitiveFunction[] }) => {
  return (
    <div className="flex flex-wrap gap-1.5">
      {functions.map((fn, idx) => (
        <div 
          key={fn} 
          className={`px-2 py-0.5 rounded text-[10px] font-bold border transition-all hover:scale-105 cursor-help ${
            idx === 0 ? 'bg-indigo-50 text-indigo-700 border-indigo-200' : 
            idx === 1 ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
            'bg-gray-50 text-gray-600 border-gray-200'
          }`}
          title={`${FUNCTION_NAMES[fn]}: ${FUNCTION_DESCRIPTIONS[fn]}`}
        >
          {fn}
        </div>
      ))}
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [sourceType, setSourceType] = useState<MBTITypeInfo>(MBTI_TYPES.find(t => t.type === 'INTJ')!);
  const [targetType, setTargetType] = useState<MBTITypeInfo>(MBTI_TYPES.find(t => t.type === 'INTP')!);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [requirement, setRequirement] = useState('');

  const handleTranslate = async (req?: string) => {
    if (!message.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const translation = await translateMBTIMessage(sourceType, targetType, message, req);
      setResult(translation);
      if (req) setRequirement(''); // Clear requirement after successful regeneration
    } catch (err: any) {
      setError(err.message || '翻译失败，请稍后重试。');
    } finally {
      setLoading(false);
    }
  };

  const handleRegenerate = () => {
    handleTranslate(requirement);
  };

  const quickRequirements = ["语气更柔和", "更坚定", "更简练", "增加幽默感", "更专业化"];

  const isSameType = sourceType.type === targetType.type;

  return (
    <div className="min-h-screen gradient-bg font-sans pb-20">
      {/* Header */}
      <header className="max-w-5xl mx-auto px-6 py-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100 text-indigo-600 text-xs font-bold mb-4 uppercase tracking-widest"
        >
          <BrainCircuit className="w-4 h-4" />
          Jungian Cognitive Translation
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight"
        >
          荣格<span className="text-indigo-600">翻译官</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-500 max-w-xl mx-auto text-lg leading-relaxed"
        >
          基于八维功能，让不同的人格类型听懂彼此。
        </motion.p>
      </header>

      <main className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Settings Section */}
          <section className="lg:col-span-1 flex flex-col gap-6">
            <div className="mbti-card p-6 bg-[#FFF9F2]">
              <h2 className="flex items-center gap-2 text-sm font-bold text-orange-900/60 mb-6 uppercase tracking-wider">
                <ArrowRightLeft className="w-4 h-4 text-orange-400" />
                配置角色
              </h2>
              
              <div className="space-y-6">
                <div className="flex flex-col gap-4">
                  <MBTISelector 
                    label="我是 (发言者)" 
                    value={sourceType} 
                    onChange={setSourceType} 
                  />
                  <div className="px-1">
                    <p className="text-xs text-orange-800/40 mb-2 leading-relaxed font-medium">主导功能栈：</p>
                    <FunctionStack functions={sourceType.functions} />
                  </div>
                </div>

                <div className="flex justify-center -my-2 relative">
                  <button 
                    onClick={() => {
                      const temp = sourceType;
                      setSourceType(targetType);
                      setTargetType(temp);
                    }}
                    className="p-2 rounded-full bg-white/50 text-orange-300 hover:text-orange-500 transition-all border border-orange-100 shadow-sm"
                  >
                    <RefreshCcw className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex flex-col gap-4">
                  <MBTISelector 
                    label="对方是 (听者)" 
                    value={targetType} 
                    onChange={setTargetType} 
                  />
                  <div className="px-1">
                    <p className="text-xs text-orange-800/40 mb-2 leading-relaxed font-medium">主导功能栈：</p>
                    <FunctionStack functions={targetType.functions} />
                  </div>
                </div>
              </div>

              {isSameType && (
                <div className="mt-6 flex items-start gap-2 p-3 bg-white/40 text-orange-700/70 rounded-2xl text-xs leading-relaxed border border-orange-100">
                  <Info className="w-4 h-4 shrink-0 mt-0.5" />
                  看来你们是同一个人格类型，翻译效果可能会较小。
                </div>
              )}
            </div>

            <div className="hidden lg:block p-8 rounded-[32px] bg-[#EEF2FF] text-indigo-900/60 border border-indigo-100">
              <h3 className="text-sm font-bold mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                为何需要翻译？
              </h3>
              <p className="text-xs leading-relaxed opacity-70 mb-4">
                即使说的是同一种语言，不同认知功能的人对同一句话的理解天差地别。
              </p>
              <ul className="text-xs space-y-3 opacity-80">
                <li className="flex gap-2">
                  <span className="font-bold text-indigo-500">Te:</span> 关注目标与效率
                </li>
                <li className="flex gap-2">
                  <span className="font-bold text-indigo-500">Fe:</span> 关注和谐与共情
                </li>
                <li className="flex gap-2">
                  <span className="font-bold text-indigo-500">Ni:</span> 关注洞察与未来
                </li>
                <li className="flex gap-2">
                  <span className="font-bold text-indigo-500">Si:</span> 关注经验与传统
                </li>
              </ul>
            </div>
          </section>

          {/* Translation Section */}
          <section className="lg:col-span-2 space-y-6">
            <div className="mbti-card p-6 flex flex-col gap-4 bg-[#F0FFFA]">
              <h2 className="flex items-center gap-2 text-sm font-bold text-emerald-900/50 mb-2 uppercase tracking-wider">
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                输入原始话语
              </h2>
              <div className="relative">
                <textarea 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="输出你心中所想..."
                  className="w-full h-36 bg-white/50 border border-emerald-100 rounded-2xl p-6 text-gray-700 placeholder:text-emerald-900/20 focus:outline-none focus:ring-4 focus:ring-emerald-500/5 focus:border-emerald-200 transition-all resize-none font-medium text-sm"
                />
              </div>
              <button 
                onClick={handleTranslate}
                disabled={loading || !message.trim()}
                className={`flex items-center justify-center gap-2 w-full py-4 rounded-2xl font-bold transition-all shadow-xl shadow-emerald-500/10 ${
                  loading || !message.trim() 
                  ? 'bg-gray-100 text-gray-300 cursor-not-allowed' 
                  : 'bg-emerald-400 text-white hover:bg-emerald-500 active:scale-[0.98]'
                }`}
              >
                {loading ? (
                  <RefreshCcw className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    开启对话
                  </>
                )}
              </button>
            </div>

            {error && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-3 p-4 bg-red-50 text-red-400 rounded-2xl border border-red-100 text-xs font-bold"
              >
                <AlertCircle className="w-5 h-5" />
                {error}
              </motion.div>
            )}

            <AnimatePresence mode="wait">
              {result && !loading && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-6"
                >
                  {/* Analysis Card */}
                  <div className="mbti-card p-10 relative overflow-hidden group bg-[#FDF5FF]">
                    <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                      <BrainCircuit className="w-32 h-32 text-purple-400" />
                    </div>
                    
                    <div className="relative z-10">
                      <div className="flex items-center gap-2 text-purple-400 font-bold text-xs mb-6 uppercase tracking-widest">
                        <Sparkles className="w-4 h-4" />
                        深度心理分析
                      </div>
                      <div className="text-gray-700/80 leading-loose font-normal mb-10 text-left text-sm">
                        {result.analysis.split('\n').map((line: string, i: number) => (
                          <p key={i} className={line.trim() ? "indent-[2em] mb-3 last:mb-0" : "h-2"}>
                            {line}
                          </p>
                        ))}
                      </div>
                      
                      <div className="mb-0">
                        <div className="flex items-center gap-2 text-sky-400 font-bold text-xs mb-6 uppercase tracking-widest">
                          <MessageSquare className="w-4 h-4" />
                          建议表达方式
                        </div>
                          <div className="bg-[#F0F9FF] border border-sky-100 rounded-[32px] p-8 relative">
                          <Quote className="absolute top-6 left-6 w-5 h-5 text-sky-200" />
                          <div className="text-sky-900/70 text-sm font-medium leading-relaxed px-4 text-left">
                            {result.translatedText.split('\n').map((line: string, i: number) => (
                              <p key={i} className={line.trim() ? "indent-[2em] mb-2 last:mb-0" : "h-2"}>
                                {line}
                              </p>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Regenerate Section Integrated */}
                      <div className="mt-10 pt-10 border-t border-purple-100/30">
                        <div className="flex items-center gap-2 text-gray-400 font-bold text-[10px] mb-4 uppercase tracking-widest">
                          <RefreshCcw className="w-3 h-3" />
                          不满意上述生成？
                        </div>
                        
                        <div className="space-y-4">
                          <div className="flex flex-wrap gap-2">
                            {quickRequirements.map(req => (
                              <button 
                                key={req}
                                onClick={() => setRequirement(req)}
                                className={`px-3 py-1 rounded-full text-[10px] font-bold transition-all ${
                                  requirement === req 
                                  ? 'bg-purple-100 text-purple-600 border border-purple-200 shadow-sm' 
                                  : 'bg-white text-gray-400 border border-gray-100 hover:border-purple-100 hover:text-purple-400'
                                }`}
                              >
                                {req}
                              </button>
                            ))}
                          </div>
                          
                          <div className="flex gap-2">
                            <input 
                              type="text"
                              value={requirement}
                              onChange={(e) => setRequirement(e.target.value)}
                              placeholder="添加具体要求..."
                              className="flex-1 bg-white/80 border border-purple-50 rounded-xl px-4 py-2 text-xs focus:outline-none focus:ring-4 focus:ring-purple-500/5 focus:border-purple-100 transition-all placeholder:text-gray-200"
                            />
                            <button 
                              onClick={handleRegenerate}
                              disabled={loading || !requirement.trim()}
                              className={`px-6 py-2 rounded-xl font-bold text-xs transition-all shadow-sm ${
                                loading || !requirement.trim()
                                ? 'bg-gray-100 text-gray-300 cursor-not-allowed'
                                : 'bg-purple-300 text-white hover:bg-purple-400 active:scale-95'
                              }`}
                            >
                              {loading ? <RefreshCcw className="w-4 h-4 animate-spin" /> : '重新生成'}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Why Card */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="mbti-card p-6 bg-[#F0FFF4] border border-emerald-50">
                      <div className="flex items-center gap-2 text-emerald-400 font-bold text-[10px] mb-4 uppercase tracking-widest">
                        <Info className="w-4 h-4" />
                        翻译视角
                      </div>
                      <div className="text-emerald-900/50 text-xs leading-relaxed text-left">
                        {result.explanation.split('\n').map((line: string, i: number) => (
                          <p key={i} className={line.trim() ? "indent-[2em] mb-2 last:mb-0" : "h-2"}>
                            {line}
                          </p>
                        ))}
                      </div>
                    </div>

                    <div className="mbti-card p-6 bg-[#FEF2F2] border border-red-50">
                      <div className="flex items-center gap-2 text-rose-300 font-bold text-[10px] mb-4 uppercase tracking-widest">
                        <User className="w-4 h-4" />
                        建议风格
                      </div>
                      <div className="text-rose-900/40 text-xs leading-relaxed text-left">
                        {result.toneAdvice.split('\n').map((line: string, i: number) => (
                          <p key={i} className={line.trim() ? "indent-[2em] mb-2 last:mb-0" : "h-2"}>
                            {line}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>

                </motion.div>
              )}
            </AnimatePresence>

            {!result && !loading && (
              <div className="h-64 flex flex-col items-center justify-center text-gray-400 border-2 border-dashed border-gray-200 rounded-3xl p-8 text-center transition-all hover:border-indigo-200 group">
                <div className="p-4 rounded-full bg-gray-50 group-hover:bg-indigo-50 transition-colors mb-4">
                  <Sparkles className="w-12 h-12 text-gray-200 group-hover:text-indigo-200" />
                </div>
                <p className="text-sm font-medium">配置角色并输入话语，开启智慧沟通之门。</p>
              </div>
            )}
          </section>
        </div>
      </main>

      <footer className="max-w-5xl mx-auto px-6 mt-20 text-center opacity-40 hover:opacity-100 transition-opacity">
        <p className="text-xs text-gray-500 flex items-center justify-center gap-4">
          <span>基于荣格八维理论</span>
          <span>•</span>
          <span>Gemini AI 强力驱动</span>
          <span>•</span>
          <span>消除偏见，理解彼此</span>
        </p>
      </footer>
    </div>
  );
}
