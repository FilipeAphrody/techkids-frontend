import React, { useState, useEffect } from 'react';
import { 
  Sparkles, ArrowLeft, Sun, Moon, Target, PlayCircle, Trophy 
} from 'lucide-react';

export function LessonOne({ onBack, darkMode, toggleDarkMode }) {
  const [pyodide, setPyodide] = useState(null);
  const [loading, setLoading] = useState(true);
  const [code, setCode] = useState("# Escreva o seu feitiço aqui!\nprint('Abracadabra!')");
  const [output, setOutput] = useState("");
  const [showReward, setShowReward] = useState(false);

  const lessonData = {
    title: "Aula 01: O Feitiço da Voz",
    description: "Você sabia que os computadores são como gênios da lâmpada? Eles só fazem o que você manda! O primeiro comando que todo mestre programador aprende é o 'print'. Ele faz o computador falar!",
    task: "Sua missão é fazer o computador dizer exatamente: 'Abracadabra!'. Digite isso dentro dos parênteses do print.",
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
    setOutput("");
    if (!pyodide) return;
    try {
      let capturedOutput = "";
      pyodide.setStdout({ 
        batched: (msg) => { 
          capturedOutput += msg; 
          setOutput(prev => prev + msg + "\n"); 
        } 
      });

      await pyodide.runPythonAsync(code);
      
      if (capturedOutput.trim() === lessonData.target) {
        setTimeout(() => setShowReward(true), 300);
      }
    } catch (err) {
      setOutput(`❌ Erro no feitiço:\n${err.message}`);
    }
  };

  if (loading) return (
    <div className={`min-h-screen ${darkMode ? 'bg-slate-900' : 'bg-indigo-600'} flex items-center justify-center`}>
      <div className="text-white text-center">
        <Sparkles className="w-12 h-12 animate-spin mx-auto mb-4 text-yellow-400" />
        <p className="font-black text-xl uppercase tracking-widest">Iniciando Laboratório...</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-500 font-sans flex flex-col text-slate-900 dark:text-slate-100 animate-in fade-in duration-700">
      <nav className="bg-white dark:bg-slate-900 border-b-4 border-indigo-100 dark:border-slate-800 p-4 flex justify-between items-center sticky top-0 z-30">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-400">
            <ArrowLeft size={24} />
          </button>
          <div>
            <h1 className="font-black text-indigo-900 dark:text-white leading-none uppercase text-xs">Módulo 1: Lógica</h1>
            <p className="text-sm text-indigo-500 font-bold">{lessonData.title}</p>
          </div>
        </div>
        <button onClick={toggleDarkMode} className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500">
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </nav>

      <div className="flex-grow flex flex-col lg:flex-row overflow-hidden">
        <div className="lg:w-1/3 p-6 overflow-y-auto bg-white dark:bg-slate-900/50 border-r-2 border-slate-100 dark:border-slate-800">
          <div className="space-y-6">
            <div className="bg-indigo-600 rounded-3xl p-6 text-white shadow-xl animate-in slide-in-from-left duration-500">
              <h2 className="text-2xl font-black mb-2 italic uppercase">A Magia do Print</h2>
              <p className="text-indigo-100 text-sm leading-relaxed">{lessonData.description}</p>
            </div>
            <div className="bg-orange-50 dark:bg-orange-900/10 border-2 border-orange-100 dark:border-orange-900/20 rounded-3xl p-6 animate-in slide-in-from-left duration-700">
              <h3 className="text-orange-600 font-black flex items-center gap-2 mb-3"><Target size={20} /> TAREFA:</h3>
              <p className="text-slate-700 dark:text-slate-300 font-bold text-sm leading-relaxed">{lessonData.task}</p>
            </div>
          </div>
        </div>

        <div className="flex-grow flex flex-col bg-slate-100 dark:bg-slate-950 p-6 gap-6 overflow-y-auto animate-in zoom-in-95 duration-500">
          <div className="bg-white dark:bg-slate-900 rounded-[32px] shadow-sm border-b-8 border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden">
            <div className="bg-slate-800 p-3 flex justify-between items-center">
              <span className="text-xs text-slate-400 font-mono font-bold uppercase tracking-widest">desafio_voz.py</span>
              <button onClick={runCode} className="bg-green-500 text-white px-6 py-2 rounded-full text-xs font-black shadow-[0_3px_0_0_#166534] hover:scale-105 active:translate-y-1 transition-all">
                EXECUTAR CÓDIGO
              </button>
            </div>
            <textarea value={code} onChange={(e) => setCode(e.target.value)} className="w-full h-64 p-6 font-mono text-sm focus:outline-none dark:bg-slate-900 dark:text-indigo-100 resize-none border-none leading-relaxed" spellCheck="false" />
          </div>
          <div className="bg-slate-900 rounded-[32px] border-b-8 border-slate-950 p-6 min-h-[140px] font-mono text-green-400 text-sm">
            {output || "Aguardando execução..."}
          </div>
        </div>
      </div>

      {showReward && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-indigo-900/80 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white dark:bg-slate-900 rounded-[48px] p-10 max-w-sm w-full text-center shadow-2xl border-b-8 border-green-500 animate-in zoom-in duration-500">
            <Trophy className="text-yellow-500 w-12 h-12 mx-auto mb-6 animate-bounce" />
            <h3 className="text-3xl font-black text-indigo-900 dark:text-white mb-2 uppercase italic tracking-tighter">INCRÍVEL! 🎉</h3>
            <p className="text-slate-500 dark:text-slate-400 font-bold mb-8">Você fez o computador falar! Ganhou 50 XP.</p>
            <button onClick={onBack} className="w-full bg-green-500 text-white py-4 rounded-3xl font-black text-xl shadow-[0_6px_0_0_#166534] active:translate-y-1 transition-all">VOLTAR AO PAINEL</button>
          </div>
        </div>
      )}
    </div>
  );
}