import { ArrowRight, Database, GitGraph, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Intro({ onStart }) {
    return (
        <div className="flex flex-col items-center justify-center py-12 text-center">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="max-w-4xl mx-auto space-y-8"
            >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-purple-300 backdrop-blur-md mb-4">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    System Online
                </div>

                <h1 className="text-6xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/40 pb-4">
                    Matchmaking <br />
                    <span className="text-purple-400">Simulation</span>
                </h1>

                <div className="flex flex-col gap-2">
                    <p className="text-sm text-purple-300/80 font-mono uppercase tracking-widest">
                        DSA Lab Project
                    </p>
                    <p className="text-xl text-white/50 max-w-2xl mx-auto leading-relaxed">
                        A real-time visualization of a Binary Search Tree (BST) based matchmaking algorithm.
                        Optimized for low-latency player pairing based on MMR skill gaps.
                    </p>
                    <p className="text-sm text-white/30 font-medium mt-2">
                        Vignesh Hariharan [1RV24CS317]
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6 mt-16 text-left">
                    <Card
                        icon={<GitGraph className="w-6 h-6 text-blue-400" />}
                        title="BST Architecture"
                        desc="Utilizes efficient tree traversal to find skill neighbors in O(log n) time."
                    />
                    <Card
                        icon={<Database className="w-6 h-6 text-purple-400" />}
                        title="Dynamic Ranges"
                        desc="Search range expands over time to guarantee matches for all players."
                    />
                    <Card
                        icon={<Zap className="w-6 h-6 text-yellow-400" />}
                        title="Real-time Engine"
                        desc="Process thousands of tick events with millisecond precision."
                    />
                </div>

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onStart}
                    className="mt-16 group relative inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-bold text-lg hover:bg-purple-50 hover:shadow-[0_0_40px_-10px_rgba(168,85,247,0.5)] transition-all"
                >
                    Initialize Simulation
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
            </motion.div>
        </div>
    );
}

function Card({ icon, title, desc }) {
    return (
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
            <div className="mb-4 p-3 bg-white/5 rounded-xl w-fit">{icon}</div>
            <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
            <p className="text-white/40 text-sm">{desc}</p>
        </div>
    )
}
