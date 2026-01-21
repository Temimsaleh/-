
import React, { useState, useContext } from 'react';
import { LanguageContext } from '../App';
import { TRANSLATIONS, CATEGORIES } from '../constants';
import { 
  Bold, Italic, Link as LinkIcon, List, Image as ImageIcon, 
  Paperclip, Save, Send, Trash2, Languages, Type, ChevronDown
} from 'lucide-react';

const NewsEditor: React.FC = () => {
  const { lang, setLang, dir } = useContext(LanguageContext);
  const t = TRANSLATIONS[lang];
  const [editorLang, setEditorLang] = useState(lang);
  const editorDir = editorLang === 'ar' ? 'rtl' : 'ltr';

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{t.newArticle}</h1>
          <p className="text-slate-500 text-sm">
            {lang === 'ar' ? 'أنشئ خبراً احترافياً بأعلى معايير الجودة' : 'Créez un article professionnel de haute qualité'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all">
            <Trash2 size={20} />
          </button>
          <button className="px-5 py-2.5 bg-slate-100 text-slate-700 rounded-xl font-semibold hover:bg-slate-200 transition-all flex items-center gap-2">
            <Save size={18} />
            <span>{t.saveDraft}</span>
          </button>
          <button className="px-5 py-2.5 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 shadow-lg shadow-blue-500/25 transition-all flex items-center gap-2">
            <Send size={18} />
            <span>{t.sendReview}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Editor Section */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            {/* Toolbar */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-slate-50/50">
              <div className="flex items-center gap-1 md:gap-2">
                <button className="p-2 text-slate-600 hover:bg-white hover:shadow-sm rounded-lg transition-all"><Bold size={18} /></button>
                <button className="p-2 text-slate-600 hover:bg-white hover:shadow-sm rounded-lg transition-all"><Italic size={18} /></button>
                <button className="p-2 text-slate-600 hover:bg-white hover:shadow-sm rounded-lg transition-all"><LinkIcon size={18} /></button>
                <button className="p-2 text-slate-600 hover:bg-white hover:shadow-sm rounded-lg transition-all"><List size={18} /></button>
                <div className="w-px h-6 bg-slate-200 mx-1"></div>
                <button className="p-2 text-slate-600 hover:bg-white hover:shadow-sm rounded-lg transition-all"><Type size={18} /></button>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setEditorLang(editorLang === 'ar' ? 'fr' : 'ar')}
                  className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:border-blue-400 transition-all shadow-sm"
                >
                  <Languages size={14} />
                  {editorLang === 'ar' ? 'عربي (RTL)' : 'FR (LTR)'}
                </button>
              </div>
            </div>

            {/* Editing Area */}
            <div className="p-6 space-y-4">
              <input 
                type="text" 
                dir={editorDir}
                placeholder={t.title}
                className={`w-full text-3xl font-bold bg-transparent border-none focus:ring-0 outline-none text-slate-900 placeholder:text-slate-200 ${editorDir === 'rtl' ? 'text-right' : 'text-left'}`}
              />
              {/* Fix: Removed invalid placeholder attribute from contentEditable div */}
              <div 
                dir={editorDir}
                contentEditable 
                className={`min-h-[400px] w-full bg-transparent border-none focus:ring-0 outline-none text-slate-700 leading-relaxed text-lg prose prose-slate max-w-none ${editorDir === 'rtl' ? 'text-right' : 'text-left'}`}
              ></div>
            </div>
          </div>

          {/* Media Section */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-4">{lang === 'ar' ? 'الوسائط والملحقات' : 'Médias et pièces jointes'}</h3>
            <div className="border-2 border-dashed border-slate-200 rounded-xl p-10 flex flex-col items-center justify-center text-slate-400 hover:border-blue-400 hover:bg-blue-50/50 transition-all cursor-pointer group">
              <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-blue-100 group-hover:text-blue-600 transition-all">
                <ImageIcon size={24} />
              </div>
              <p className="font-medium">{t.dropFiles}</p>
              <span className="text-xs mt-1">PNG, JPG, PDF (Max 10MB)</span>
            </div>
          </div>
        </div>

        {/* Sidebar Metadata Section */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">{t.category}</label>
              <div className="relative">
                <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 appearance-none focus:ring-2 focus:ring-blue-500 outline-none">
                  {CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>{(t as any)[cat]}</option>
                  ))}
                </select>
                <div className={`absolute inset-y-0 ${dir === 'rtl' ? 'left-3' : 'right-3'} flex items-center pointer-events-none text-slate-400`}>
                  <ChevronDown size={18} />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">{t.tags}</label>
              <input 
                type="text" 
                placeholder="#سياسة, #المغرب, #اقتصاد"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">{lang === 'ar' ? 'أولوية الخبر' : 'Priorité'}</label>
              <div className="flex gap-2">
                {['low', 'normal', 'high', 'urgent'].map(level => (
                  <button 
                    key={level} 
                    className={`flex-1 py-2 text-xs font-bold rounded-lg border transition-all ${
                      level === 'normal' ? 'bg-blue-600 border-blue-600 text-white' : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'
                    }`}
                  >
                    {level.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>{lang === 'ar' ? 'عدد الكلمات: ٢٤٥' : 'Mots: 245'}</span>
                <span>{lang === 'ar' ? 'آخر حفظ: منذ دقيقتين' : 'Dernier enregistrement: 2m'}</span>
              </div>
            </div>
          </div>

          <div className="bg-blue-600/5 p-6 rounded-2xl border border-blue-100 text-blue-900">
            <h4 className="font-bold flex items-center gap-2 mb-2">
              <Paperclip size={16} />
              {lang === 'ar' ? 'نصيحة التحرير' : 'Conseil éditorial'}
            </h4>
            <p className="text-xs leading-relaxed opacity-80">
              {lang === 'ar' ? 'تأكد من مراجعة القواعد الإملائية واستخدام الكلمات المفتاحية لزيادة وصول الخبر في محركات البحث.' : 'Assurez-vous de réviser l\'orthographe et d\'utiliser des mots-clés pour optimiser le SEO.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsEditor;
