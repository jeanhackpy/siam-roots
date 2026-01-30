import React, { useState } from 'react';
import { Scene3D } from './components/Scene3D';
import { Assistant } from './components/Assistant';
import { HERBS } from './constants';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Leaf, Activity, Star } from 'lucide-react';

const App: React.FC = () => {
  const [activeHerbIndex, setActiveHerbIndex] = useState(0);
  const activeHerb = HERBS[activeHerbIndex];

  const nextHerb = () => {
    setActiveHerbIndex((prev) => (prev + 1) % HERBS.length);
  };

  const prevHerb = () => {
    setActiveHerbIndex((prev) => (prev - 1 + HERBS.length) % HERBS.length);
  };

  return (
    <div className="relative w-full min-h-screen overflow-hidden text-white font-sans selection:bg-gold selection:text-black">
      {/* 3D Background */}
      <Scene3D activeHerb={activeHerb} />

      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 w-full z-40 p-6 flex justify-between items-center bg-gradient-to-b from-black/80 to-transparent pointer-events-none">
        <div className="pointer-events-auto">
          <h1 className="font-serif text-3xl font-bold tracking-widest text-gold drop-shadow-lg">SIAM ROOTS</h1>
          <p className="text-xs text-gray-400 tracking-[0.3em] uppercase mt-1">L'Excellence Botanique</p>
        </div>
        <div className="flex gap-4 pointer-events-auto">
           {HERBS.map((herb, idx) => (
             <button 
               key={herb.id}
               onClick={() => setActiveHerbIndex(idx)}
               className={`h-2 w-12 rounded-full transition-all duration-500 ${idx === activeHerbIndex ? 'bg-gold w-16' : 'bg-white/20 hover:bg-white/40'}`}
             />
           ))}
        </div>
      </nav>

      {/* Main Content Content */}
      <main className="relative z-10 container mx-auto px-6 h-screen flex flex-col justify-center pointer-events-none">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center h-full">
          
          {/* Left Column: Title & Description */}
          <div className="lg:col-span-6 mt-20 lg:mt-0 pointer-events-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeHerb.id}
                initial={{ opacity: 0, y: 30, scale: 0.95, filter: "blur(10px)" }} 
                animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -30, scale: 1.05, filter: "blur(10px)" }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 border border-gold/50 rounded-full text-gold text-xs uppercase tracking-widest">
                    {activeHerb.scientificName}
                  </span>
                  {activeHerb.yearFocus && (
                    <span className="px-3 py-1 bg-gold text-black rounded-full text-xs font-bold uppercase tracking-widest shadow-[0_0_15px_rgba(212,175,55,0.4)]">
                      Héroïne {activeHerb.yearFocus}
                    </span>
                  )}
                </div>

                <h2 className="font-serif text-6xl md:text-8xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 leading-tight">
                  {activeHerb.name}
                </h2>

                <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-8 max-w-xl border-l-2 border-gold pl-6">
                  {activeHerb.description}
                </p>

                <div className="flex flex-wrap gap-4">
                  {activeHerb.markets.map((market, i) => (
                    <span key={i} className="px-4 py-2 bg-white/5 backdrop-blur-md rounded-lg text-sm text-gold-light border border-white/10">
                      {market}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Column: Stats & Benefits details (Glassmorphism Cards) */}
          <div className="lg:col-span-6 pointer-events-auto flex flex-col items-end gap-6 pb-20 lg:pb-0">
             <AnimatePresence mode="wait">
                <motion.div 
                   key={activeHerb.id + '-benefits'}
                   initial={{ opacity: 0, x: 50, scale: 0.95 }}
                   animate={{ opacity: 1, x: 0, scale: 1 }}
                   exit={{ opacity: 0, x: 20, scale: 1.05 }}
                   transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
                   className="w-full md:w-96"
                >
                  <div className="bg-black/30 backdrop-blur-md border border-white/10 p-8 rounded-3xl shadow-2xl relative overflow-hidden group hover:border-gold/30 transition-colors">
                     {/* Decorative background glow */}
                     <div className="absolute -top-10 -right-10 w-40 h-40 bg-gold/10 rounded-full blur-3xl group-hover:bg-gold/20 transition-all duration-700" />
                     
                     <h3 className="font-serif text-2xl text-gold mb-6 flex items-center gap-2">
                       <Leaf className="w-5 h-5" />
                       Bienfaits Clés
                     </h3>
                     
                     <ul className="space-y-4">
                       {activeHerb.benefits.map((benefit, i) => (
                         <li key={i} className="flex items-start gap-3 text-gray-300">
                           <Star className="w-4 h-4 text-gold shrink-0 mt-1" />
                           <span className="text-sm md:text-base">{benefit}</span>
                         </li>
                       ))}
                     </ul>

                     {activeHerb.stats && (
                       <div className="mt-8 pt-6 border-t border-white/10">
                         <div className="flex items-center gap-3">
                           <Activity className="w-8 h-8 text-phlai" />
                           <div>
                             <div className="text-2xl font-bold text-white">{activeHerb.stats}</div>
                             <div className="text-xs text-gray-400 uppercase tracking-wider">Impact Économique</div>
                           </div>
                         </div>
                       </div>
                     )}
                  </div>
                </motion.div>
             </AnimatePresence>

             {/* Navigation Buttons visible on Desktop */}
             <div className="flex gap-4 mt-8">
               <button onClick={prevHerb} className="p-4 rounded-full border border-white/20 hover:bg-white/10 hover:border-gold transition-all group">
                 <ChevronRight className="w-6 h-6 rotate-180 group-hover:text-gold" />
               </button>
               <button onClick={nextHerb} className="p-4 rounded-full border border-white/20 hover:bg-white/10 hover:border-gold transition-all group">
                 <ChevronRight className="w-6 h-6 group-hover:text-gold" />
               </button>
             </div>
          </div>
        </div>
      </main>

      {/* Floating Elements / UI Accents */}
      <div className="fixed bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent pointer-events-none z-20" />
      
      {/* Educational Assistant */}
      <Assistant currentHerb={activeHerb} />
    </div>
  );
};

export default App;
