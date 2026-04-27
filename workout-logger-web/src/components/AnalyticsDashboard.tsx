'use client';

import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from 'recharts';
import { LastWorkouts } from "@/lib/interface";
import { useMemo } from 'react';
import dictionary from "@/dictionaries/en-US.json";

interface Props {
  workouts: LastWorkouts[];
}

export default function AnalyticsDashboard({ workouts }: Props) {
  // Aggregate stats
  const { chartData, quickStats, radarData } = useMemo(() => {
    if (workouts.length === 0) return { chartData: [], quickStats: null, radarData: [] };

    // 1. Chart Data (Chronological)
    const sorted = [...workouts].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    const chartData = sorted.map(w => {
      const date = new Date(w.date);
      return {
        name: `${date.getDate()}/${date.getMonth() + 1}`,
        volume: w.totalLifted || 0,
        duration: w.duration || 0
      };
    });

    // 2. Quick Stats
    const totalVolume = workouts.reduce((acc, curr) => acc + (curr.totalLifted || 0), 0);
    const totalDuration = workouts.reduce((acc, curr) => acc + (curr.duration || 0), 0);
    const avgVolume = Math.round(totalVolume / workouts.length);
    const avgDuration = Math.round(totalDuration / workouts.length);

    // 3. Muscle Distribution
    const muscleCount: Record<string, number> = {};
    workouts.forEach(w => {
        if (w.target) {
            w.target.forEach(targetKey => {
                const muscleName = dictionary.muscles[targetKey as keyof typeof dictionary.muscles] || targetKey;
                muscleCount[muscleName] = (muscleCount[muscleName] || 0) + 1;
            });
        }
    });

    const radarData = Object.entries(muscleCount)
        .map(([subject, A]) => ({ subject, A }))
        .sort((a, b) => b.A - a.A);
        
    let favoriteMuscle = radarData.length > 0 ? radarData[0].subject : 'None';

    return { 
        chartData, 
        quickStats: { avgVolume, avgDuration, count: workouts.length, favoriteMuscle },
        radarData: radarData.slice(0, 6) // Top 6 muscles for a cleaner radar chart
    };
  }, [workouts]);

  if (!workouts || workouts.length === 0) return null;

  return (
    <div className="max-w-screen-md mx-auto flex flex-col gap-6 px-4 md:px-0 pb-12">
        
      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center text-center">
            <span className="text-white/50 text-xs font-bold uppercase tracking-wider mb-1">Workouts</span>
            <span className="text-2xl font-bold text-white">{quickStats?.count}</span>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center text-center">
            <span className="text-white/50 text-xs font-bold uppercase tracking-wider mb-1">Avg Volume</span>
            <span className="text-2xl font-bold text-blue-400">{quickStats?.avgVolume}<span className="text-sm ml-1 text-white/50">kg</span></span>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center text-center">
            <span className="text-white/50 text-xs font-bold uppercase tracking-wider mb-1">Avg Duration</span>
            <span className="text-2xl font-bold text-teal-400">{quickStats?.avgDuration}<span className="text-sm ml-1 text-white/50">min</span></span>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center text-center">
            <span className="text-white/50 text-xs font-bold uppercase tracking-wider mb-1">Fav Muscle</span>
            <span className="text-lg font-bold text-purple-400 leading-tight">{quickStats?.favoriteMuscle}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Radar Chart */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 md:p-6 flex flex-col">
            <h3 className="text-lg font-bold text-white">Muscle Focus</h3>
            <p className="text-xs text-white/50 mb-4">Most targeted groups</p>
            <div className="w-full h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                <PolarGrid stroke="#ffffff20" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#ffffff80', fontSize: 10 }} />
                <PolarRadiusAxis angle={30} domain={[0, 'dataMax']} tick={false} axisLine={false} />
                <Radar name="Targeted" dataKey="A" stroke="#c084fc" fill="#c084fc" fillOpacity={0.4} />
                <Tooltip 
                    contentStyle={{ backgroundColor: '#18181b', border: '1px solid #ffffff10', borderRadius: '8px' }}
                    itemStyle={{ color: '#c084fc', fontWeight: 'bold' }}
                />
                </RadarChart>
            </ResponsiveContainer>
            </div>
        </div>

        {/* Volume Area Chart */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 md:p-6 flex flex-col">
            <h3 className="text-lg font-bold text-white">Volume Progression</h3>
            <p className="text-xs text-white/50 mb-6">Total weight lifted per session</p>
            <div className="w-full h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <defs>
                    <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.5}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#ffffff50" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#ffffff50" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                    contentStyle={{ backgroundColor: '#18181b', border: '1px solid #ffffff10', borderRadius: '8px' }}
                    itemStyle={{ color: '#3b82f6', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="volume" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorVolume)" />
                </AreaChart>
            </ResponsiveContainer>
            </div>
        </div>
      </div>

      {/* Duration Bar Chart */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-4 md:p-6">
        <h3 className="text-lg font-bold text-white">Workout Duration</h3>
        <p className="text-xs text-white/50 mb-6">Minutes spent per session</p>
        <div className="w-full h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <XAxis dataKey="name" stroke="#ffffff50" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#ffffff50" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                cursor={{ fill: '#ffffff10' }}
                contentStyle={{ backgroundColor: '#18181b', border: '1px solid #ffffff10', borderRadius: '8px' }}
                itemStyle={{ color: '#2dd4bf', fontWeight: 'bold' }}
              />
              <Bar dataKey="duration" fill="#2dd4bf" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
