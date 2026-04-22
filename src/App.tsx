/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { SnakeGame } from './components/SnakeGame.tsx';
import { MusicPlayer } from './components/MusicPlayer.tsx';
import { motion } from 'motion/react';
import { Cpu, Github, ExternalLink } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 md:p-8 overflow-hidden">
      {/* Background Atmosphere */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-pink/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-blue/10 rounded-full blur-[120px] animate-pulse delay-1000" />
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{ 
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', 
            backgroundSize: '40px 40px' 
          }} 
        />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr,400px] gap-8 items-start">
        {/* Main Game Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col gap-8 items-center lg:items-start"
        >
          <div className="flex flex-col">
            <div className="flex items-center gap-2 mb-2">
              <Cpu className="w-4 h-4 text-neon-pink" />
              <span className="text-xs font-mono uppercase tracking-[0.3em] text-white/40">Neural Link Active</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-tight">
              NEON <br />
              <span className="glow-pink">RHYTHMS</span>
            </h1>
          </div>

          <div className="w-full flex justify-center lg:justify-start">
            <SnakeGame />
          </div>
        </motion.div>

        {/* Sidebar / Music Section */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col gap-8"
        >
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold tracking-tight glow-blue">Audio Interface</h2>
            <MusicPlayer />
          </div>

          <div className="flex flex-col gap-4 p-6 bg-white/5 border border-white/10 rounded-3xl">
            <h3 className="text-sm font-bold uppercase tracking-widest text-white/40">System Diagnostics</h3>
            <div className="space-y-3">
              {[
                { label: 'Latency', value: '1.2ms', color: 'text-neon-green' },
                { label: 'Neural Sync', value: 'Optimized', color: 'text-neon-blue' },
                { label: 'Cores', value: 'Active (12)', color: 'text-white/60' }
              ].map((stat, i) => (
                <div key={i} className="flex justify-between items-center text-xs font-mono">
                  <span className="text-white/40 uppercase">{stat.label}</span>
                  <div className="h-[1px] flex-1 mx-4 bg-white/5" />
                  <span className={stat.color}>{stat.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between px-2">
            <div className="flex gap-4">
              <button className="text-white/20 hover:text-white transition-colors cursor-pointer" id="github-link"><Github className="w-5 h-5" /></button>
              <button className="text-white/20 hover:text-white transition-colors cursor-pointer" id="share-link"><ExternalLink className="w-5 h-5" /></button>
            </div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-white/20">v2.4.0_Stable</span>
          </div>
        </motion.div>
      </div>

      {/* Decorative borders */}
      <div className="fixed top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-pink via-neon-blue to-neon-purple opacity-40" />
      <div className="fixed bottom-0 left-0 w-full h-1 bg-gradient-to-r from-neon-purple via-neon-blue to-neon-pink opacity-40" />
    </div>
  );
}
