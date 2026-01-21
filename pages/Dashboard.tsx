
import React, { useContext } from 'react';
import { LanguageContext } from '../App';
import { TRANSLATIONS } from '../constants';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area 
} from 'recharts';
import { 
  CheckCircle, Clock, AlertCircle, TrendingUp, Users, ArrowUpRight, 
  ArrowDownRight, FileText 
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const { lang, dir } = useContext(LanguageContext);
  const t = TRANSLATIONS[lang];

  const chartData = [
    { name: 'Mon', count: 45 },
    { name: 'Tue', count: 52 },
    { name: 'Wed', count: 38 },
    { name: 'Thu', count: 65 },
    { name: 'Fri', count: 48 },
    { name: 'Sat', count: 24 },
    { name: 'Sun', count: 32 },
  ];

  const stats = [
    { title: t.statsToday, value: '124', icon: <FileText className="text-blue-500" />, trend: '+12%', up: true },
    { title: t.statsPending, value: '18', icon: <Clock className="text-orange-500" />, trend: '-5%', up: false },
    { title: t.statsApproved, value: '86', icon: <CheckCircle className="text-green-500" />, trend: '+8%', up: true },
    { title: t.statsActive, value: '42', icon: <Users className="text-purple-500" />, trend: '+2', up: true },
  ];

  const recentActivities = [
    { id: 1, text: lang === 'ar' ? 'تم اعتماد خبر "اتفاقية شراكة اقتصادية"' : 'Article "Economic Partnership Agreement" approved', time: '10m ago', status: 'approved' },
    { id: 2, text: lang === 'ar' ? 'أرسل الصحفي علي طلباً للمراجعة' : 'Journalist Ali sent a review request', time: '25m ago', status: 'pending' },
    { id: 3, text: lang === 'ar' ? 'طلب تعديل على مقال "النشاط الثقافي"' : 'Edit requested on "Cultural Activity" article', time: '1h ago', status: 'rejected' },
    { id: 4, text: lang === 'ar' ? 'نشر خبر عاجل: افتتاح المعرض الدولي' : 'Flash: International Fair opening', time: '2h ago', status: 'published' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {lang === 'ar' ? 'مرحباً، أحمد محمد' : 'Bonjour, Ahmed Mohamed'}
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            {lang === 'ar' ? 'إليك ما يحدث في الوكالة اليوم' : 'Voici ce qui se passe à l\'agence aujourd\'hui'}
          </p>
        </div>
        <div className="flex gap-2">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2">
            <TrendingUp size={18} />
            <span>{lang === 'ar' ? 'تحميل التقرير' : 'Télécharger le rapport'}</span>
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-slate-50 rounded-lg">{stat.icon}</div>
              <div className={`flex items-center gap-1 text-xs font-bold ${stat.up ? 'text-green-600' : 'text-red-600'}`}>
                {stat.trend}
                {stat.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
              </div>
            </div>
            <h3 className="text-slate-500 text-sm font-medium">{stat.title}</h3>
            <p className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Charts & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">{t.productivity}</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#64748b', fontSize: 12}}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#64748b', fontSize: 12}}
                />
                <Tooltip 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Area 
                  type="monotone" 
                  dataKey="count" 
                  stroke="#3b82f6" 
                  strokeWidth={3} 
                  fillOpacity={1} 
                  fill="url(#colorCount)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Activity Feed */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">{t.lastActivities}</h3>
          <div className="space-y-6">
            {recentActivities.map((act) => (
              <div key={act.id} className="flex gap-4 relative">
                <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${
                  act.status === 'approved' ? 'bg-green-500' : 
                  act.status === 'pending' ? 'bg-orange-500' : 'bg-red-500'
                }`}></div>
                <div>
                  <p className="text-sm text-slate-800 leading-relaxed font-medium">{act.text}</p>
                  <span className="text-xs text-slate-400 mt-1 block">{act.time}</span>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-2.5 text-blue-600 font-semibold text-sm border border-blue-100 rounded-xl hover:bg-blue-50 transition-colors">
            {lang === 'ar' ? 'عرض السجل الكامل' : 'Voir l\'historique complet'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
