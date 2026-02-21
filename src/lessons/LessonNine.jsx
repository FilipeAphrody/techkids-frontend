import React, { useState, useEffect } from 'react';
import { 
  Sparkles, ArrowLeft, Sun, Moon, Target, PlayCircle, Trophy, 
  Lightbulb, ChevronLeft, ChevronRight, Zap, RefreshCw, Repeat, Terminal
} from 'lucide-react';

export function LessonNine({ onBack, darkMode, toggleDarkMode }) {
  const [pyodide, setPyodide] = useState(null);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('intro'); // 'intro' ou 'coding'
  const [introStep, setIntroStep] = useState(0);
  const [code, setCode] = useState("# Aula 09: O Poder da Repetição\n# Faz a magia acontecer 5 vezes!\n\n");
  const [output, setOutput] = useState("");
  const [hint, setHint] = useState("");
  const [showReward, setShowReward] = useState(false);

  const lessonData = {
    title: "Aula 09: O Feitiço Repetido",
    description: "Escrever a mesma coisa várias vezes cansa, não achas? Os programadores usam os CICLOS (Loops) para dizer ao computador para repetir uma tarefa automaticamente!",
    task: "Usa o comando 'for i in range(5):' para repetir um feitiço. Dentro do ciclo, usa o 'print' para dizer 'Abracadabra!' exatamente 5 vezes.",
    target: "Abracadabra!"
  };

  useEffect(() => {
    async function initPyodide() {
      if (window.loadPyodide) {
        try {
          const py = await window.loadPyodide();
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
      await pyodide.runPythonAsync(code);
      
      const lines = capturedOutput.trim().split('\n').map(l => l.trim());
      const count = lines.filter(l => l.toLowerCase() === "abracadabra!").length;

      if (count === 5) {
        setTimeout(() => setShowReward(true), 300);
      } else {
        const c = code.toLowerCase();
        if (!c.includes("for")) setHint("Precisas de usar o comando 'for' para criar a repetição!");
        else if (!c.includes("range(5)")) setHint("Usa 'range(5)' para dizer ao computador para repetir 5 vezes.");
        else if (!c.includes(":")) setHint("Não te esqueças dos dois pontos (:) no final da linha do for!");
        else if (count === 0) setHint("O ciclo parece estar lá, mas o print não mostrou a palavra certa!");
        else setHint(`Quase lá! Mostraste a palavra ${count} vezes, mas o desafio pede exatamente 5.`);
      }
    } catch (err) { 
      setOutput(`❌ Erro no código:\n${err.message}`);
      if (err.message.includes("indentation")) {
        setHint("Dica de Mestre: Lembra-te do espaço (Tab) à esquerda dentro do ciclo!");
      }
    }
  };

  const steps = [
    { 
      img: "🔄", 
      title: "O que é um Ciclo?", 
      text: "Um ciclo (ou Loop) é como um carrossel que anda às voltas. No código, ele faz o computador executar as mesmas linhas várias vezes!", 
      color: "bg-blue-500" 
    },
    { 
      img: "🔢", 
      title: "O Comando FOR", 
      text: "Escrevemos 'for i in range(5):' para dizer: 'Para cada volta até 5, faz o que está aqui dentro'. O 'i' é como um contador de voltas!", 
      color: "bg-purple-500" 
    },
    { 
      img: "✨", 
      title: "Magia Automática", 
      text: "Lembras-te da indentação? Tudo o que tiver um espaço à esquerda debaixo do 'for' será repetido. É assim que crias exércitos de mensagens!", 
      color: "bg-orange-500" 
    }
  ];

  if (loading) return (
    <div className={`min-h-screen ${darkMode ? 'bg-slate-900' : 'bg-indigo-600'} flex items-center justify-center text-white font-black uppercase tracking-widest animate-pulse`}>
      A carregar o carrossel...
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col text-slate-900 dark:text-slate-100 animate-in fade-in duration-700">
       <nav className="bg-white dark:bg-slate-900 border-b-4 border-indigo-100 dark:border-slate-800 p-4 flex justify-between items-center sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-400"><ArrowLeft size={24} /></button>
            <div>
              <h1 className="font-black text-indigo-900 dark:text-white leading-none uppercase text-xs">Módulo 2: Lógica</h1>
              <p className="text-sm text-indigo-500 font-bold">{lessonData.title}</p>
            </div>
          </div>
          <button onClick={toggleDarkMode} className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500">{darkMode ? <Sun size={20} /> : <Moon size={20} />}</button>
       </nav>

       {view === 'intro' ? (
         <div className="flex-grow flex items-center justify-center p-6 bg-indigo-50 dark:bg-slate-950">
            <div className="max-w-md w-full bg-white dark:bg-slate-900 rounded-[48px] p-10 text-center shadow-2xl border-b-[12px] border-indigo-100 dark:border-slate-800 animate-in zoom-in duration-500">
               <div className={`w-20 h-20 ${steps[introStep].color} rounded-3xl flex items-center justify-center text-4xl mx-auto mb-6 shadow-md animate-bounce`}>{steps[introStep].img}</div>
               <h2 className="text-2xl font-black mb-4 uppercase italic dark:text-white tracking-widest">{steps[introStep].title}</h2>
               <p className="text-slate-500 dark:text-slate-400 mb-8 font-bold leading-relaxed">{steps[introStep].text}</p>
               <div className="flex justify-between items-center">
                  <button disabled={introStep === 0} onClick={() => setIntroStep(s => s - 1)} className="font-black text-slate-300 disabled:opacity-0 transition-all">VOLTAR</button>
                  {introStep < steps.length - 1 ? 
                    <button onClick={() => setIntroStep(s => s + 1)} className="bg-indigo-600 text-white px-8 py-3 rounded-2xl font-black shadow-[0_4px_0_0_#312e81]">PRÓXIMO</button> :
                    <button onClick={() => setView('coding')} className="bg-orange-500 text-white px-8 py-3 rounded-2xl font-black shadow-[0_4px_0_0_#c2410c] animate-pulse uppercase">Repetir Magia!</button>
                  }
               </div>
            </div>
         </div>
       ) : (
         <div className="flex-grow flex flex-col lg:flex-row overflow-hidden">
            <div className="lg:w-1/3 p-6 overflow-y-auto bg-white dark:bg-slate-900/50 border-r-2 border-slate-100 dark:border-slate-800">
               <div className="bg-indigo-600 rounded-3xl p-6 text-white shadow-xl mb-6 animate-in slide-in-from-left duration-500">
                  <h2 className="font-black italic uppercase flex items-center gap-2"><RefreshCw size={20}/> DESAFIO INFINITO</h2>
                  <p className="text-sm mt-2 leading-relaxed">{lessonData.task}</p>
               </div>
               {hint && <div className="bg-amber-50 dark:bg-amber-900/20 p-4 rounded-2xl border-2 border-amber-200 text-amber-800 dark:text-amber-200 text-sm font-bold italic animate-in slide-in-from-left-5">💡 {hint}</div>}
               <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 mt-4">
                  <div className="flex items-center gap-2 mb-2 text-indigo-500"><Terminal size={16}/> <span className="text-[10px] font-black uppercase tracking-widest">Exemplo de Ciclo:</span></div>
                  <code className="text-[10px] block font-mono text-slate-500 dark:text-slate-400 leading-relaxed">
                    for i in range(3):<br/>
                    &nbsp;&nbsp;print("Olá")
                  </code>
               </div>
            </div>
            <div className="flex-grow p-6 flex flex-col gap-6 bg-slate-100 dark:bg-slate-950 animate-in zoom-in-95 duration-500">
               <div className="bg-white dark:bg-slate-900 rounded-[32px] shadow-sm border-b-8 border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col">
                  <div className="p-3 bg-slate-800 flex justify-between items-center">
                    <span className="text-xs text-slate-400 font-mono font-bold uppercase tracking-widest ml-2">repeticao.py</span>
                    <button onClick={runCode} className="bg-green-500 text-white px-6 py-1.5 rounded-full text-xs font-black shadow-[0_3px_0_0_#166534] active:translate-y-1 active:shadow-none transition-all">EXECUTAR CICLO</button>
                  </div>
                  <textarea value={code} onChange={(e) => setCode(e.target.value)} className="w-full h-64 p-6 font-mono text-sm focus:outline-none dark:bg-slate-900 dark:text-indigo-100 resize-none border-none leading-relaxed" spellCheck="false" />
               </div>
               <div className="bg-slate-900 rounded-[32px] border-b-8 border-slate-950 p-6 min-h-[140px] text-green-400 font-mono text-sm overflow-auto">
                 {output || "O computador está pronto para repetir..."}
               </div>
            </div>
         </div>
       )}

       {showReward && (
         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-indigo-900/80 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white dark:bg-slate-900 rounded-[48px] p-10 text-center max-w-sm w-full shadow-2xl border-b-8 border-green-500 animate-in zoom-in duration-500">
               <div className="w-24 h-24 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Repeat className="text-indigo-500 w-12 h-12 animate-spin-slow" />
               </div>
               <h3 className="text-3xl font-black text-indigo-900 dark:text-white mb-2 uppercase italic tracking-widest tracking-tighter">MULTIPLICADOR! 🎉</h3>
               <p className="text-slate-500 dark:text-slate-400 font-bold mb-8">Dominaste os ciclos! Agora podes fazer milhares de coisas com apenas duas linhas de código.</p>
               <button onClick={onBack} className="w-full bg-green-500 text-white py-4 rounded-3xl font-black text-xl shadow-[0_6px_0_0_#166534] active:translate-y-1 transition-all">PRÓXIMA MISSÃO</button>
            </div>
         </div>
       )}
    </div>
  );
}