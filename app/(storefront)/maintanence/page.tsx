"use client";

export default function MaintenancePage() {
    return (
        <div className="min-h-screen bg-white text-black flex flex-col justify-center px-6 py-12 md:px-12">
            <div className="w-full max-w-md mx-auto text-center space-y-8">
                
                {/* Structural System Status Header */}
                <div className="border-b border-black pb-6">
                    <div className="inline-flex items-center gap-2 mb-2">
                        {/* Minimal pulsating system status light */}
                        <span className="h-2 w-2 rounded-full bg-neutral-400 animate-pulse" />
                        <p className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
                            System Update Active
                        </p>
                    </div>
                    <h1 className="text-3xl font-extrabold tracking-tighter uppercase sm:text-4xl">
                        Temporary Offline
                    </h1>
                </div>

                {/* Explanatory Operation Messages */}
                <div className="space-y-3">
                    <p className="text-sm font-medium tracking-tight text-neutral-600 uppercase">
                        We are currently optimizing our database and catalog routing.
                    </p>
                    <p className="text-xs tracking-wide text-neutral-400 max-w-xs mx-auto leading-relaxed">
                        To preserve system security and data integrity during this framework update, access to accounts and transactions is paused.
                    </p>
                </div>

                {/* Live Client Interaction Layout Control */}
                <div className="pt-4">
                    <button 
                        onClick={() => window.location.reload()} 
                        className="w-full bg-black text-white hover:bg-neutral-800 text-xs font-semibold uppercase tracking-widest py-4 transition-colors duration-200 rounded-none tracking-widest"
                    >
                        Refresh Directory
                    </button>
                    <p className="text-[10px] text-neutral-400 uppercase tracking-widest mt-3">
                        The collection will resume shortly.
                    </p>
                </div>

            </div>
        </div>
    );
}
