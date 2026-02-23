import { CheckCircle } from "lucide-react";

export function LiveAudit() {
  return (
    <section className="py-24 px-4 w-full border-t bg-slate-50 dark:bg-background">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
        <div className="flex-1 space-y-6">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-tight text-slate-900 dark:text-white">
            Precision Instrument for <span className="text-primary">Security</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed">
            Don&apos;t just deploy. Audit. Neuron provides real-time kernel
            logging and deep-packet inspection for every microservice in your
            stack.
          </p>
          <ul className="space-y-4 mt-8">
            <li className="flex items-center gap-3">
              <CheckCircle className="text-primary" />
              <span className="text-slate-700 dark:text-slate-300">Zero-latency threat detection</span>
            </li>
            <li className="flex items-center gap-3">
              <CheckCircle className="text-primary" />
              <span className="text-slate-700 dark:text-slate-300">Automated rollback triggers</span>
            </li>
            <li className="flex items-center gap-3">
              <CheckCircle className="text-primary" />
              <span className="text-slate-700 dark:text-slate-300">Compliance mapping (SOC2, HIPAA)</span>
            </li>
          </ul>
        </div>
        
        <div className="flex-1 w-full max-w-lg">
          <div className="rounded-lg border bg-white dark:bg-slate-900/50 shadow-xl overflow-hidden">
            <div className="bg-slate-50 dark:bg-slate-800/50 px-4 py-2 flex justify-between items-center border-b">
              <span className="text-xs font-mono text-blue-600 dark:text-primary font-bold tracking-wider">
                KERNEL_LOG_STREAM
              </span>
              <div className="flex gap-1 items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 dark:bg-primary animate-pulse"></span>
                <span className="text-[10px] text-blue-600 dark:text-primary font-mono">LIVE</span>
              </div>
            </div>
            <div className="h-[300px] overflow-y-auto p-4 font-mono text-xs text-slate-600 dark:text-slate-400 space-y-2 terminal-scroll bg-white dark:bg-background">
              <div className="flex gap-4">
                <span className="text-slate-400 dark:text-slate-600">10:42:01</span>
                <span>[INFO] Initializing neural index...</span>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-400 dark:text-slate-600">10:42:02</span>
                <span>[INFO] Graph loaded. Nodes: 14,203</span>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-400 dark:text-slate-600">10:42:05</span>
                <span className="text-blue-600 dark:text-primary font-bold">
                  [SCAN] Starting deep context analysis
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-400 dark:text-slate-600">10:42:08</span>
                <span>[OK] Dependencies verified integrity</span>
              </div>
              <div className="flex gap-4 bg-red-50 dark:bg-red-500/10 -mx-4 px-4 py-1 border-l-2 border-red-500">
                <span className="text-slate-400 dark:text-red-400">10:42:12</span>
                <span className="text-red-700 dark:text-red-300 font-bold">
                  &gt;&gt; THREAT DETECTED: SQL Injection Pattern
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-400 dark:text-slate-600">10:42:13</span>
                <span>[AUTO] Patch applied to query_builder.ts</span>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-400 dark:text-slate-600">10:42:14</span>
                <span>[INFO] Re-running tests...</span>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-400 dark:text-slate-600">10:42:15</span>
                <span className="text-green-600 font-bold">[SUCCESS] Tests passed (42ms)</span>
              </div>
              <div className="flex gap-4 opacity-50">
                <span className="text-slate-400 dark:text-slate-600">10:42:16</span>
                <span>[WAIT] Listening for changes...</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
