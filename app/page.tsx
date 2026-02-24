// "use client";

// import { useState, useEffect } from "react";
// import { motion } from "framer-motion";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Badge } from "@/components/ui/badge";
// import { Shield, Brain, Activity, Lock, CheckCircle2, XCircle } from "lucide-react";
// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
// } from "recharts";

// export default function ArmorIQBeastConsole() {
//   const [accountId, setAccountId] = useState("");
//   const [riskScore, setRiskScore] = useState<number | null>(null);
//   const [decision, setDecision] = useState<string | null>(null);
//   const [logs, setLogs] = useState<any[]>([]);
//   const [reasoning, setReasoning] = useState<string[]>([]);
//   const [role, setRole] = useState("Analyst");

//   const simulateAgent = () => {
//     const score = parseFloat((Math.random()).toFixed(2));
//     setRiskScore(score);

//     const reasoningSteps = [
//       "Scanning transaction graph...",
//       "Detecting anomaly clusters...",
//       "Cross-checking behavioral vectors...",
//       `Risk score computed: ${score}`,
//       "Proposing enforcement action...",
//     ];

//     setReasoning([]);
//     reasoningSteps.forEach((step, i) => {
//       setTimeout(() => {
//         setReasoning((prev) => [...prev, step]);
//       }, i * 600);
//     });

//     setTimeout(() => {
//       const approved = score > 0.75 || role === "Supervisor";
//       const result = approved ? "APPROVED" : "BLOCKED";
//       setDecision(result);

//       setLogs((prev) => [
//         {
//           time: new Date().toLocaleTimeString(),
//           account: accountId,
//           risk: score,
//           decision: result,
//         },
//         ...prev,
//       ]);
//     }, reasoningSteps.length * 600 + 500);
//   };

//   const chartData = logs.slice(0, 10).map((log, i) => ({
//     name: `#${i + 1}`,
//     risk: log.risk,
//   })).reverse();

//   return (
//     <div className="min-h-screen bg-black text-white p-8">
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         className="max-w-7xl mx-auto space-y-8"
//       >
//         {/* Header */}
//         <div className="flex justify-between items-center">
//           <h1 className="text-4xl font-bold flex items-center gap-3">
//             <Shield className="text-green-400" /> ArmorIQ Control Center
//           </h1>

//           <div className="flex gap-3">
//             {["Analyst", "Supervisor", "Auditor"].map((r) => (
//               <Button
//                 key={r}
//                 variant={role === r ? "default" : "outline"}
//                 onClick={() => setRole(r)}
//                 className="rounded-2xl"
//               >
//                 {r}
//               </Button>
//             ))}
//           </div>
//         </div>

//         {/* Main Grid */}
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

//           {/* Agent Panel */}
//           <Card className="bg-zinc-900 border border-zinc-800 rounded-2xl col-span-1">
//             <CardHeader>
//               <CardTitle className="flex items-center gap-2">
//                 <Brain /> OpenClaw Agent
//               </CardTitle>
//             </CardHeader>
//             <CardContent className="space-y-4">
//               <Input
//                 placeholder="Account ID"
//                 value={accountId}
//                 onChange={(e) => setAccountId(e.target.value)}
//                 className="bg-zinc-800 border-zinc-700"
//               />
//               <Button
//                 onClick={simulateAgent}
//                 disabled={!accountId}
//                 className="w-full rounded-2xl"
//               >
//                 Run Fraud Analysis
//               </Button>

//               {riskScore !== null && (
//                 <div>
//                   <p className="text-sm text-zinc-400">Risk Score</p>
//                   <p className="text-2xl font-bold">{riskScore}</p>
//                 </div>
//               )}

//               {decision && (
//                 <div>
//                   {decision === "APPROVED" ? (
//                     <Badge className="bg-green-600 flex items-center gap-2">
//                       <CheckCircle2 size={16} /> APPROVED
//                     </Badge>
//                   ) : (
//                     <Badge className="bg-red-600 flex items-center gap-2">
//                       <XCircle size={16} /> BLOCKED
//                     </Badge>
//                   )}
//                 </div>
//               )}
//             </CardContent>
//           </Card>

//           {/* Reasoning Panel */}
//           <Card className="bg-zinc-900 border border-zinc-800 rounded-2xl col-span-1">
//             <CardHeader>
//               <CardTitle className="flex items-center gap-2">
//                 <Activity /> Agent Reasoning
//               </CardTitle>
//             </CardHeader>
//             <CardContent className="space-y-2 max-h-80 overflow-y-auto">
//               {reasoning.map((step, i) => (
//                 <motion.div
//                   key={i}
//                   initial={{ opacity: 0, x: -10 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   className="text-sm bg-zinc-800 p-2 rounded-xl"
//                 >
//                   {step}
//                 </motion.div>
//               ))}
//               {reasoning.length === 0 && (
//                 <p className="text-zinc-500 text-sm">No reasoning yet.</p>
//               )}
//             </CardContent>
//           </Card>

//           {/* Policy Panel */}
//           <Card className="bg-zinc-900 border border-zinc-800 rounded-2xl col-span-1">
//             <CardHeader>
//               <CardTitle className="flex items-center gap-2">
//                 <Lock /> ArmorIQ Policy Engine
//               </CardTitle>
//             </CardHeader>
//             <CardContent className="space-y-2 text-sm">
//               <p>• Blocks risk &lt; 0.75 for Analysts</p>
//               <p>• Supervisors override policy</p>
//               <p>• All actions logged</p>
//               <p>• Runtime validation before execution</p>
//             </CardContent>
//           </Card>
//         </div>

//         {/* Analytics Section */}
//         <Card className="bg-zinc-900 border border-zinc-800 rounded-2xl">
//           <CardHeader>
//             <CardTitle>Risk Trend (Last 10 Actions)</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="h-64">
//               <ResponsiveContainer width="100%" height="100%">
//                 <LineChart data={chartData}>
//                   <XAxis dataKey="name" stroke="#888" />
//                   <YAxis domain={[0, 1]} stroke="#888" />
//                   <Tooltip />
//                   <Line type="monotone" dataKey="risk" stroke="#22c55e" strokeWidth={2} />
//                 </LineChart>
//               </ResponsiveContainer>
//             </div>
//           </CardContent>
//         </Card>

//         {/* Audit Logs */}
//         <Card className="bg-zinc-900 border border-zinc-800 rounded-2xl">
//           <CardHeader>
//             <CardTitle>Audit Trail</CardTitle>
//           </CardHeader>
//           <CardContent className="space-y-3 max-h-64 overflow-y-auto">
//             {logs.length === 0 && (
//               <p className="text-zinc-500 text-sm">No logs yet.</p>
//             )}
//             {logs.map((log, i) => (
//               <div
//                 key={i}
//                 className="bg-zinc-800 p-3 rounded-xl text-sm flex justify-between"
//               >
//                 <span>{log.time}</span>
//                 <span>{log.account}</span>
//                 <span>{log.risk}</span>
//                 <span
//                   className={log.decision === "APPROVED" ? "text-green-400" : "text-red-400"}
//                 >
//                   {log.decision}
//                 </span>
//               </div>
//             ))}
//           </CardContent>
//         </Card>
//       </motion.div>
//     </div>
//   );
// }



"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Shield, Brain, Activity, Lock, CheckCircle2, XCircle } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function ArmorIQBeastConsole() {
  const [accountId, setAccountId] = useState("");
  const [riskScore, setRiskScore] = useState<number | null>(null);
  const [decision, setDecision] = useState<string | null>(null);
  const [logs, setLogs] = useState<any[]>([]);
  const [reasoning, setReasoning] = useState<string[]>([]);
  const [role, setRole] = useState("Analyst");

  const simulateAgent = () => {
    const score = parseFloat((Math.random()).toFixed(2));
    setRiskScore(score);

    const reasoningSteps = [
      "Scanning transaction graph...",
      "Detecting anomaly clusters...",
      "Cross-checking behavioral vectors...",
      `Risk score computed: ${score}`,
      "Proposing enforcement action...",
    ];

    setReasoning([]);
    reasoningSteps.forEach((step, i) => {
      setTimeout(() => {
        setReasoning((prev) => [...prev, step]);
      }, i * 600);
    });

    setTimeout(() => {
      const approved = score > 0.75 || role === "Supervisor";
      const result = approved ? "APPROVED" : "BLOCKED";
      setDecision(result);

      setLogs((prev) => [
        {
          time: new Date().toLocaleTimeString(),
          account: accountId,
          risk: score,
          decision: result,
        },
        ...prev,
      ]);
    }, reasoningSteps.length * 600 + 500);
  };

  const chartData = logs.slice(0, 10).map((log, i) => ({
    name: `#${i + 1}`,
    risk: log.risk,
  })).reverse();

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-7xl mx-auto space-y-8"
      >
        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-4xl font-bold flex items-center gap-3">
            <Shield className="text-green-400" /> FinGuard Control Center
          </h1>

          <div className="flex gap-3">
            {["Analyst", "Supervisor", "Auditor"].map((r) => (
              <Button
                key={r}
                variant={role === r ? "default" : "outline"}
                onClick={() => setRole(r)}
                className="rounded-2xl"
              >
                {r}
              </Button>
            ))}
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Agent Panel */}
          <Card className="bg-zinc-900 border border-zinc-800 rounded-2xl col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">                <Brain className="text-green-400" /> OpenClaw Agent
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                placeholder="Account ID"
                value={accountId}
                onChange={(e) => setAccountId(e.target.value)}
                className="bg-zinc-800 border-zinc-700"
              />
              <Button
                onClick={simulateAgent}
                disabled={!accountId}
                className="w-full rounded-2xl"
              >
                Run Fraud Analysis
              </Button>

              {riskScore !== null && (
                <div>
                  <p className="text-sm text-zinc-400">Risk Score</p>
                  <p className="text-2xl font-bold">{riskScore}</p>
                </div>
              )}

              {decision && (
                <div>
                  {decision === "APPROVED" ? (
                    <Badge className="bg-green-600 flex items-center gap-2">
                      <CheckCircle2 size={16} /> APPROVED
                    </Badge>
                  ) : (
                    <Badge className="bg-red-600 flex items-center gap-2">
                      <XCircle size={16} /> BLOCKED
                    </Badge>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Reasoning Panel */}
          <Card className="bg-zinc-900 border border-zinc-800 rounded-2xl col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Activity /> Agent Reasoning
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 max-h-80 overflow-y-auto">
              {reasoning.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-sm bg-zinc-800 p-2 rounded-xl"
                >
                  {step}
                </motion.div>
              ))}
              {reasoning.length === 0 && (
                <p className="text-zinc-500 text-sm">No reasoning yet.</p>
              )}
            </CardContent>
          </Card>

          {/* Policy Panel */}
          <Card className="bg-zinc-900 border border-zinc-800 rounded-2xl col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Lock className="text-green-400" /> ArmorIQ Policy Engine
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-white">
              <p>• Blocks risk &lt; 0.75 for Analysts</p>
              <p>• Supervisors override policy</p>
              <p>• All actions logged</p>
              <p>• Runtime validation before execution</p>
            </CardContent>
          </Card>
        </div>

        {/* Analytics Section */}
        <Card className="bg-zinc-900 border border-zinc-800 rounded-2xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">Risk Trend (Last 10 Actions)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <XAxis dataKey="name" stroke="#888" />
                  <YAxis domain={[0, 1]} stroke="#888" />
                  <Tooltip />
                  <Line type="monotone" dataKey="risk" stroke="#22c55e" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Audit Logs */}
        <Card className="bg-zinc-900 border border-zinc-800 rounded-2xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">Audit Trail</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 max-h-64 overflow-y-auto">
            {logs.length === 0 && (
              <p className="text-zinc-500 text-sm">No logs yet.</p>
            )}
            {logs.map((log, i) => (
              <div
                key={i}
                className="bg-zinc-800 p-3 rounded-xl text-sm flex justify-between"
              >
                <span>{log.time}</span>
                <span>{log.account}</span>
                <span>{log.risk}</span>
                <span
                  className={log.decision === "APPROVED" ? "text-green-400" : "text-red-400"}
                >
                  {log.decision}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
