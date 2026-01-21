
import React, { useContext } from 'react';
import { LanguageContext } from '../App';
import { TRANSLATIONS } from '../constants';
import { UserRole } from '../types';
import { UserPlus, Shield, Power, Key, Edit3, Check, X, Search } from 'lucide-react';

const UserManagement: React.FC = () => {
  const { lang, dir } = useContext(LanguageContext);
  const t = TRANSLATIONS[lang];

  const users = [
    { id: '1', name: 'أحمد محمد', email: 'ahmed@map.ma', role: UserRole.EDITOR, active: true },
    { id: '2', name: 'ياسين كمال', email: 'yassine@map.ma', role: UserRole.JOURNALIST, active: true },
    { id: '3', name: 'سارة خالد', email: 'sara@map.ma', role: UserRole.PRODUCTION, active: false },
    { id: '4', name: 'ليلى منير', email: 'laila@map.ma', role: UserRole.JOURNALIST, active: true },
  ];

  const pendingRequests = [
    { id: '5', name: 'عمر عثمان', email: 'omar@map.ma', date: '2023-10-24' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{t.users}</h1>
          <p className="text-slate-500 text-sm">{lang === 'ar' ? 'إدارة الموظفين والصلاحيات والأدوار' : 'Gestion du personnel, des permissions et des rôles'}</p>
        </div>
        <button className="px-5 py-2.5 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-500/25 transition-all flex items-center gap-2">
          <UserPlus size={18} />
          <span>{lang === 'ar' ? 'إضافة موظف' : 'Ajouter un employé'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Users Table */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between gap-4">
            <h3 className="font-bold text-slate-700">{lang === 'ar' ? 'قائمة الموظفين' : 'Liste du personnel'}</h3>
            <div className="relative">
              <input type="text" placeholder={t.search} className="pl-10 pr-4 py-1.5 text-xs bg-white border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-blue-500" />
              <Search size={14} className="absolute left-3 top-2 text-slate-400" />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold">
                <tr>
                  <th className={`px-6 py-4 ${dir === 'rtl' ? 'text-right' : 'text-left'}`}>{lang === 'ar' ? 'الموظف' : 'Employé'}</th>
                  <th className={`px-6 py-4 ${dir === 'rtl' ? 'text-right' : 'text-left'}`}>{lang === 'ar' ? 'الدور' : 'Rôle'}</th>
                  <th className="px-6 py-4 text-center">{lang === 'ar' ? 'الحالة' : 'Statut'}</th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 border border-slate-200">
                          <img src={`https://picsum.photos/id/${parseInt(user.id)+20}/100/100`} className="w-full h-full rounded-full object-cover" />
                        </div>
                        <div>
                          <span className="font-bold text-slate-900 block">{user.name}</span>
                          <span className="text-xs text-slate-400">{user.email}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-slate-600">
                        <Shield size={14} className="text-blue-500" />
                        <span className="text-xs font-semibold">{user.role}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`px-2 py-1 rounded-lg text-[10px] font-black uppercase ${
                        user.active ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-400'
                      }`}>
                        {user.active ? (lang === 'ar' ? 'نشط' : 'Actif') : (lang === 'ar' ? 'معطل' : 'Inactif')}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button className="p-1.5 text-slate-400 hover:text-blue-600 transition-colors"><Key size={16} /></button>
                        <button className="p-1.5 text-slate-400 hover:text-blue-600 transition-colors"><Edit3 size={16} /></button>
                        <button className={`p-1.5 transition-colors ${user.active ? 'text-slate-400 hover:text-red-500' : 'text-green-500'}`}>
                          <Power size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pending Requests Sidebar */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
              <span className="w-2 h-6 bg-blue-600 rounded-full"></span>
              {lang === 'ar' ? 'طلبات تسجيل جديدة' : 'Nouveaux comptes'}
            </h3>
            <div className="space-y-4">
              {pendingRequests.map((req) => (
                <div key={req.id} className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
                  <div className="mb-3">
                    <span className="font-bold text-slate-900 block text-sm">{req.name}</span>
                    <span className="text-xs text-slate-400">{req.email}</span>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 py-2 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-1">
                      <Check size={14} />
                      {lang === 'ar' ? 'تفعيل' : 'Activer'}
                    </button>
                    <button className="p-2 text-red-500 border border-red-100 bg-red-50 rounded-lg hover:bg-red-100 transition-all">
                      <X size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl text-white">
            <h4 className="font-bold text-sm mb-4">{lang === 'ar' ? 'ملخص الصلاحيات' : 'Résumé des rôles'}</h4>
            <div className="space-y-3">
              {[
                { label: lang === 'ar' ? 'مدير نظام' : 'Admin', count: 2 },
                { label: lang === 'ar' ? 'رئيس تحرير' : 'Editeur', count: 8 },
                { label: lang === 'ar' ? 'صحفي' : 'Journaliste', count: 32 },
              ].map((role, i) => (
                <div key={i} className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">{role.label}</span>
                  <span className="font-bold">{role.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserManagement;
