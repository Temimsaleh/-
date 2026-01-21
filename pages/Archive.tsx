
import React, { useContext, useState } from 'react';
import { LanguageContext } from '../App';
import { TRANSLATIONS, CATEGORIES } from '../constants';
import { Search, Filter, Download, MoreHorizontal, FileText, Image as ImageIcon, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';

const Archive: React.FC = () => {
  const { lang, dir } = useContext(LanguageContext);
  const t = TRANSLATIONS[lang];

  const dummyNews = [
    { id: '1', title: lang === 'ar' ? 'نمو قياسي في قطاع الصادرات' : 'Croissance record dans le secteur des exportations', author: 'أحمد علي', date: '2023-10-24', category: 'economy', status: 'published', media: true },
    { id: '2', title: lang === 'ar' ? 'تحركات دبلوماسية رفيعة المستوى' : 'Mouvements diplomatiques de haut niveau', author: 'سارة خالد', date: '2023-10-23', category: 'politics', status: 'published', media: false },
    { id: '3', title: lang === 'ar' ? 'تأهل المنتخب الوطني للنهائيات' : 'Qualification de l\'équipe nationale pour les finales', author: 'مراد حسن', date: '2023-10-23', category: 'sports', status: 'published', media: true },
    { id: '4', title: lang === 'ar' ? 'افتتاح مهرجان السينما الدولي' : 'Ouverture du festival international du film', author: 'ليلى منير', date: '2023-10-22', category: 'culture', status: 'published', media: true },
    { id: '5', title: lang === 'ar' ? 'مبادرة لتعزيز التعليم الرقمي' : 'Initiative pour renforcer l\'éducation numérique', author: 'ياسين كمال', date: '2023-10-21', category: 'culture', status: 'published', media: false },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{t.archive}</h1>
          <p className="text-slate-500 text-sm">
            {lang === 'ar' ? 'المكتبة الرقمية لوكالة الأنباء الوطنية' : 'Bibliothèque numérique de l\'Agence Nationale de Presse'}
          </p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl font-medium hover:bg-slate-50 transition-all flex items-center gap-2">
            <Download size={18} />
            <span>{t.export}</span>
          </button>
        </div>
      </div>

      {/* Search and Filters Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col lg:flex-row gap-4">
        <div className="relative flex-1">
          <div className={`absolute inset-y-0 ${dir === 'rtl' ? 'right-4' : 'left-4'} flex items-center pointer-events-none text-slate-400`}>
            <Search size={18} />
          </div>
          <input 
            type="text" 
            placeholder={t.search}
            className={`w-full ${dir === 'rtl' ? 'pr-12' : 'pl-12'} py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all`}
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <div className="relative">
            <select className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 pr-8 text-sm focus:ring-2 focus:ring-blue-500 outline-none appearance-none min-w-[120px]">
              <option value="">{t.category}</option>
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{(t as any)[cat]}</option>
              ))}
            </select>
            <div className={`absolute inset-y-0 ${dir === 'rtl' ? 'left-3' : 'right-3'} flex items-center pointer-events-none text-slate-400`}>
              <Filter size={14} />
            </div>
          </div>
          <div className="relative">
            <input 
              type="date" 
              className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
        </div>
      </div>

      {/* Results Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className={`px-6 py-4 font-bold text-slate-700 ${dir === 'rtl' ? 'text-right' : 'text-left'}`}>{t.title}</th>
                <th className={`px-6 py-4 font-bold text-slate-700 ${dir === 'rtl' ? 'text-right' : 'text-left'}`}>{t.category}</th>
                <th className={`px-6 py-4 font-bold text-slate-700 ${dir === 'rtl' ? 'text-right' : 'text-left'}`}>{t.author}</th>
                <th className={`px-6 py-4 font-bold text-slate-700 ${dir === 'rtl' ? 'text-right' : 'text-left'}`}>{t.date}</th>
                <th className="px-6 py-4 font-bold text-slate-700 text-center">{t.status}</th>
                <th className="px-6 py-4 font-bold text-slate-700"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {dummyNews.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50 transition-colors cursor-pointer group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-50 text-blue-600 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-all">
                        <FileText size={18} />
                      </div>
                      <div>
                        <span className="font-semibold text-slate-900 block">{item.title}</span>
                        {item.media && (
                          <span className="flex items-center gap-1 text-[10px] uppercase font-bold text-blue-500 mt-1">
                            <ImageIcon size={10} />
                            {lang === 'ar' ? 'يحتوي وسائط' : 'Avec médias'}
                          </span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium">
                      {(t as any)[item.category]}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{item.author}</td>
                  <td className="px-6 py-4 text-slate-600 font-mono text-xs">{item.date}</td>
                  <td className="px-6 py-4 text-center">
                    <span className="px-2.5 py-1 bg-green-100 text-green-700 rounded-lg text-xs font-bold uppercase">
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
                      <MoreHorizontal size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <span className="text-xs text-slate-500">
            {lang === 'ar' ? 'عرض ١-٥ من أصل ١٤٢٠' : 'Affichage 1-5 de 1420'}
          </span>
          <div className="flex gap-2">
            <button className="p-2 border border-slate-200 rounded-lg bg-white text-slate-400 hover:text-slate-900 transition-colors disabled:opacity-50">
              {dir === 'rtl' ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
            </button>
            <button className="p-2 border border-slate-200 rounded-lg bg-white text-slate-400 hover:text-slate-900 transition-colors">
              {dir === 'rtl' ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Archive;
