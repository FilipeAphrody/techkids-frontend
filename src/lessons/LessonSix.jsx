import React, { useState, useEffect } from 'react';
import { 
  Sparkles, ArrowLeft, Sun, Moon, Target, PlayCircle, Trophy, 
  Lightbulb, ChevronLeft, ChevronRight, Zap, Split, GitBranch, Terminal
} from 'lucide-react';

export function LessonSix({ onBack, darkMode, toggleDarkMode }) {
  const [pyodide, setPyodide] = useState(null);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('intro'); // 'intro' ou 'coding'
  const [introStep, setIntroStep] = useState(0);
  const [code, setCode] = useState("# Aula 06: O Comando IF\n# Verifica se a energia é alta!\nenergia = 10\n\n");
  const [output, setOutput] = useState("");
  const [hint, setHint] = useState("");
  const [showReward, setShowReward] = useState(false);

  const lessonData = {
    title: "Aula 06: Caminhos Cruzados",
    description: "Até agora, o teu código seguia uma linha reta. Mas e se o computador tivesse de escolher um caminho? O comando 'if' (que significa 'se') serve para tomar decisões!",
    task: "Já criei a variável 'energia = 10' para ti. Agora, escreve um 'if' para verificar se a energia é maior que 5. Se for, usa o print para mostrar: 'Poder Total!'.",
    target: "Poder Total!"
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
      
      const finalOutput = capturedOutput.trim();
      if (finalOutput === lessonData.target) {
        setTimeout(() => setShowReward(true), 300);
      } else {
        const c = code.toLowerCase();
        if (!c.includes("if")) setHint("Precisas de usar a palavra mágica 'if' para decidir!");
        else if (!c.includes(">")) setHint("Usa o sinal de maior (>) para comparar a energia.");
        else if (!c.includes(":")) setHint("Não te esqueças dos dois pontos (:) no final da linha do if!");
        else if (!c.includes("print")) setHint("O 'if' funcionou, mas falta o print para mostrar a mensagem!");
        else setHint("Verifica se escreveste exatamente 'Poder Total!' dentro do print.");
      }
    } catch (err) { 
      setOutput(`❌ Erro no código:\n${err.message}`);
      if (err.message.includes("indentation")) {
        setHint("Dica de Mestre: O código dentro do 'if' precisa de um espaço (Tab) à esquerda!");
      }
    }
  };

  const steps = [
    { img: "🛣️", title: "O que é uma Decisão?", text: "Na vida, tomamos decisões o tempo todo: SE estiver a chover, levo o guarda-chuva. No código, fazemos o mesmo com o 'if'!", color: "bg-indigo-500" },
    { img: "🔑", title: "A Palavra Mágica", text: "Escrevemos 'if' seguido de uma condição. Por exemplo: if energia > 5: . Isto diz ao PC: 'Só entra aqui se isto for verdade!'", color: "bg-orange-500" },
    { img: "🌌", title: "O Espaço Mágico", text: "Importante! Tudo o que estiver dentro do 'if' tem de ter um espaço à esquerda (Indentação). É assim que o PC sabe o que faz parte da decisão.", color: "bg-emerald-500" }
  ];

  if (loading) return (
    <div className={`min-h-screen ${darkMode ? 'bg-slate-900' : 'bg-indigo-600'} flex items-center justify-center text-white font-black uppercase tracking-widest animate-pulse`}>
      A carregar caminhos...
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col text-slate-900 dark:text-slate-100 animate-in fade-in duration-700">
       <nav className="bg-white dark:bg-slate-900 border-b-4 border-indigo-100 dark:border-slate-800 p-4 flex justify-between items-center sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-400"><ArrowLeft size={24} /></button>
            <div>
              <h1 className="font-black text-indigo-900 dark:text-white leading-none uppercase text-xs">Módulo 2: Decisões</h1>
              <p className="text-sm text-indigo-500 font-bold">{lessonData.title}</p>
            </div>
          </div>
          <button onClick={toggleDarkMode} className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500">{darkMode ? <Sun size={20} /> : <Moon size={20} />}</button>
       </nav>

       {view === 'intro' ? (
         <div className="flex-grow flex items-center justify-center p-6 bg-indigo-50 dark:bg-slate-950">
            <div className="max-w-md w-full bg-white dark:bg-slate-900 rounded-[48px] p-10 text-center shadow-2xl border-b-[12px] border-indigo-100 dark:border-slate-800 animate-in zoom-in duration-500">
               <div className={`w-20 h-20 ${steps[introStep].color} rounded-3xl flex items-center justify-center text-4xl mx-auto mb-6 shadow-md animate-bounce`}>{steps[introStep].img}</div>
               <h2 className="text-2xl font-black mb-4 uppercase italic dark:text-white tracking-tighter tracking-widest">{steps[introStep].title}</h2>
               <p className="text-slate-500 dark:text-slate-400 mb-8 font-bold leading-relaxed">{steps[introStep].text}</p>
               <div className="flex justify-between items-center">
                  <button disabled={introStep === 0} onClick={() => setIntroStep(s => s - 1)} className="font-black text-slate-300 hover:text-indigo-500 disabled:opacity-0 transition-all">VOLTAR</button>
                  {introStep < steps.length - 1 ? 
                    <button onClick={() => setIntroStep(s => s + 1)} className="bg-indigo-600 text-white px-8 py-3 rounded-2xl font-black shadow-[0_4px_0_0_#312e81]">PRÓXIMO</button> :
                    <button onClick={() => setView('coding')} className="bg-orange-500 text-white px-8 py-3 rounded-2xl font-black shadow-[0_4px_0_0_#c2410c] animate-pulse uppercase">Escolher Caminho!</button>
                  }
               </div>
            </div>
         </div>
       ) : (
         <div className="flex-grow flex flex-col lg:flex-row overflow-hidden">
            <div className="lg:w-1/3 p-6 overflow-y-auto bg-white dark:bg-slate-900/50 border-r-2 border-slate-100 dark:border-slate-800">
               <div className="bg-indigo-600 rounded-3xl p-6 text-white shadow-xl mb-6 animate-in slide-in-from-left duration-500">
                  <h2 className="font-black italic uppercase flex items-center gap-2"><GitBranch size={20}/> DESAFIO LÓGICO</h2>
                  <p className="text-sm mt-2 leading-relaxed">{lessonData.task}</p>
               </div>
               {hint && <div className="bg-amber-50 dark:bg-amber-900/20 p-4 rounded-2xl border-2 border-amber-200 text-amber-800 dark:text-amber-200 text-sm font-bold italic animate-in slide-in-from-left-5">💡 {hint}</div>}
               <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 mt-4">
                  <div className="flex items-center gap-2 mb-2 text-indigo-500"><Terminal size={16}/> <span className="text-[10px] font-black uppercase">Exemplo:</span></div>
                  <code className="text-[10px] block font-mono text-slate-500 dark:text-slate-400">
                    if forca &gt; 5:<br/>
                    &nbsp;&nbsp;print("Forte!")
                  </code>
               </div>
            </div>
            <div className="flex-grow p-6 flex flex-col gap-6 bg-slate-100 dark:bg-slate-950 animate-in zoom-in-95 duration-500">
               <div className="bg-white dark:bg-slate-900 rounded-[32px] shadow-sm border-b-8 border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col">
                  <div className="p-3 bg-slate-800 flex justify-between items-center">
                    <span className="text-xs text-slate-400 font-mono font-bold uppercase tracking-widest ml-2">decisao.py</span>
                    <button onClick={runCode} className="bg-green-500 text-white px-6 py-1.5 rounded-full text-xs font-black shadow-[0_3px_0_0_#166534] active:translate-y-1 active:shadow-none transition-all">EXECUTAR LÓGICA</button>
                  </div>
                  <textarea value={code} onChange={(e) => setCode(e.target.value)} className="w-full h-64 p-6 font-mono text-sm focus:outline-none dark:bg-slate-900 dark:text-indigo-100 resize-none border-none leading-relaxed" spellCheck="false" />
               </div>
               <div className="bg-slate-900 rounded-[32px] border-b-8 border-slate-950 p-6 min-h-[140px] text-green-400 font-mono text-sm overflow-auto">
                 {output || "O computador está à espera da tua decisão..."}
               </div>
            </div>
         </div>
       )}

       {showReward && (
         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-indigo-900/80 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white dark:bg-slate-900 rounded-[48px] p-10 text-center max-w-sm w-full shadow-2xl border-b-8 border-green-500 animate-in zoom-in duration-500">
               <div className="w-24 h-24 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Split className="text-indigo-500 w-12 h-12 animate-pulse" />
               </div>
               <h3 className="text-3xl font-black text-indigo-900 dark:text-white mb-2 uppercase italic tracking-widest tracking-tighter">MESTRE DA LÓGICA! 🎉</h3>
               <p className="text-slate-500 dark:text-slate-400 font-bold mb-8">Agora o teu código já sabe escolher o melhor caminho. Que poder!</p>
               <button onClick={onBack} className="w-full bg-green-500 text-white py-4 rounded-3xl font-black text-xl shadow-[0_6px_0_0_#166534] active:translate-y-1 transition-all">PRÓXIMA MISSÃO</button>
            </div>
         </div>
       )}
    </div>
  );
}