import React, { useState, useEffect } from 'react';
import { 
  Sparkles, ArrowLeft, Sun, Moon, Target, PlayCircle, Trophy, 
  Lightbulb, ChevronLeft, ChevronRight, MessageSquare, Zap, User
} from 'lucide-react';

export function LessonFour({ onBack, darkMode, toggleDarkMode }) {
  const [pyodide, setPyodide] = useState(null);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('intro'); // 'intro' ou 'coding'
  const [introStep, setIntroStep] = useState(0);
  const [code, setCode] = useState("# Aula 04: O Comando Input\n# Pergunta o nome e diz Olá!\n\n");
  const [output, setOutput] = useState("");
  const [hint, setHint] = useState("");
  const [showReward, setShowReward] = useState(false);

  const lessonData = {
    title: "Aula 04: Conversa com o PC",
    description: "Já aprendeste a fazer o PC falar, mas sabias que ele também sabe ouvir? O comando 'input' serve para o computador fazer uma pergunta e esperar pela tua resposta!",
    task: "Cria uma variável chamada 'nome'. Usa o comando 'input()' para guardar o nome nela. Depois, usa o 'print' para dizer 'Olá ' seguido do nome!",
    target_match: /Olá\s+\w+/i // Valida se o output começa com Olá e tem um nome
  };

  useEffect(() => {
    async function initPyodide() {
      if (window.loadPyodide) {
        try {
          const py = await window.loadPyodide();
          // Configuração especial para simular o input no ambiente web
          await py.runPythonAsync(`
            import builtins
            import js
            def custom_input(p=""):
                return "Davi" # Valor simulado para o teste automático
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
      await pyodide.runPythonAsync(code);
      
      const finalOutput = capturedOutput.trim();
      // Validação: Verifica se o output contém "Olá Davi" (já que o input simulado é Davi)
      if (finalOutput.toLowerCase().includes("olá davi") || finalOutput.toLowerCase().includes("ola davi")) {
        setTimeout(() => setShowReward(true), 300);
      } else {
        const c = code.toLowerCase();
        if (!c.includes("input")) setHint("Precisas de usar o comando 'input()' para ouvir o utilizador!");
        else if (!c.includes("nome")) setHint("Não te esqueças de guardar o resultado na variável 'nome'.");
        else if (!c.includes("print")) setHint("Quase lá! Agora usa o 'print' para mostrar a saudação.");
        else setHint("Verifica se escreveste 'Olá ' com espaço antes do nome.");
      }
    } catch (err) { 
      setOutput(`❌ Erro: ${err.message}`);
    }
  };

  const steps = [
    { img: "👂", title: "O PC sabe ouvir!", text: "Até agora o PC só falava. Com o comando 'input()', ele para tudo e fica à espera que tu digites algo.", color: "bg-blue-500" },
    { img: "📥", title: "Guardar a Resposta", text: "Como a resposta pode ser qualquer coisa, precisamos de uma 'caixa' (variável) para a guardar. Ex: nome = input()", color: "bg-purple-500" },
    { img: "💬", title: "Responder de Volta", text: "Depois de guardar, podes usar essa informação para criar frases personalizadas!", color: "bg-orange-500" }
  ];

  if (loading) return (
    <div className={`min-h-screen ${darkMode ? 'bg-slate-900' : 'bg-indigo-600'} flex items-center justify-center text-white font-black uppercase tracking-widest animate-pulse`}>
      A sintonizar rádio...
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col text-slate-900 dark:text-slate-100 animate-in fade-in duration-700">
       <nav className="bg-white dark:bg-slate-900 border-b-4 border-indigo-100 dark:border-slate-800 p-4 flex justify-between items-center sticky top-0 z-30">
          <button onClick={onBack} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-400"><ArrowLeft size={24} /></button>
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
                    <button onClick={() => setView('coding')} className="bg-orange-500 text-white px-8 py-3 rounded-2xl font-black shadow-[0_4px_0_0_#c2410c] animate-pulse">VAMOS FALAR!</button>
                  }
               </div>
            </div>
         </div>
       ) : (
         <div className="flex-grow flex flex-col lg:flex-row overflow-hidden">
            <div className="lg:w-1/3 p-6 overflow-y-auto bg-white dark:bg-slate-900/50 border-r-2 border-slate-100 dark:border-slate-800">
               <div className="bg-indigo-600 rounded-3xl p-6 text-white shadow-xl mb-6 animate-in slide-in-from-left duration-500">
                  <h2 className="font-black italic uppercase tracking-tighter">Tarefa Interativa</h2>
                  <p className="text-sm mt-2 leading-relaxed">{lessonData.task}</p>
               </div>
               {hint && <div className="bg-amber-50 dark:bg-amber-900/20 p-4 rounded-2xl border-2 border-amber-200 text-amber-800 dark:text-amber-200 text-sm font-bold italic animate-in slide-in-from-left-5">💡 {hint}</div>}
               <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-2xl flex items-center gap-3 border border-blue-100 dark:border-blue-800 mt-4">
                  <MessageSquare className="text-blue-500" size={20} />
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Dica: nome = input()</p>
               </div>
            </div>
            <div className="flex-grow p-6 flex flex-col gap-6 bg-slate-100 dark:bg-slate-950 animate-in zoom-in-95 duration-500">
               <div className="bg-white dark:bg-slate-900 rounded-[32px] shadow-sm border-b-8 border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col">
                  <div className="p-3 bg-slate-800 flex justify-between items-center">
                    <span className="text-xs text-slate-400 font-mono font-bold uppercase tracking-widest ml-2">conversa.py</span>
                    <button onClick={runCode} className="bg-green-500 text-white px-6 py-1.5 rounded-full text-xs font-black shadow-[0_3px_0_0_#166534] active:translate-y-1 transition-all">LANÇAR FEITIÇO</button>
                  </div>
                  <textarea value={code} onChange={(e) => setCode(e.target.value)} className="w-full h-64 p-6 font-mono text-sm focus:outline-none dark:bg-slate-900 dark:text-indigo-100 resize-none border-none leading-relaxed" spellCheck="false" />
               </div>
               <div className="bg-slate-900 rounded-[32px] border-b-8 border-slate-950 p-6 min-h-[140px] text-green-400 font-mono text-sm overflow-auto">
                 {output || "O computador está à espera de ouvir..."}
               </div>
            </div>
         </div>
       )}

       {showReward && (
         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-indigo-900/80 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white dark:bg-slate-900 rounded-[48px] p-10 text-center max-w-sm w-full shadow-2xl border-b-8 border-green-500 animate-in zoom-in duration-500">
               <Trophy className="text-yellow-500 w-12 h-12 mx-auto mb-4 animate-bounce" />
               <h3 className="text-3xl font-black text-indigo-900 dark:text-white mb-4 italic uppercase tracking-tighter">AMIGOS PARA SEMPRE! 🎉</h3>
               <p className="text-slate-500 dark:text-slate-400 font-bold mb-8">Agora o computador já sabe o teu nome. Que grande passo!</p>
               <button onClick={onBack} className="w-full bg-green-500 text-white py-4 rounded-3xl font-black text-xl shadow-[0_6px_0_0_#166534] active:translate-y-1 transition-all">PRÓXIMA MISSÃO</button>
            </div>
         </div>
       )}
    </div>
  );
}