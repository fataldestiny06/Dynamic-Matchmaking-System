import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Simulator } from '../logic/Simulator';
import { Users, Clock, Zap, ArrowLeft, Play, Pause, RotateCcw } from 'lucide-react';

export default function Dashboard({ onBack }) {
    const [data, setData] = useState({
        currentTime: 0,
        poolSize: 0,
        totalMatches: 0,
        avgWaitTime: 0,
        avgMmrGap: 0,
        treeRoot: null,
        logs: []
    });

    const simulatorRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);

    useEffect(() => {
        simulatorRef.current = new Simulator((newData) => {
            setData(newData);
        });

        return () => {
            if (simulatorRef.current) simulatorRef.current.stop();
        }
    }, []);

    const togglePlay = () => {
        if (!simulatorRef.current) return;
        if (isPlaying) {
            simulatorRef.current.stop();
        } else {
            simulatorRef.current.start();
        }
        setIsPlaying(!isPlaying);
    };

    const reset = () => {
        if (!simulatorRef.current) return;
        simulatorRef.current.reset();
        setIsPlaying(false);
    }

    return (
        <div className="h-[calc(100vh-140px)] flex flex-col gap-6">
            {/* Control Bar */}
            <div className="flex items-center justify-between bg-white/5 border border-white/10 p-4 rounded-xl backdrop-blur-md">
                <button onClick={onBack} className="text-white/50 hover:text-white transition-colors flex items-center gap-2 text-sm">
                    <ArrowLeft className="w-4 h-4" /> Exit
                </button>

                <div className="flex items-center gap-2">
                    <button
                        onClick={togglePlay}
                        className={`p-3 rounded-full flex items-center gap-2 font-bold transition-all ${isPlaying ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30' : 'bg-green-500/20 text-green-400 hover:bg-green-500/30'
                            }`}
                    >
                        {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-1" />}
                    </button>
                    <button
                        onClick={reset}
                        className="p-3 rounded-full bg-white/5 text-white/50 hover:bg-white/10 hover:text-white transition-colors"
                    >
                        <RotateCcw className="w-5 h-5" />
                    </button>
                </div>

                <div className="flex items-center gap-6 text-sm tabular-nums">
                    <StatItem label="Time" value={data.currentTime} />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-full overflow-hidden">
                {/* Sidebar Stats & Logs */}
                <div className="md:col-span-1 flex flex-col gap-6 h-full overflow-hidden">
                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 gap-3">
                        <StatCard icon={<Users className="w-4 h-4 text-blue-400" />} label="Pool Size" value={data.poolSize} />
                        <StatCard icon={<Zap className="w-4 h-4 text-purple-400" />} label="Total Matches" value={data.totalMatches} />
                        <StatCard icon={<Clock className="w-4 h-4 text-yellow-400" />} label="Avg Wait" value={`${data.avgWaitTime}ms`} />
                        <StatCard icon={<Zap className="w-4 h-4 text-pink-400" />} label="Avg Gap" value={data.avgMmrGap || 0} />
                    </div>

                    {/* Logs */}
                    <div className="flex-1 bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col overflow-hidden backdrop-blur-md">
                        <h3 className="text-xs font-bold text-white/40 uppercase tracking-widest mb-4">Activity Log</h3>
                        <div className="flex-1 overflow-y-auto space-y-2 pr-2 font-mono text-xs">
                            <AnimatePresence initial={false}>
                                {data.logs.map((log) => (
                                    <motion.div
                                        key={log.id}
                                        initial={{ opacity: 0, x: -20, height: 0 }}
                                        animate={{ opacity: 1, x: 0, height: 'auto' }}
                                        exit={{ opacity: 0 }}
                                        className="border-l-2 border-white/10 pl-3 py-1 text-white/70"
                                    >
                                        <span className="text-white/30 mr-2">T{log.time}</span>
                                        {log.message}
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>

                {/* Visualization Area */}
                <div className="md:col-span-3 bg-black/20 border border-white/10 rounded-2xl p-8 overflow-hidden relative backdrop-blur-sm flex flex-col">
                    <div className="absolute top-4 left-4 text-xs font-bold text-white/30 uppercase tracking-widest">
                        BST Visualization
                    </div>

                    <div className="flex-1 overflow-auto flex justify-center items-center pt-10">
                        <div className="min-w-fit px-8">
                            <AnimatePresence>
                                {data.treeRoot && <TreeNode key={data.treeRoot.player.id} node={data.treeRoot} />}
                            </AnimatePresence>
                            {!data.treeRoot && (
                                <div className="flex flex-col items-center justify-center h-64 text-white/20">
                                    <div className="w-16 h-16 border-2 border-white/10 border-t-white/50 rounded-full animate-spin mb-4 opacity-50" />
                                    <p className="text-sm">Waiting for players...</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function StatItem({ label, value }) {
    return (
        <div className="flex flex-col text-right">
            <span className="text-[10px] uppercase text-white/40 font-bold">{label}</span>
            <span className="text-xl font-bold font-mono">{value}</span>
        </div>
    )
}

function StatCard({ icon, label, value }) {
    return (
        <div className="bg-white/5 rounded-xl p-4 flex items-center justify-between border border-white/5 hover:bg-white/10 transition-colors">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-white/5 rounded-lg">{icon}</div>
                <span className="text-sm text-white/60 font-medium">{label}</span>
            </div>
            <span className="text-lg font-bold tabular-nums">{value}</span>
        </div>
    )
}

function TreeNode({ node }) {
    if (!node) return null;

    return (
        <div className="flex flex-col items-center">
            <motion.div
                layout
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="relative z-10"
            >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 shadow-[0_0_20px_-5px_rgba(124,58,237,0.5)] flex items-center justify-center border-2 border-white/20 text-xs font-bold ring-4 ring-black/50">
                    <div className="flex flex-col items-center leading-none">
                        <span>{node.player.mmr}</span>
                        <span className="text-[8px] opacity-70">P{node.player.id}</span>
                    </div>
                </div>

                {/* Connection Lines (Simplistic vertical) */}
                {(node.left || node.right) && (
                    <div className="absolute top-10 left-1/2 -translate-x-1/2 w-px h-8 bg-white/20 -z-10 origin-top" />
                )}
            </motion.div>

            <div className="flex gap-4 pt-8 items-start relative">
                {/* Horizontal Connector - Tricky to do perfectly responsive without SVG, but visual approximation works for balanced-ish trees */}
                {/* Better approach: Pass explicit coordinates, but for simple recursion this stack works 'okay' */}

                {node.left ? <TreeNode key={node.left.player.id} node={node.left} /> : <div className="w-12" />} {/* Placeholder for balance visual */}
                <div className="w-4" /> {/* Spacer */}
                {node.right ? <TreeNode key={node.right.player.id} node={node.right} /> : <div className="w-12" />}
            </div>
        </div>
    )
}
