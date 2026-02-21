import React, { useState, useEffect } from 'react';
import { 
  Flame, Rocket, Target, Trophy, Code2, PlayCircle, ChevronRight, 
  Star, Gamepad2, Lock, CheckCircle2, Sun, Moon, Sparkles, 
  Shield, Zap, FlaskConical, Map as MapIcon, Crown, Sword, ArrowLeft, 
  User, Lightbulb, Calculator, Medal, Gift, Coins, TrendingUp
} from 'lucide-react';


import { LessonOne } from './lessons/LessonOne';
import { LessonTwo } from './lessons/LessonTwo';
import { LessonThree } from './lessons/LessonThree';
import { LessonFour } from './lessons/LessonFour';
import { LessonFive } from './lessons/LessonFive';
import { LessonSix } from './lessons/LessonSix';
import { LessonSeven } from './lessons/LessonSeven';
import { LessonEight } from './lessons/LessonEight';
import { LessonNine } from './lessons/LessonNine';
import { LessonTen } from './lessons/LessonTen';

// --- COMPONENTE PLACEHOLDER (Para que o Preview funcione sem erros) ---
const LessonPlaceholder = ({ id, title, onBack }) => (
  <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-6 text-slate-900 dark:text-slate-100">
    <div className="bg-white dark:bg-slate-900 p-12 rounded-[48px] shadow-xl border-b-8 border-indigo-200 dark:border-slate-800 max-w-md text-center">
      <Rocket className="w-16 h-16 text-indigo-500 mx-auto mb-6 animate-bounce" />
      <h2 className="text-2xl font-black mb-2 uppercase italic">Missão {id} Ativa!</h2>
      <p className="text-slate-500 dark:text-slate-400 font-bold mb-8 italic text-sm">
        "{title}"<br/>
        (No VS Code, descomente as importações no topo do arquivo para ver o conteúdo real)
      </p>
      <button onClick={onBack} className="w-full bg-green-500 text-white py-4 rounded-3xl font-black text-xl shadow-[0_6px_0_0_#166534] active:translate-y-1 transition-all uppercase tracking-widest">
        Voltar ao Mapa
      </button>
    </div>
  </div>
);

// --- CONFIGURAÇÃO DO CURRÍCULO ---
const CURRICULUM = [
  {
    phase: "Fase 1: O Despertar da Lógica",
    description: "Aprenda os seus primeiros feitiços de comando.",
    lessons: [
      { id: 1, title: "O Feitiço da Voz (print)", type: "Comando", view: 'lesson-1', status: 'completed', xp: 50 },
      { id: 2, title: "Caixas Mágicas (Variáveis)", type: "Lógica", view: 'lesson-2', status: 'completed', xp: 50 },
      { id: 3, title: "Quarteto Matemático", type: "Math", view: 'lesson-3', status: 'available', xp: 100 },
      { id: 4, title: "Conversa com o PC (input)", type: "Interação", view: 'lesson-4', status: 'available', xp: 100 },
      { id: 5, title: "Projeto: Gerador Heroico", type: "Projeto", view: 'lesson-5', status: 'available', xp: 200 },
    ]
  },
  {
    phase: "Fase 2: Decisões e Caminhos",
    description: "Ensine o computador a escolher o melhor caminho.",
    lessons: [
      { id: 6, title: "Caminhos Cruzados (if)", type: "Lógica", view: 'lesson-6', status: 'available', xp: 150 },
      { id: 7, title: "Quem é maior?", type: "Lógica", view: 'lesson-7', status: 'available', xp: 150 },
      { id: 8, title: "O Adivinho (Random)", type: "Módulos", view: 'lesson-8', status: 'available', xp: 150 },
      { id: 9, title: "Feitiço Repetido (Loops)", type: "Automação", view: 'lesson-9', status: 'available', xp: 150 },
      { id: 10, title: "Projeto: Jogo do Destino", type: "Game Design", view: 'lesson-10', status: 'available', xp: 300 },
    ]
  }
];

export default function App() {
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [view, setView] = useState('dashboard');
  const [student] = useState({ 
    name: "Douglas", 
    xp: 220, 
    level: 2, 
    streak: 5, 
    coins: 150,
    medals: [
      { id: 1, icon: <Medal className="text-yellow-500" />, name: "Primeiro Feitiço" },
      { id: 2, icon: <Zap className="text-purple-500" />, name: "Mestre das Caixas" },
      { id: 3, icon: <Calculator className="text-emerald-500" />, name: "Gênio dos Números" }
    ]
  });

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const toggleDarkMode = () => setDarkMode(!darkMode);
  const goToDashboard = () => setView('dashboard');

  // Renderizador do Dashboard
  const renderDashboard = () => (
    <div className={`min-h-screen bg-slate-50 dark:bg-slate-950 font-sans transition-colors duration-500 pb-12 text-slate-900 dark:text-slate-100 ${darkMode ? 'dark' : ''}`}>
      <nav className="bg-white dark:bg-slate-900 px-6 py-4 flex justify-between items-center shadow-[0_4px_0_0_#E2E8F0] dark:shadow-[0_4px_0_0_#1e293b] sticky top-0 z-40 transition-colors">
        <div className="flex items-center gap-2 group cursor-pointer" onClick={() => setView('dashboard')}>
          <div className="bg-indigo-600 p-2 rounded-xl text-white shadow-lg group-hover:rotate-12 transition-transform">
            <Gamepad2 size={24} />
          </div>
          <span className="text-2xl font-black italic text-indigo-900 dark:text-white uppercase tracking-widest tracking-tighter">
            TECH<span className="text-orange-500">KIDS</span>
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-4 mr-4">
            <div className="flex items-center gap-1.5 bg-yellow-50 dark:bg-yellow-900/20 px-3 py-1.5 rounded-full border border-yellow-100 dark:border-yellow-900/30">
              <Coins size={18} className="text-yellow-500" />
              <span className="font-black text-yellow-700 dark:text-yellow-400 text-sm">{student.coins}</span>
            </div>
            <div className="flex items-center gap-1.5 bg-orange-50 dark:bg-orange-900/20 px-3 py-1.5 rounded-full border border-orange-100 dark:border-orange-900/30">
              <Flame size={18} className="text-orange-500 fill-orange-500" />
              <span className="font-black text-orange-700 dark:text-orange-400 text-sm">{student.streak}</span>
            </div>
          </div>
          <button onClick={toggleDarkMode} className="p-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:scale-110 transition-all">
            {darkMode ? <Sun size={24} fill="currentColor" className="text-yellow-400" /> : <Moon size={24} fill="currentColor" />}
          </button>
          <div className="w-12 h-12 rounded-2xl bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-600 border-2 border-white dark:border-slate-800 shadow-sm overflow-hidden">
             <User size={24} />
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 mt-4 animate-in fade-in zoom-in-95 duration-700">
        <div className="lg:col-span-8 space-y-10">
          <section className="bg-indigo-600 rounded-[48px] p-8 md:p-10 text-white shadow-2xl relative overflow-hidden group">
            <div className="relative z-10">
              <div className="bg-white/20 inline-block px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-4">
                Nível {student.level} • Mestre Aprendiz
              </div>
              <h1 className="text-4xl md:text-5xl font-black mb-2 italic uppercase tracking-widest text-white tracking-tighter">BORA, {student.name}! 🚀</h1>
              <p className="text-indigo-100 font-bold text-lg mb-6">Sua jornada continua hoje. Qual missão vamos aceitar?</p>
              <div className="bg-white/10 backdrop-blur-md p-5 rounded-[32px] border border-white/20 max-w-sm text-xs">
                <div className="flex justify-between font-black uppercase mb-2 tracking-widest text-indigo-200">
                  <span>XP ATUAL: {student.xp}</span>
                  <span>META: 500</span>
                </div>
                <div className="h-3 bg-black/20 rounded-full p-0.5 overflow-hidden">
                  <div className="h-full bg-green-400 rounded-full transition-all duration-1000 shadow-[0_0_10px_#4ade80]" style={{ width: `${(student.xp / 500) * 100}%` }}></div>
                </div>
              </div>
            </div>
            <Rocket className="absolute -right-12 -bottom-12 w-64 h-64 text-white/5 -rotate-12 pointer-events-none group-hover:scale-110 transition-transform duration-1000" />
          </section>

          {CURRICULUM.map((phase, pIdx) => (
            <div key={pIdx} className="space-y-6">
              <div className="flex items-end justify-between px-2 border-l-4 border-indigo-200 dark:border-indigo-800 ml-2 pl-4">
                <div>
                  <h2 className="text-2xl font-black text-indigo-900 dark:text-white flex items-center gap-3 italic uppercase tracking-tighter">
                    <Target size={28} className="text-orange-500" /> {phase.phase}
                  </h2>
                  <p className="text-slate-400 text-sm font-bold">{phase.description}</p>
                </div>
              </div>

              <div className="grid gap-4">
                {phase.lessons.map(lesson => (
                  <div 
                    key={lesson.id} 
                    onClick={() => lesson.status !== 'locked' && setView(lesson.view)}
                    className={`bg-white dark:bg-slate-900 p-6 rounded-[32px] border-b-8 border-slate-100 dark:border-slate-800 flex items-center justify-between transition-all duration-300 ${lesson.status === 'locked' ? 'opacity-60 grayscale cursor-not-allowed' : 'hover:-translate-y-2 hover:border-indigo-200 dark:hover:border-slate-700 cursor-pointer group'}`}
                  >
                    <div className="flex items-center gap-5">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-xl shadow-inner border transition-colors ${lesson.status === 'completed' ? 'bg-green-100 text-green-600 border-green-200' : lesson.status === 'available' ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 border-indigo-100' : 'bg-slate-50 dark:bg-slate-800 text-slate-300 border-slate-100'}`}>
                        {lesson.status === 'completed' ? <CheckCircle2 size={28} /> : lesson.id}
                      </div>
                      <div>
                        <p className="text-lg font-black text-indigo-900 dark:text-white leading-tight group-hover:text-indigo-600 transition-colors tracking-tight uppercase">{lesson.title}</p>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50 dark:bg-slate-800 px-2 py-0.5 rounded-md">{lesson.type}</span>
                          <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest font-mono">+{lesson.xp} XP</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      {lesson.status === 'locked' ? (
                        <Lock size={20} className="text-slate-300 mr-2" />
                      ) : (
                        <div className={`p-2.5 rounded-2xl transition-all shadow-sm ${lesson.status === 'completed' ? 'bg-green-50 text-green-500' : 'bg-orange-500 text-white shadow-[0_4px_0_0_#C2410C] group-hover:scale-110'}`}>
                           {lesson.status === 'completed' ? <CheckCircle2 size={20} /> : <PlayCircle size={20} />}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-4 space-y-8">
          <div className="bg-white dark:bg-slate-900 rounded-[40px] p-8 shadow-sm border-b-8 border-slate-100 dark:border-slate-800 animate-in slide-in-from-right duration-500">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-sm font-black text-indigo-900 dark:text-white uppercase tracking-tighter flex items-center gap-2">
                <Trophy size={18} className="text-yellow-500" /> Mural de Medalhas
              </h3>
              <span className="text-[10px] font-black text-indigo-500 bg-indigo-50 dark:bg-indigo-900/30 px-2 py-1 rounded-lg font-mono">
                {student.medals.length}/12
              </span>
            </div>
            <div className="grid grid-cols-3 gap-3">
               {student.medals.map(medal => (
                 <div key={medal.id} className="aspect-square bg-slate-50 dark:bg-slate-800 rounded-2xl border-2 border-slate-100 dark:border-slate-700 flex flex-col items-center justify-center group hover:border-yellow-200 transition-all cursor-help relative" title={medal.name}>
                    <div className="text-2xl group-hover:scale-110 transition-transform">{medal.icon}</div>
                 </div>
               ))}
               {[...Array(9 - student.medals.length)].map((_, i) => (
                 <div key={i} className="aspect-square bg-slate-50 dark:bg-slate-800 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-200 group hover:border-indigo-100 transition-colors"><Lock size={16} /></div>
               ))}
            </div>
          </div>

          <div className="bg-orange-500 rounded-[40px] p-8 text-white shadow-xl relative overflow-hidden group animate-in slide-in-from-right duration-700">
             <div className="relative z-10">
               <h3 className="text-lg font-black italic mb-1 uppercase tracking-tighter">Ofensiva 🔥</h3>
               <p className="text-orange-100 text-xs mb-4 font-bold leading-tight">Mantenha a chama acesa!</p>
               <div className="flex items-center gap-2">
                  {[1,2,3,4,5].map(i => (
                    <div key={i} className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-black ${i <= student.streak ? 'bg-white text-orange-500' : 'bg-orange-400/50 text-orange-200'}`}>
                      {i <= student.streak ? '🔥' : i}
                    </div>
                  ))}
               </div>
             </div>
             <Flame className="absolute -right-4 -bottom-4 w-24 h-24 text-white/10 rotate-12 group-hover:scale-125 transition-transform duration-700" />
          </div>

          <div className="bg-slate-900 rounded-[40px] p-8 text-white relative overflow-hidden group cursor-pointer shadow-xl border-b-8 border-slate-950 hover:-translate-y-1 transition-all">
            <div className="relative z-10">
              <h3 className="text-xl font-black italic mb-1 tracking-tight uppercase">Modo Laboratório</h3>
              <p className="text-indigo-300 text-xs mb-6 leading-snug font-bold">Crie os seus próprios códigos livremente!</p>
              <div className="bg-white/10 p-3 rounded-2xl inline-flex items-center gap-3 font-black text-[10px] group-hover:bg-white/20 transition-all uppercase tracking-widest tracking-tighter">
                Abrir Lab <Code2 size={16} />
              </div>
            </div>
            <Zap className="absolute -right-6 -bottom-6 w-32 h-32 text-white/5 rotate-12 group-hover:scale-125 group-hover:text-white/10 transition-all duration-700" />
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-[40px] p-8 shadow-sm border-b-8 border-slate-100 dark:border-slate-800">
             <h3 className="text-sm font-black text-indigo-900 dark:text-white uppercase tracking-tighter mb-6 flex items-center gap-2 tracking-tighter">
                <Gift size={18} className="text-pink-500" /> Inventário
             </h3>
             <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 group hover:border-indigo-200 transition-colors">
                   <div className="flex items-center gap-3">
                      <div className="p-2 bg-indigo-100 dark:bg-indigo-900/50 rounded-xl">
                        <Shield className="text-blue-500" size={20} />
                      </div>
                      <span className="text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-tighter">Escudo de Erros</span>
                   </div>
                   <span className="text-[10px] font-black bg-white dark:bg-slate-900 px-2 py-1 rounded-lg shadow-sm font-mono border border-slate-100 text-indigo-400">x2</span>
                </div>
             </div>
          </div>
        </div>
      </main>
    </div>
  );

  // --- SISTEMA DE ROTEAMENTO (Router Logic) ---
  const renderContent = () => {
    if (view === 'dashboard') return renderDashboard();

    const lessonProps = { onBack: goToDashboard, darkMode, toggleDarkMode };
    const currentLessonData = CURRICULUM.flatMap(p => p.lessons).find(l => l.view === view);

    // Fallback switch para exibir os componentes reais ou o placeholder no Preview
    switch(view) {
      case 'lesson-1': return typeof LessonOne !== 'undefined' ? <LessonOne {...lessonProps} /> : <LessonPlaceholder id={1} title={currentLessonData?.title} onBack={goToDashboard} />;
      case 'lesson-2': return typeof LessonTwo !== 'undefined' ? <LessonTwo {...lessonProps} /> : <LessonPlaceholder id={2} title={currentLessonData?.title} onBack={goToDashboard} />;
      case 'lesson-3': return typeof LessonThree !== 'undefined' ? <LessonThree {...lessonProps} /> : <LessonPlaceholder id={3} title={currentLessonData?.title} onBack={goToDashboard} />;
      case 'lesson-4': return typeof LessonFour !== 'undefined' ? <LessonFour {...lessonProps} /> : <LessonPlaceholder id={4} title={currentLessonData?.title} onBack={goToDashboard} />;
      case 'lesson-5': return typeof LessonFive !== 'undefined' ? <LessonFive {...lessonProps} /> : <LessonPlaceholder id={5} title={currentLessonData?.title} onBack={goToDashboard} />;
      case 'lesson-6': return typeof LessonSix !== 'undefined' ? <LessonSix {...lessonProps} /> : <LessonPlaceholder id={6} title={currentLessonData?.title} onBack={goToDashboard} />;
      case 'lesson-7': return typeof LessonSeven !== 'undefined' ? <LessonSeven {...lessonProps} /> : <LessonPlaceholder id={7} title={currentLessonData?.title} onBack={goToDashboard} />;
      case 'lesson-8': return typeof LessonEight !== 'undefined' ? <LessonEight {...lessonProps} /> : <LessonPlaceholder id={8} title={currentLessonData?.title} onBack={goToDashboard} />;
      case 'lesson-9': return typeof LessonNine !== 'undefined' ? <LessonNine {...lessonProps} /> : <LessonPlaceholder id={9} title={currentLessonData?.title} onBack={goToDashboard} />;
      case 'lesson-10': return typeof LessonTen !== 'undefined' ? <LessonTen {...lessonProps} /> : <LessonPlaceholder id={10} title={currentLessonData?.title} onBack={goToDashboard} />;
      default: return renderDashboard();
    }
  };

  // Renderização final
  if (loading) return (
    <div className={`min-h-screen ${darkMode ? 'bg-slate-950' : 'bg-indigo-600'} flex items-center justify-center transition-colors duration-500`}>
      <div className="text-white text-center">
        <Sparkles className="w-16 h-16 animate-spin mx-auto mb-4 text-yellow-400" />
        <p className="font-black text-2xl tracking-widest animate-pulse uppercase italic tracking-tighter">Iniciando Reino...</p>
      </div>
    </div>
  );

  return renderContent();
}