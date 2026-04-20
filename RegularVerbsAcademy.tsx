import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Gamepad2, 
  CheckCircle2, 
  AlertCircle, 
  ChevronRight, 
  RotateCcw, 
  Trophy,
  GraduationCap,
  Sparkles,
  Info,
  Activity
} from 'lucide-react';
import confetti from 'canvas-confetti';

// --- Types ---

interface Exercise {
  id: number;
  verb: string;
  sentence: string;
  options: string[];
  correct: string;
  explanation: string;
  meaning: string;
}

// --- Data ---

const EXERCISES: Exercise[] = [
  // HABLAR (1-10)
  { id: 1, verb: 'Hablar', sentence: "Yo ___ mucho español.", options: ["hablo", "habla"], correct: "hablo", meaning: "Ես շատ եմ խոսում իսպաներեն:", explanation: "Yo (Ես) դերանունի դեպքում -ar բայերը ստանում են -o վերջավորություն:" },
  { id: 2, verb: 'Hablar', sentence: "¿Tú ___ alemán?", options: ["hablas", "habla"], correct: "hablas", meaning: "Դու գերմաներեն խոսու՞մ ես:", explanation: "Tú (Դու) դերանունի դեպքում -ar բայերը ստանում են -as վերջավորություն:" },
  { id: 3, verb: 'Hablar', sentence: "Ella ___ muy rápido.", options: ["hablo", "habla"], correct: "habla", meaning: "Նա շատ արագ է խոսում:", explanation: "Ella (Նա) դերանունի դեպքում -ar բայերը ստանում են -a վերջավորություն:" },
  { id: 4, verb: 'Hablar', sentence: "Nosotros ___ por teléfono.", options: ["hablamos", "habláis"], correct: "hablamos", meaning: "Մենք խոսում ենք հեռախոսով:", explanation: "Nosotros (Մենք) դերանունի դեպքում -ar բայերը ստանում են -amos վերջավորություն:" },
  { id: 5, verb: 'Hablar', sentence: "Vosotros ___ con el profesor.", options: ["hablan", "habláis"], correct: "habláis", meaning: "Դուք (հոգնակի) խոսում եք ուսուցչի հետ:", explanation: "Vosotros (Դուք) դերանունի դեպքում -ar բայերը ստանում են -áis վերջավորություն:" },
  { id: 6, verb: 'Hablar', sentence: "Ellos ___ tres idiomas.", options: ["habla", "hablan"], correct: "hablan", meaning: "Նրանք երեք լեզվով են խոսում:", explanation: "Ellos (Նրանք) դերանունի դեպքում -ar բայերը ստանում են -an վերջավորություն:" },
  { id: 7, verb: 'Hablar', sentence: "Usted ___ muy bien.", options: ["habla", "hablo"], correct: "habla", meaning: "Դուք (հարգալից) շատ լավ եք խոսում:", explanation: "Usted (Դուք հարգալից) օգտագործում է 3-րդ դեմքի եզակի վերջավորությունը (-a):" },
  { id: 8, verb: 'Hablar', sentence: "Juan y yo ___ siempre.", options: ["hablamos", "hablan"], correct: "hablamos", meaning: "Խուանը և ես միշտ խոսում ենք:", explanation: "Juan y yo = Nosotros (Մենք) -> -amos:" },
  { id: 9, verb: 'Hablar', sentence: "¿Por qué ___ (tú) tanto?", options: ["hablas", "hablo"], correct: "hablas", meaning: "Ինչու՞ ես (դու) այդքան շատ խոսում:", explanation: "Tú դերանունը հաճախ բաց է թողնվում, բայց վերջավորությունը մնում է -as:" },
  { id: 10, verb: 'Hablar', sentence: "Ana y María ___ español.", options: ["habláis", "hablan"], correct: "hablan", meaning: "Անան և Մարիան խոսում են իսպաներեն:", explanation: "Ana y María = Ellas (Նրանք) -> -an:" },
  
  // COMER (11-20)
  { id: 11, verb: 'Comer', sentence: "Yo ___ pizza los viernes.", options: ["como", "come"], correct: "como", meaning: "Ես ուրբաթ օրերը պիցցա եմ ուտում:", explanation: "Yo (Ես) դերանունի դեպքում -er բայերը ստանում են -o վերջավորություն:" },
  { id: 12, verb: 'Comer', sentence: "¿Qué ___ tú hoy?", options: ["comes", "comen"], correct: "comes", meaning: "Այսօր ի՞նչ ես ուտում:", explanation: "Tú (Դու) դերանունի դեպքում -er բայերը ստանում են -es վերջավորություն:" },
  { id: 13, verb: 'Comer', sentence: "Él ___ mucha fruta.", options: ["como", "come"], correct: "come", meaning: "Նա շատ միրգ է ուտում:", explanation: "Él (Նա) դերանունի դեպքում -er բայերը ստանում են -e վերջավորություն:" },
  { id: 14, verb: 'Comer', sentence: "Nosotros ___ en el restaurante.", options: ["comemos", "coméis"], correct: "comemos", meaning: "Մենք ուտում ենք ռեստորանում:", explanation: "Nosotros (Մենք) դերանունի դեպքում -er բայերը ստանում են -emos վերջավորություն:" },
  { id: 15, verb: 'Comer', sentence: "Vosotros ___ paella.", options: ["comen", "coméis"], correct: "coméis", meaning: "Դուք (հոգնակի) պաելյա եք ուտում:", explanation: "Vosotros (Դուք) դերանունի դեպքում -er բայերը ստանում են -éis վերջավորություն:" },
  { id: 16, verb: 'Comer', sentence: "Mis amigos ___ carne.", options: ["come", "comen"], correct: "comen", meaning: "Իմ ընկերները միս են ուտում:", explanation: "Mis amigos = Ellos (Նրանք) -> -en:" },
  { id: 17, verb: 'Comer', sentence: "Ustedes ___ muy sano.", options: ["comen", "comemos"], correct: "comen", meaning: "Դուք (հոգնակի) շատ առողջ եք սնվում:", explanation: "Ustedes (Դուք հոգնակի) օգտագործում է 3-րդ դեմքի հոգնակի վերջավորությունը (-en):" },
  { id: 18, verb: 'Comer', sentence: "Tú y yo ___ juntos.", options: ["comes", "comemos"], correct: "comemos", meaning: "Դու և ես միասին ենք ուտում:", explanation: "Tú y yo = Nosotros (Մենք) -> -emos:" },
  { id: 19, verb: 'Comer', sentence: "Mi gato ___ pescado.", options: ["como", "come"], correct: "come", meaning: "Իմ կատուն ձուկ է ուտում:", explanation: "Mi gato = Él (Նա) -> -e:" },
  { id: 20, verb: 'Comer', sentence: "Los niños ___ dulces.", options: ["comen", "comemos"], correct: "comen", meaning: "Երեխաները քաղցրավենիք են ուտում:", explanation: "Los niños = Ellos (Նրանք) -> -en:" },

  // VIVIR (21-30)
  { id: 21, verb: 'Vivir', sentence: "Yo ___ en Armenia.", options: ["vivo", "vive"], correct: "vivo", meaning: "Ես ապրում եմ Հայաստանում:", explanation: "Yo (Ես) դերանունի դեպքում -ir բայերը ստանում են -o վերջավորություն:" },
  { id: 22, verb: 'Vivir', sentence: "¿Dónde ___ tú?", options: ["vives", "vivís"], correct: "vives", meaning: "Որտե՞ղ ես ապրում:", explanation: "Tú (Դու) դերանունի դեպքում -ir բայերը ստանում են -es վերջավորություն:" },
  { id: 23, verb: 'Vivir', sentence: "Él ___ solo.", options: ["vives", "vive"], correct: "vive", meaning: "Նա մենակ է ապրում:", explanation: "Él (Նա) դերանունի դեպքում -ir բայերը ստանում են -e վերջավորություն:" },
  { id: 24, verb: 'Vivir', sentence: "Nosotros ___ felices.", options: ["vivimos", "vivís"], correct: "vivimos", meaning: "Մենք երջանիկ ենք ապրում:", explanation: "Nosotros (Մենք) դերանունի դեպքում -ir բայերը ստանում են -imos վերջավորություն:" },
  { id: 25, verb: 'Vivir', sentence: "Vosotros ___ en el centro.", options: ["vivís", "viven"], correct: "vivís", meaning: "Դուք (հոգնակի) կենտրոնում եք ապրում:", explanation: "Vosotros (Դուք) դերանունի դեպքում -ir բայերը ստանում են -ís վերջավորություն:" },
  { id: 26, verb: 'Vivir', sentence: "Mis abuelos ___ en el campo.", options: ["vive", "viven"], correct: "viven", meaning: "Պապիկ-տատիկս գյուղում են ապրում:", explanation: "Mis abuelos = Ellos -> -en:" },
  { id: 27, verb: 'Vivir', sentence: "¿Usted ___ aquí?", options: ["vive", "vivo"], correct: "vive", meaning: "Դուք (հարգալից) այստե՞ղ եք ապրում:", explanation: "Usted -> -e:" },
  { id: 28, verb: 'Vivir', sentence: "Mi hermana ___ en España.", options: ["viven", "vive"], correct: "vive", meaning: "Քույրս ապրում է Իսպանիայում:", explanation: "Mi hermana = Ella -> -e:" },
  { id: 29, verb: 'Vivir', sentence: "Ellas ___ en un piso nuevo.", options: ["vivimos", "viven"], correct: "viven", meaning: "Նրանք ապրում են նոր բնակարանում:", explanation: "Ellas -> -en:" },
  { id: 30, verb: 'Vivir', sentence: "Tú y tu familia ___ bien.", options: ["viven", "vives"], correct: "viven", meaning: "Դու և քո ընտանիքը լավ եք ապրում:", explanation: "Tú y tu familia = Ustedes/Ellos -> -en:" },
];

const THEORY = [
  {
    verb: "Hablar (-AR)",
    desc: "Hablar - խոսել",
    forms: [
      { p: "Yo", s: "hablo", am: "Ես խոսում եմ" },
      { p: "Tú", s: "hablas", am: "Դու խոսում ես" },
      { p: "Él/Ella/Ud.", s: "habla", am: "Նա խոսում է" },
      { p: "Nosotros", s: "hablamos", am: "Մենք խոսում ենք" },
      { p: "Vosotros", s: "habláis", am: "Դուք խոսում եք" },
      { p: "Ellos/Uds.", s: "hablan", am: "Նրանք խոսում են" }
    ]
  },
  {
    verb: "Comer (-ER)",
    desc: "Comer - ուտել",
    forms: [
      { p: "Yo", s: "como", am: "Ես ուտում եմ" },
      { p: "Tú", s: "comes", am: "Դու ուտում ես" },
      { p: "Él/Ella/Ud.", s: "come", am: "Նա ուտում է" },
      { p: "Nosotros", s: "comemos", am: "Մենք ուտում ենք" },
      { p: "Vosotros", s: "coméis", am: "Դուք ուտում եք" },
      { p: "Ellos/Uds.", s: "comen", am: "Նրանք ուտում են" }
    ]
  },
  {
    verb: "Vivir (-IR)",
    desc: "Vivir - ապրել",
    forms: [
      { p: "Yo", s: "vivo", am: "Ես ապրում եմ" },
      { p: "Tú", s: "vives", am: "Դու ապրում ես" },
      { p: "Él/Ella/Ud.", s: "vive", am: "Նա ապրում է" },
      { p: "Nosotros", s: "vivimos", am: "Մենք ապրում ենք" },
      { p: "Vosotros", s: "vivís", am: "Դուք ապրում եք" },
      { p: "Ellos/Uds.", s: "viven", am: "Նրանք ապրում են" }
    ]
  }
];

// --- Components ---

const ProgressBar = ({ current, total }: { current: number, total: number }) => (
  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
    <motion.div 
      initial={{ width: 0 }}
      animate={{ width: `${(current / total) * 100}%` }}
      className="bg-indigo-600 h-full"
    />
  </div>
);

export default function RegularVerbsAcademy() {
  const [view, setView] = useState<'theory' | 'quiz' | 'result'>('theory');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const currentExercise = EXERCISES[currentIdx];

  const handleAnswer = (option: string) => {
    setSelectedOption(option);
    setShowFeedback(true);
    if (option === currentExercise.correct) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    setShowFeedback(false);
    setSelectedOption(null);
    if (currentIdx + 1 < EXERCISES.length) {
      setCurrentIdx(i => i + 1);
    } else {
      setView('result');
      if (score > 25) confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
    }
  };

  const resetGame = () => {
    setCurrentIdx(0);
    setScore(0);
    setShowFeedback(false);
    setSelectedOption(null);
    setView('theory');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-6 md:p-12">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-center gap-6 border-b border-slate-200 pb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
              <GraduationCap size={28} />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight text-slate-800">ԻՍՊԱՆԵՐԵՆԻ ԱԿԱԴԵՄԻԱ</h1>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Կանոնավոր Բայերի Խոնարհում</p>
            </div>
          </div>

          <nav className="flex gap-2 bg-slate-100 p-1.5 rounded-2xl">
            <button 
              onClick={() => setView('theory')}
              className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${view === 'theory' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400 hover:bg-white/50'}`}
            >
              Տեսություն
            </button>
            <button 
              onClick={() => setView('quiz')}
              className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${view !== 'theory' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:bg-white/50'}`}
            >
              Վարժություններ
            </button>
          </nav>
        </header>

        <main>
          <AnimatePresence mode="wait">
            {view === 'theory' && (
              <motion.div 
                key="theory"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-8"
              >
                <div className="bg-indigo-50 border border-indigo-100 p-8 rounded-[2.5rem] flex items-start gap-6">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-indigo-600 shadow-sm shrink-0">
                    <Info size={24} />
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-xl font-black text-indigo-900 border-b border-indigo-200 pb-2 inline-block">Ի՞նչ են կանոնավոր բայերը:</h2>
                    <p className="text-indigo-800/70 font-medium leading-relaxed">
                      Իսպաներենում բայերը բաժանվում են 3 խմբի՝ վերջավորության համաձայն: Կանոնավոր բայերը խոնարհելիս հիմքը մնում է նույնը, փոխվում են միայն վերջջավորությունները:
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {THEORY.map((v, i) => (
                    <div key={i} className="bg-white border border-slate-200 rounded-[2rem] p-6 shadow-sm hover:shadow-xl hover:scale-[1.02] transition-all group">
                      <div className="text-center mb-6">
                        <h3 className="text-2xl font-black text-slate-800 group-hover:text-indigo-600 transition-colors uppercase italic">{v.verb}</h3>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{v.desc}</p>
                      </div>
                      <div className="space-y-3">
                        {v.forms.map((f, fi) => (
                          <div key={fi} className="flex justify-between items-center p-3 rounded-xl bg-slate-50 border border-slate-100 italic">
                            <div>
                              <span className="text-[10px] font-black text-slate-400 uppercase block leading-none mb-1">{f.p}</span>
                              <span className="text-lg font-black text-slate-800">{f.s}</span>
                            </div>
                            <span className="text-[10px] text-slate-400 font-medium text-right">{f.am}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <button 
                  onClick={() => setView('quiz')}
                  className="w-full py-6 bg-indigo-600 text-white rounded-[2rem] font-black uppercase tracking-widest shadow-xl shadow-indigo-200 hover:translate-y-[-2px] active:translate-y-0 transition-all flex items-center justify-center gap-3"
                >
                  Սկսել վարժությունները <ChevronRight size={20} />
                </button>
              </motion.div>
            )}

            {view === 'quiz' && (
              <motion.div 
                key="quiz"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="flex justify-between items-end">
                  <div className="space-y-2">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Առաջընթաց</p>
                    <h2 className="text-3xl font-black text-slate-800">{currentIdx + 1} <span className="text-slate-300">/ 30</span></h2>
                  </div>
                  <div className="text-right space-y-2">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Միավորներ</p>
                    <p className="text-3xl font-black text-indigo-600">{score}</p>
                  </div>
                </div>

                <ProgressBar current={currentIdx + 1} total={30} />

                <div className="bg-white border border-slate-200 rounded-[3rem] p-8 md:p-12 shadow-2xl shadow-slate-200/50 space-y-12 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-8 opacity-5">
                    <Sparkles size={120} />
                  </div>
                  
                  <div className="text-center space-y-6">
                    <div className="inline-block px-4 py-1 rounded-full bg-indigo-100 text-indigo-600 text-[10px] font-black uppercase tracking-widest border border-indigo-200">
                      Verb: {currentExercise.verb}
                    </div>
                    <h3 className="text-3xl md:text-5xl font-black tracking-tight text-slate-800 leading-tight">
                      {currentExercise.sentence.split('___').map((part, i, arr) => (
                        <span key={i}>
                          {part}
                          {i < arr.length - 1 && (
                            <span className="text-indigo-600 underline underline-offset-8 decoration-4 border-b-4 border-indigo-100 inline-block min-w-[120px] text-center bg-indigo-50 px-2 rounded">
                              {showFeedback ? currentExercise.correct : '...'}
                            </span>
                          )}
                        </span>
                      ))}
                    </h3>
                    <p className="text-slate-400 font-medium italic text-lg opacity-70">
                      {currentExercise.meaning}
                    </p>
                  </div>

                  {!showFeedback ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {currentExercise.options.map((opt, i) => (
                        <button
                          key={i}
                          onClick={() => handleAnswer(opt)}
                          className="py-6 rounded-[2rem] border-2 border-slate-100 bg-slate-50 text-xl font-black text-slate-700 hover:border-indigo-600 hover:bg-indigo-50 hover:text-indigo-600 transition-all active:scale-[0.98]"
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-6"
                    >
                      <div className={`p-6 rounded-[2rem] flex items-center gap-4 ${selectedOption === currentExercise.correct ? 'bg-emerald-50 border border-emerald-100 text-emerald-700' : 'bg-rose-50 border border-rose-100 text-rose-700'}`}>
                        {selectedOption === currentExercise.correct ? <CheckCircle2 /> : <AlertCircle />}
                        <div className="space-y-1">
                          <p className="font-black uppercase tracking-wider italic">
                            {selectedOption === currentExercise.correct ? 'ՃԻՇՏ Է!' : 'ՍԽԱԼ Է!'}
                          </p>
                          <p className="text-sm font-medium opacity-80 italic">{currentExercise.explanation}</p>
                        </div>
                      </div>

                      <button 
                        onClick={handleNext}
                        className="w-full py-6 bg-slate-800 text-white rounded-[2rem] font-black uppercase tracking-widest shadow-xl hover:bg-slate-900 transition-all flex items-center justify-center gap-3"
                      >
                        {currentIdx + 1 === EXERCISES.length ? 'Վերջացնել' : 'Հաջորդ հարցը'} <ChevronRight size={20} />
                      </button>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )}

            {view === 'result' && (
              <motion.div 
                key="result"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-12 py-12"
              >
                <div className="relative inline-block">
                  <div className="w-48 h-48 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-2xl relative z-10">
                    <Trophy size={80} />
                  </div>
                  <motion.div 
                    animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.3, 0.1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute inset-0 bg-indigo-400 rounded-full blur-2xl"
                  />
                </div>
                
                <div className="space-y-4">
                  <h2 className="text-5xl font-black tracking-tight text-slate-800">ԳԵՐԱԶԱՆՑ Է!</h2>
                  <div className="bg-white p-12 rounded-[4rem] shadow-2xl shadow-indigo-100 border border-slate-100 inline-block min-w-[320px]">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Ձեր արդյունքը</p>
                    <div className="flex items-baseline justify-center gap-2">
                       <span className="text-8xl font-black text-indigo-600 italic tracking-tighter">{score}</span>
                       <span className="text-3xl font-black text-slate-200">/ 30</span>
                    </div>
                  </div>
                  <p className="text-slate-400 font-medium italic max-w-sm mx-auto">
                    Դուք հաջողությամբ ավարտեցիք խոնարհման բոլոր վարժությունները: Շարունակեք մարզվել:
                  </p>
                </div>

                <button 
                  onClick={resetGame}
                  className="px-12 py-6 bg-indigo-600 text-white rounded-[2rem] font-black uppercase tracking-widest shadow-xl shadow-indigo-200 hover:scale-105 active:scale-95 transition-all flex items-center gap-3 italic mx-auto"
                >
                  <RotateCcw size={20} /> Կրկնել
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Footer */}
        <footer className="text-center pt-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 text-[10px] font-black text-slate-400 uppercase tracking-widest">
            <Activity size={12} className="text-indigo-600" />
            Language Mastery Framework v2.0
          </div>
        </footer>
      </div>
    </div>
  );
}
