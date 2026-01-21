
import React, { useContext, useState } from 'react';
import { LanguageContext } from '../App';
import { TRANSLATIONS } from '../constants';
import { Check, X, AlertTriangle, MessageSquare, History, User } from 'lucide-react';

const Review: React.FC = () => {
  const { lang } = useContext(LanguageContext);
  const t = TRANSLATIONS[lang];
  const [comment, setComment] = useState('');

  return (
    <div className="h-[calc(100vh-120px)] flex flex-col gap-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center font-bold">
            <AlertTriangle size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">{lang === 'ar' ? 'مراجعة: افتتاح المركز الوطني للطاقة' : 'Révision: Ouverture du centre national de l\'énergie'}</h1>
            <p className="text-slate-500 text-sm flex items-center gap-2">
              <User size={14} />
              <span>{lang === 'ar' ? 'مرسل من الصحفي ياسين منذ ١٥ دقيقة' : 'Envoyé par le journaliste Yassine il y a 15m'}</span>
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="px-6 py-2.5 bg-red-50 text-red-600 border border-red-100 rounded-xl font-bold hover:bg-red-100 transition-all flex items-center gap-2">
            <X size={18} />
            <span>{t.reject}</span>
          </button>
          <button className="px-6 py-2.5 bg-orange-50 text-orange-600 border border-orange-100 rounded-xl font-bold hover:bg-orange-100 transition-all flex items-center gap-2">
            <AlertTriangle size={18} />
            <span>{t.requestEdit}</span>
          </button>
          <button className="px-6 py-2.5 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 shadow-lg shadow-green-500/25 transition-all flex items-center gap-2">
            <Check size={18} />
            <span>{t.approval}</span>
          </button>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8 overflow-hidden">
        {/* News Content */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-y-auto p-8 prose prose-slate max-w-none">
          <h2 className="text-3xl font-bold mb-6 text-slate-900 leading-tight">
            {lang === 'ar' ? 'افتتاح المركز الوطني للطاقة المتجددة في العاصمة' : 'Ouverture du centre national des énergies renouvelables dans la capitale'}
          </h2>
          <div className="text-slate-700 text-lg leading-relaxed space-y-4">
            <p>
              {lang === 'ar' ? 'في خطوة استراتيجية نحو تعزيز استقلال الطاقة، تم اليوم افتتاح المركز الوطني للطاقة المتجددة تحت إشراف الوزارة المعنية.' : 'Dans une démarche stratégique vers le renforcement de l\'indépendance énergétique, le centre national des énergies renouvelables a été inauguré aujourd\'hui.'}
            </p>
            <p>
              {lang === 'ar' ? 'يهدف المركز إلى تطوير أحدث التقنيات في مجال الطاقة الشمسية والريحية، وتدريب الكفاءات الوطنية الشابة.' : 'Le centre vise à développer les dernières technologies en matière d\'énergie solaire et éolienne, et à former les jeunes talents nationaux.'}
            </p>
            <p>
              {lang === 'ar' ? 'وقد صرح المدير التنفيذي للمركز أن هذا الصرح يعد الأكبر من نوعه في المنطقة، ومن المتوقع أن يساهم في خفض انبعاثات الكربون بنسبة ٣٠٪ بحلول عام ٢٠٣٠.' : 'Le directeur exécutif du centre a déclaré que cet édifice est le plus grand du genre dans la région et devrait contribuer à réduire les émissions de carbone de 30% d\'ici 2030.'}
            </p>
          </div>
        </div>

        {/* Feedback & Actions */}
        <div className="flex flex-col gap-6 overflow-hidden">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex-1 flex flex-col p-6 overflow-hidden">
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <MessageSquare size={20} className="text-blue-600" />
              {lang === 'ar' ? 'صندوق الملاحظات' : 'Boîte à commentaires'}
            </h3>
            
            <div className="flex-1 overflow-y-auto mb-4 space-y-4">
              <div className="p-4 bg-slate-50 rounded-xl text-sm border border-slate-100">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-slate-900">{lang === 'ar' ? 'رئيس التحرير' : 'Rédacteur en chef'}</span>
                  <span className="text-xs text-slate-400">منذ ٥ دقائق</span>
                </div>
                <p className="text-slate-600">{lang === 'ar' ? 'يرجى إضافة اقتباس مباشر من كلمة الوزير لتعزيز قوة الخبر.' : 'Veuillez ajouter une citation directe du discours du ministre.'}</p>
              </div>
            </div>

            <div className="mt-auto space-y-4">
              <textarea 
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none h-32"
                placeholder={lang === 'ar' ? 'أضف ملاحظاتك هنا...' : 'Ajoutez vos notes ici...'}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              ></textarea>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <h3 className="text-sm font-bold text-slate-700 mb-4 flex items-center gap-2">
              <History size={16} />
              {lang === 'ar' ? 'سجل التعديلات' : 'Historique des modifications'}
            </h3>
            <div className="space-y-3">
              {[1, 2].map((i) => (
                <div key={i} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                      <User size={12} />
                    </div>
                    <span className="text-slate-600">{lang === 'ar' ? 'ياسين (صحفي)' : 'Yassine (Jour.)'}</span>
                  </div>
                  <span className="text-slate-400">v{3-i} - {i*15}m ago</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Review;
