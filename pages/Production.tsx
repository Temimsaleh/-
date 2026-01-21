
import React, { useContext } from 'react';
import { LanguageContext } from '../App';
import { TRANSLATIONS } from '../constants';
import { Layout, FileText, Share2, Download, Printer, Settings, Eye } from 'lucide-react';

const Production: React.FC = () => {
  const { lang } = useContext(LanguageContext);
  const t = TRANSLATIONS[lang];

  const templates = [
    { id: 1, name: lang === 'ar' ? 'قالب خبر عاجل' : 'Modèle Flash Info', type: 'urgent' },
    { id: 2, name: lang === 'ar' ? 'مقال مطول' : 'Article Long Form', type: 'standard' },
    { id: 3, name: lang === 'ar' ? 'إنفوجرافيك' : 'Infographie', type: 'media' },
    { id: 4, name: lang === 'ar' ? 'بيان رسمي' : 'Communiqué Officiel', type: 'standard' },
  ];

  return (
    <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{t.templates}</h1>
          <p className="text-slate-500 text-sm">{lang === 'ar' ? 'تنسيق وإخراج المحتوى للنشر النهائي' : 'Formatage et production du contenu pour publication finale'}</p>
        </div>
        <div className="flex gap-2">
          <button className="px-5 py-2.5 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-500/25 transition-all flex items-center gap-2">
            <Download size={18} />
            <span>{t.export}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Templates Sidebar */}
        <div className="lg:col-span-1 space-y-4">
          <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider">{lang === 'ar' ? 'اختر القالب' : 'Choisir le modèle'}</h3>
          <div className="space-y-3">
            {templates.map((tpl) => (
              <div 
                key={tpl.id} 
                className={`p-4 rounded-xl border-2 transition-all cursor-pointer group ${
                  tpl.id === 1 ? 'border-blue-500 bg-blue-50' : 'border-slate-100 bg-white hover:border-blue-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${
                    tpl.id === 1 ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400 group-hover:text-blue-500'
                  }`}>
                    <Layout size={20} />
                  </div>
                  <span className={`font-bold text-sm ${tpl.id === 1 ? 'text-blue-900' : 'text-slate-600'}`}>{tpl.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Layout Preview */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden min-h-[600px] flex flex-col">
            <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-xs font-bold text-slate-400 px-2 py-1 bg-slate-200 rounded uppercase">Preview Mode</span>
                <div className="flex gap-2">
                  <button className="p-1.5 text-slate-400 hover:text-blue-600 transition-colors"><Settings size={18} /></button>
                  <button className="p-1.5 text-slate-400 hover:text-blue-600 transition-colors"><Eye size={18} /></button>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="p-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50"><Printer size={18} /></button>
                <button className="p-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50"><Share2 size={18} /></button>
              </div>
            </div>

            {/* Virtual Canvas */}
            <div className="flex-1 p-12 bg-slate-200/50 flex justify-center overflow-auto">
              <div className="w-[595px] h-[842px] bg-white shadow-2xl p-12 relative overflow-hidden">
                {/* News Flash Header Design */}
                <div className="absolute top-0 left-0 right-0 h-4 bg-red-600"></div>
                <div className="text-red-600 font-black text-4xl mb-8 flex items-center gap-2">
                  <span className="bg-red-600 text-white px-3 py-1 text-sm tracking-widest uppercase rounded">Flash</span>
                  <span>{lang === 'ar' ? 'خبر عاجل' : 'URGENT'}</span>
                </div>

                <div className="space-y-6">
                  <div className="h-6 w-3/4 bg-slate-100 rounded"></div>
                  <div className="h-10 w-full bg-slate-100 rounded"></div>
                  <div className="w-full aspect-video bg-slate-100 rounded overflow-hidden flex items-center justify-center">
                    <img src="https://picsum.photos/600/400" className="w-full h-full object-cover opacity-50" alt="Placeholder" />
                  </div>
                  <div className="space-y-4">
                    <div className="h-4 w-full bg-slate-50 rounded"></div>
                    <div className="h-4 w-full bg-slate-50 rounded"></div>
                    <div className="h-4 w-5/6 bg-slate-50 rounded"></div>
                    <div className="h-4 w-2/3 bg-slate-50 rounded"></div>
                  </div>
                </div>

                <div className="absolute bottom-12 left-12 right-12 flex justify-between items-end border-t border-slate-100 pt-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-xl">N</div>
                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">MAP News Factory</div>
                  </div>
                  <div className="text-[10px] text-slate-300 font-mono">CODE-X-8429-2023</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Production;
