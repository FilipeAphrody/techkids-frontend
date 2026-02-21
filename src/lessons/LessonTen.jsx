import React, { useState, useEffect } from 'react';
import { 
  Sparkles, ArrowLeft, Sun, Moon, Target, PlayCircle, Trophy, 
  Lightbulb, ChevronLeft, ChevronRight, Zap, Shield, Swords, Gamepad2, Terminal
} from 'lucide-react';

export function LessonTen({ onBack, darkMode, toggleDarkMode }) {
  const [pyodide, setPyodide] = useState(null);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('intro'); // 'intro' ou 'coding'
  const [introStep, setIntroStep] = useState(0);
  const [code, setCode] = useState("# Projeto Final: O Jogo de Adivinhação\n# Combina os teus poderes aqui!\nimport random\n\n");
  const [output, setOutput] = useState("");
  const [hint, setHint] = useState("");
  const [showReward, setShowReward] = useState(false);

  const lessonData = {
    title: "Aula 10: O Jogo do Destino",
    description: "Chegou o momento do grande desafio! Vais criar um jogo real. O computador vai escolher um número secreto e tu tens de tentar adivinhar qual é.",
    task: "1. Importa o 'random'.\n2. Cria uma variável 'secreto' que sorteia de 1 a 5.\n3. Pede um número ao utilizador com 'input()' e guarda na variável 'chute'.\n4. Usa o 'if' para comparar: se o 'chute' for igual ao 'secreto', diz 'Ganhaste!', senão diz 'Perbeste!'",
  };

  useEffect(() => {
    async function initPyodide() {
      if (window.loadPyodide) {
        try {
          const py = await window.loadPyodide();
          // Configuração para simular input e tornar o random previsível para teste
          await py.runPythonAsync(`
            import builtins
            import random
            
            # Simulamos o input do utilizador como "3"
            def custom_input(p=""):
                return "3"
            builtins.input = custom_input

            # Forçamos o random a dar sempre 3 para o teste passar
            def mock_randint(a, b):
                return 3
            random.randint = mock_randint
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
      
      const finalOutput = capturedOutput.trim().toLowerCase();
      // Validação: como mockamos o segredo e o chute para 3, o resultado deve ser "Ganhaste!"
      if (finalOutput.includes("ganhaste")) {
        setTimeout(() => setShowReward(true), 300);
      } else {
        const c = code.toLowerCase();
        if (!c.includes("import random")) setHint("Precisas de importar o módulo random primeiro!");
        else if (!c.includes("input")) setHint("Não te esqueças de pedir o chute com input()!");
        else if (!c.includes("if")) setHint("Usa o comando 'if' para ver se o jogador acertou.");
        else if (finalOutput.includes("perbeste")) setHint("Quase! O teu código detetou o erro, mas queremos que venças este desafio final. Verifica a comparação!");
        else setHint("O computador não deu a resposta certa. Escreveste 'Ganhaste!' dentro do print?");
      }
    } catch (err) { 
      setOutput(`❌ Erro no projeto:\n${err.message}`);
    }
  };

  const steps = [
    { 
      img: "🏆", 
      title: "O Grande Projeto", 
      text: "Hoje vais construir um jogo de adivinhação do início ao fim. É a prova de que já és um programador de verdade!", 
      color: "bg-indigo-600" 
    },
    { 
      img: "🧩", 
      title: "Unindo as Peças", 
      text: "Vais usar o 'import' para a sorte, o 'input' para ouvir o jogador e o 'if' para decidir quem ganha. É a receita perfeita!", 
      color: "bg-orange-500" 
    },
    { 
      img: "⚔️", 
      title: "Dica de Herói", 
      text: "Lembra-te: quando recebes um número do input(), ele vem como texto. Usa 'int(input())' para o transformar num número de verdade!", 
      color: "bg-red-500" 
    }
  ];

  if (loading) return (
    <div className={`min-h-screen ${darkMode ? 'bg-slate-900' : 'bg-indigo-600'} flex items-center justify-center text-white font-black uppercase tracking-widest animate-pulse`}>
      A preparar o boss final...
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col text-slate-900 dark:text-slate-100 animate-in fade-in duration-700">
       <nav className="bg-white dark:bg-slate-900 border-b-4 border-indigo-100 dark:border-slate-800 p-4 flex justify-between items-center sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-400"><ArrowLeft size={24} /></button>
            <div>
              <h1 className="font-black text-indigo-900 dark:text-white leading-none uppercase text-xs">Módulo 2: Projeto Final</h1>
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
                    <button onClick={() => setView('coding')} className="bg-orange-500 text-white px-8 py-3 rounded-2xl font-black shadow-[0_4px_0_0_#c2410c] animate-pulse uppercase italic">Iniciar Jogo!</button>
                  }
               </div>
            </div>
         </div>
       ) : (
         <div className="flex-grow flex flex-col lg:flex-row overflow-hidden">
            <div className="lg:w-1/3 p-6 overflow-y-auto bg-white dark:bg-slate-900/50 border-r-2 border-slate-100 dark:border-slate-800">
               <div className="bg-indigo-600 rounded-3xl p-6 text-white shadow-xl mb-6 animate-in slide-in-from-left duration-500">
                  <h2 className="font-black italic uppercase flex items-center gap-2 tracking-tighter"><Swords size={20}/> DESAFIO MESTRE</h2>
                  <p className="text-sm mt-2 leading-relaxed whitespace-pre-line">{lessonData.task}</p>
               </div>
               {hint && <div className="bg-amber-50 dark:bg-amber-900/20 p-4 rounded-2xl border-2 border-amber-200 text-amber-800 dark:text-amber-200 text-sm font-bold italic animate-in slide-in-from-left-5">💡 {hint}</div>}
               <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 mt-4">
                  <div className="flex items-center gap-2 mb-2 text-indigo-500"><Terminal size={16}/> <span className="text-[10px] font-black uppercase tracking-widest">Estrutura Final:</span></div>
                  <code className="text-[10px] block font-mono text-slate-500 dark:text-slate-400 leading-relaxed">
                    import random<br/>
                    secreto = random.randint(1, 5)<br/>
                    chute = int(input())<br/>
                    if chute == secreto:<br/>
                    &nbsp;&nbsp;print("Ganhaste!")
                  </code>
               </div>
            </div>
            <div className="flex-grow p-6 flex flex-col gap-6 bg-slate-100 dark:bg-slate-950 animate-in zoom-in-95 duration-500">
               <div className="bg-white dark:bg-slate-900 rounded-[32px] shadow-sm border-b-8 border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col">
                  <div className="p-3 bg-slate-800 flex justify-between items-center">
                    <span className="text-xs text-slate-400 font-mono font-bold uppercase tracking-widest ml-2">meu_jogo.py</span>
                    <button onClick={runCode} className="bg-green-500 text-white px-6 py-1.5 rounded-full text-xs font-black shadow-[0_3px_0_0_#166534] active:translate-y-1 active:shadow-none transition-all">LANÇAR PROJETO</button>
                  </div>
                  <textarea value={code} onChange={(e) => setCode(e.target.value)} className="w-full h-80 p-6 font-mono text-sm focus:outline-none dark:bg-slate-900 dark:text-indigo-100 resize-none border-none leading-relaxed" spellCheck="false" />
               </div>
               <div className="bg-slate-900 rounded-[32px] border-b-8 border-slate-950 p-6 min-h-[140px] text-green-400 font-mono text-sm overflow-auto">
                 {output || "O jogo está à espera do teu código..."}
               </div>
            </div>
         </div>
       )}

       {showReward && (
         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-indigo-900/80 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white dark:bg-slate-900 rounded-[48px] p-10 text-center max-w-sm w-full shadow-2xl border-b-8 border-green-500 animate-in zoom-in duration-500">
               <div className="w-24 h-24 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Gamepad2 className="text-indigo-500 w-12 h-12 animate-pulse" />
               </div>
               <h3 className="text-3xl font-black text-indigo-900 dark:text-white mb-2 uppercase italic tracking-widest tracking-tighter">GAMEDEV JÚNIOR! 🎉</h3>
               <p className="text-slate-500 dark:text-slate-400 font-bold mb-8">Parabéns! Criaste o teu primeiro jogo. Completaste a Fase 2 com sucesso!</p>
               <button onClick={onBack} className="w-full bg-green-500 text-white py-4 rounded-3xl font-black text-xl shadow-[0_6px_0_0_#166534] active:translate-y-1 transition-all">FINALIZAR FASE 2</button>
            </div>
         </div>
       )}
    </div>
  );
}