import { motion } from 'framer-motion';

export default function Layout({ children }) {
    return (
        <div className="min-h-screen w-full bg-[#111] text-white overflow-hidden relative selection:bg-purple-500/30">
            {/* Abstract Background */}
            <div className="fixed inset-0 z-0 opacity-30 pointer-events-none">
                <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-purple-900/40 blur-[120px] rounded-full mix-blend-screen animate-pulse" />
                <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-900/40 blur-[120px] rounded-full mix-blend-screen animate-pulse delay-1000" />
            </div>

            <div className="relative z-10 w-full mx-auto px-6 py-8">
                <header className="flex items-center justify-between mb-12 border-b border-white/5 pb-6">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-purple-500/20">
                            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70">
                                Dynamic Match Making System
                            </h1>
                            <p className="text-xs text-white/40 font-mono tracking-wider uppercase">Dynamic Match Making System</p>
                        </div>
                    </div>

                </header>

                <motion.main
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    {children}
                </motion.main>
            </div>
        </div>
    );
}
