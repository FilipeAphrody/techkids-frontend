import React, { useState, useEffect } from 'react';
import { 
  Sparkles, ArrowLeft, Sun, Moon, Target, PlayCircle, Trophy, 
  Lightbulb, ChevronLeft, ChevronRight, Zap, Shield, Wand2
} from 'lucide-react';

export function LessonFive({ onBack, darkMode, toggleDarkMode }) {
  const [pyodide, setPyodide] = useState(null);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('intro'); // 'intro' ou 'coding'
  const [introStep, setIntroStep] = useState(0);
  const [code, setCode] = useState("# Mini-Projeto: Gerador de Nomes\n# Use input() para cor e animal\n\n");
  const [output, setOutput] = useState("");
  const [hint, setHint] = useState("");
  const [showReward, setShowReward] = useState(false);

  const lessonData = {
    title: "Aula 05: Gerador Heroico",
    description: "Chegou a hora de usar todos os seus poderes! Vamos criar um programa que inventa nomes de super-heróis combinando palavras.",
    task: "Peça uma 'cor' e um 'animal' usando input(). Depois, use o print para mostrar o nome do herói assim: 'O [animal] [cor]'.",
    target_match: /O\s+\w+\s+\w+/i 
  };

  useEffect(() => {
    async function initPyodide() {
      if (window.loadPyodide) {
        try {
          const py = await window.loadPyodide();
          // Mocking multiple inputs for the project
          await py.runPythonAsync(`
            import builtins
            import js
            input_values = ["Azul", "Lobo"]
            input_index = 0
            def custom_input(p=""):
                global input_index
                val = input_values[input_index % len(input_values)]
                input_index += 1
                return val
            builtins.input = custom_input
          `);
          setPyodide(py);
          setLoading(false);
        } catch (e) { console.error(e); }
      }
    }
    if (!window.loadPyodide) {
      const script = document.createElement("script");
      script.src = "https://cdn.jsdelivr.net/pyodide/v0.25.0/full/pyodide.js";
      script.onload = initPyodide;
      document.head.appendChild(script);
    } else { initPyodide(); }
  }, []);

  const runCode = async () => {
    setOutput(""); setHint("");
    if (!pyodide) return;
    try {
      let capturedOutput = "";
      pyodide.setStdout({ batched: (msg) => { capturedOutput += msg; setOutput(prev => prev + msg + "\n"); } });
      
      // Reseta o índice do input antes de rodar
      await pyodide.runPythonAsync("input_index = 0");
      await pyodide.runPythonAsync(code);
      
      const finalOutput = capturedOutput.trim();
      // Validação: "O Lobo Azul" (baseado no mock)
      if (finalOutput.toLowerCase().includes("o lobo azul")) {
        setTimeout(() => setShowReward(true), 300);
      } else {
        const c = code.toLowerCase();
        if ((c.match(/input/g) || []).length < 2) setHint("Você precisa usar o input() duas vezes: uma para a cor e outra para o animal!");
        else if (!c.includes("+")) setHint("Tente somar os textos usando o símbolo '+' para criar o nome completo.");
        else setHint("Lembre-se de começar a frase com 'O ' seguido do animal e da cor.");
      }
    } catch (err) { 
      setOutput(`❌ Erro no código: ${err.message}`);
    }
  };

  const steps = [
    { img: "🦸", title: "Primeiro Projeto!", text: "Vamos unir variáveis, input e print para criar algo novo: uma identidade secreta!", color: "bg-indigo-500" },
    { img: "🧱", title: "Somando Palavras", text: "Sabia que você pode 'somar' palavras? 'Lobo' + 'Azul' vira 'LoboAzul'. Usamos o '+' para isso!", color: "bg-emerald-500" },
    { img: "🧪", title: "A Fórmula", text: "Para o seu nome de herói, a fórmula é: 'O ' + animal + ' ' + cor. Não esqueça os espaços entre as aspas!", color: "bg-orange-500" }
  ];

  if (loading) return (
    <div className={`min-h-screen ${darkMode ? 'bg-slate-900' : 'bg-indigo-600'} flex items-center justify-center text-white font-black uppercase tracking-widest animate-pulse`}>
      Forjando Identidade...
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col text-slate-900 dark:text-slate-100 animate-in fade-in duration-700">
       <nav className="bg-white dark:bg-slate-900 border-b-4 border-indigo-100 dark:border-slate-800 p-4 flex justify-between items-center sticky top-0 z-30">
          <button onClick={onBack} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-400"><ArrowLeft size={24} /></button>
          <div>
            <h1 className="font-black text-indigo-900 dark:text-white leading-none uppercase text-xs">Módulo 1: Projeto</h1>
            <p className="text-sm text-indigo-500 font-bold">{lessonData.title}</p>
          </div>
          <button onClick={toggleDarkMode} className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500">{darkMode ? <Sun size={20} /> : <Moon size={20} />}</button>
       </nav>

       {view === 'intro' ? (
         <div className="flex-grow flex items-center justify-center p-6 bg-indigo-50 dark:bg-slate-950">
            <div className="max-w-md w-full bg-white dark:bg-slate-900 rounded-[48px] p-10 text-center shadow-2xl border-b-[12px] border-indigo-100 dark:border-slate-800 animate-in zoom-in duration-500">
               <div className={`w-20 h-20 ${steps[introStep].color} rounded-3xl flex items-center justify-center text-4xl mx-auto mb-6 shadow-md animate-bounce`}>{steps[introStep].img}</div>
               <h2 className="text-2xl font-black mb-4 uppercase italic dark:text-white tracking-tighter">{steps[introStep].title}</h2>
               <p className="text-slate-500 dark:text-slate-400 mb-8 font-bold leading-relaxed">{steps[introStep].text}</p>
               <div className="flex justify-between items-center">
                  <button disabled={introStep === 0} onClick={() => setIntroStep(s => s - 1)} className="font-black text-slate-300 disabled:opacity-0 transition-all">VOLTAR</button>
                  {introStep < steps.length - 1 ? 
                    <button onClick={() => setIntroStep(s => s + 1)} className="bg-indigo-600 text-white px-8 py-3 rounded-2xl font-black shadow-[0_4px_0_0_#312e81]">PRÓXIMO</button> :
                    <button onClick={() => setView('coding')} className="bg-orange-500 text-white px-8 py-3 rounded-2xl font-black shadow-[0_4px_0_0_#c2410c] animate-pulse uppercase">Criar Herói!</button>
                  }
               </div>
            </div>
         </div>
       ) : (
         <div className="flex-grow flex flex-col lg:flex-row overflow-hidden">
            <div className="lg:w-1/3 p-6 overflow-y-auto bg-white dark:bg-slate-900/50 border-r-2 border-slate-100 dark:border-slate-800">
               <div className="bg-indigo-600 rounded-3xl p-6 text-white shadow-xl mb-6 animate-in slide-in-from-left duration-500">
                  <h2 className="font-black italic uppercase flex items-center gap-2"><Shield size={20}/> GRANDE DESAFIO</h2>
                  <p className="text-sm mt-2 leading-relaxed">{lessonData.task}</p>
               </div>
               {hint && <div className="bg-amber-50 dark:bg-amber-900/20 p-4 rounded-2xl border-2 border-amber-200 text-amber-800 dark:text-amber-200 text-sm font-bold italic animate-in slide-in-from-left-5">💡 {hint}</div>}
               <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl border border-indigo-100 dark:border-indigo-800 mt-4">
                  <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">DICA DE MESTRE:</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 italic">"Você pode colocar espaços dentro das aspas como ' ' para as palavras não ficarem coladas!"</p>
               </div>
            </div>
            <div className="flex-grow p-6 flex flex-col gap-6 bg-slate-100 dark:bg-slate-950 animate-in zoom-in-95 duration-500">
               <div className="bg-white dark:bg-slate-900 rounded-[32px] shadow-sm border-b-8 border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col">
                  <div className="p-3 bg-slate-800 flex justify-between items-center">
                    <span className="text-xs text-slate-400 font-mono font-bold uppercase tracking-widest ml-2">gerador.py</span>
                    <button onClick={runCode} className="bg-green-500 text-white px-6 py-1.5 rounded-full text-xs font-black shadow-[0_3px_0_0_#166534] active:translate-y-1 transition-all">EXECUTAR PROJETO</button>
                  </div>
                  <textarea value={code} onChange={(e) => setCode(e.target.value)} className="w-full h-64 p-6 font-mono text-sm focus:outline-none dark:bg-slate-900 dark:text-indigo-100 resize-none border-none leading-relaxed" spellCheck="false" />
               </div>
               <div className="bg-slate-900 rounded-[32px] border-b-8 border-slate-950 p-6 min-h-[140px] text-green-400 font-mono text-sm overflow-auto">
                 {output || "O laboratório está pronto para o seu primeiro projeto!"}
               </div>
            </div>
         </div>
       )}

       {showReward && (
         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-indigo-900/80 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white dark:bg-slate-900 rounded-[48px] p-10 text-center max-w-sm w-full shadow-2xl border-b-8 border-green-500 animate-in zoom-in duration-500">
               <div className="w-24 h-24 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Wand2 className="text-indigo-500 w-12 h-12 animate-pulse" />
               </div>
               <h3 className="text-3xl font-black text-indigo-900 dark:text-white mb-2 uppercase italic">MESTRE CRIADOR! 🎉</h3>
               <p className="text-slate-500 dark:text-slate-400 font-bold mb-8">Você concluiu seu primeiro mini-projeto e uniu todos os seus poderes!</p>
               <button onClick={onBack} className="w-full bg-green-500 text-white py-4 rounded-3xl font-black text-xl shadow-[0_6px_0_0_#166534] active:translate-y-1 transition-all">FINALIZAR MÓDULO 1</button>
            </div>
         </div>
       )}
    </div>
  );
}