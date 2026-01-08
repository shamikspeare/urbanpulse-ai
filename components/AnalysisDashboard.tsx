import React from 'react';
import { UrbanAnalysisResult } from '../types';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip, 
  BarChart, Bar, XAxis, YAxis, CartesianGrid 
} from 'recharts';
import { 
  Leaf, ThermometerSun, Construction, Lightbulb, 
  AlertTriangle, CheckCircle, Activity 
} from 'lucide-react';

interface Props {
  data: UrbanAnalysisResult;
}

const COLORS = ['#10b981', '#64748b']; // Emerald-500, Slate-500

const AnalysisDashboard: React.FC<Props> = ({ data }) => {
  
  const greenCoverData = [
    { name: 'Green Cover', value: data.greenCoverPercentage },
    { name: 'Impervious Surface', value: 100 - data.greenCoverPercentage },
  ];

  const getRiskColor = (level: string) => {
    switch(level) {
      case 'Low': return 'text-emerald-400 border-emerald-500/50 bg-emerald-500/10';
      case 'Medium': return 'text-yellow-400 border-yellow-500/50 bg-yellow-500/10';
      case 'High': return 'text-orange-500 border-orange-500/50 bg-orange-500/10';
      case 'Critical': return 'text-red-500 border-red-500/50 bg-red-500/10';
      default: return 'text-slate-400';
    }
  };

  return (
    <div className="w-full space-y-6 animate-fade-in">
      
      {/* Location Context Badge */}
      {data.locationContext && (
        <div className="bg-slate-800/50 border border-slate-700 rounded-full px-4 py-1 text-xs text-slate-400 inline-flex items-center gap-2 mb-2">
          <Activity size={14} />
          <span>Detected Context: {data.locationContext}</span>
        </div>
      )}

      {/* Top Row: Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Green Cover Card */}
        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-lg relative overflow-hidden group hover:border-emerald-500/30 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-200 flex items-center gap-2">
              <Leaf className="text-emerald-400" size={20} />
              Green Cover Index
            </h3>
            <span className="text-2xl font-bold text-emerald-400">{data.greenCoverPercentage}%</span>
          </div>
          <div className="h-40 w-full relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={greenCoverData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {greenCoverData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }}
                  itemStyle={{ color: '#e2e8f0' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="text-center">
                <span className="text-xs text-slate-400 block">Cover</span>
              </div>
            </div>
          </div>
          {/* Decorative background blur */}
          <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition-all"></div>
        </div>

        {/* Thermal Risk Card */}
        <div className={`rounded-xl p-6 border shadow-lg relative overflow-hidden ${getRiskColor(data.thermalAbsorptionRisk.level)}`}>
           <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <ThermometerSun size={20} />
              Thermal Risk
            </h3>
            <span className="text-xl font-bold uppercase tracking-wider">{data.thermalAbsorptionRisk.level}</span>
          </div>
          <p className="text-sm opacity-90 mb-4">{data.thermalAbsorptionRisk.description}</p>
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase opacity-70">Contributing Factors:</p>
            <div className="flex flex-wrap gap-2">
              {data.thermalAbsorptionRisk.contributingFactors.map((factor, idx) => (
                <span key={idx} className="text-xs px-2 py-1 rounded bg-black/20 border border-black/10">
                  {factor}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Middle Row: Infrastructure & Interventions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Infrastructure Gaps */}
        <div className="lg:col-span-1 bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-lg">
          <h3 className="text-lg font-semibold text-slate-200 flex items-center gap-2 mb-4">
            <Construction className="text-amber-400" size={20} />
            Infrastructure Gaps
          </h3>
          <ul className="space-y-3">
            {data.infrastructureGaps.map((gap, idx) => (
              <li key={idx} className="flex items-start gap-3 text-slate-300 text-sm p-3 bg-slate-900/50 rounded-lg border border-slate-700/50">
                <AlertTriangle className="text-amber-500 shrink-0 mt-0.5" size={16} />
                <span>{gap}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* EEE Intervention Proposal */}
        <div className="lg:col-span-2 bg-gradient-to-br from-blue-900/40 to-slate-900 rounded-xl p-6 border border-blue-800/50 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Lightbulb size={120} />
          </div>
          
          <div className="relative z-10">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <h3 className="text-xl font-bold text-blue-100 flex items-center gap-2">
                <Lightbulb className="text-blue-400" size={24} />
                Proposed EEE Intervention
              </h3>
              <span className={`px-3 py-1 rounded-full text-xs font-medium border ${
                data.eeeIntervention.implementationDifficulty === 'High' ? 'border-red-500/30 text-red-400 bg-red-500/10' :
                data.eeeIntervention.implementationDifficulty === 'Medium' ? 'border-yellow-500/30 text-yellow-400 bg-yellow-500/10' :
                'border-emerald-500/30 text-emerald-400 bg-emerald-500/10'
              }`}>
                {data.eeeIntervention.implementationDifficulty} Difficulty
              </span>
            </div>

            <h4 className="text-2xl font-semibold text-white mb-3">{data.eeeIntervention.title}</h4>
            <p className="text-blue-100/80 mb-6 leading-relaxed">
              {data.eeeIntervention.description}
            </p>

            <div className="bg-blue-950/50 rounded-lg p-4 border border-blue-800/30">
              <h5 className="text-sm font-semibold text-blue-300 mb-2 flex items-center gap-2">
                <CheckCircle size={14} /> Expected Impact
              </h5>
              <p className="text-sm text-slate-300">
                {data.eeeIntervention.expectedImpact}
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AnalysisDashboard;