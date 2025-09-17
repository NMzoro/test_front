// import { MessagesSquare, MoveUpRight, User } from 'lucide-react';
import React from 'react';
import { useTranslation } from '../hooks/useTranslation';

const Support = () => {
  const { t } = useTranslation();
  return (
    <div className="bg-gradient-to-r from-sky-500 to-blue-600 dark:from-slate-900 dark:to-slate-800  rounded-3xl p-8 md:p-12 relative overflow-hidden max-w-6xl mx-auto min-h-[600px]">
      {/* Éléments décoratifs flottants */}
      <div className="absolute top-8 right-16 animate-bounce">
        <div className="relative">
          <div className="absolute inset-0 bg-white/20 rounded-full animate-ping"></div>
          <div className="w-12 h-12 bg-white/30 rounded-full flex items-center justify-center">
            <div className="w-6 h-6 border-2 border-white rounded-full"></div>
          </div>
        </div>
      </div>
      
      {/* Papier avion en haut à droite */}
      <div className="absolute top-12 right-8 text-white animate-bounce">
        <svg className="w-8 h-8 transform rotate-45" fill="currentColor" viewBox="0 0 24 24">
          <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
        </svg>
      </div>
      
      {/* Papier avion au milieu */}
      <div className="absolute top-1/3 left-1/2 text-white/40 animate-pulse">
        <svg className="w-12 h-12 transform -rotate-12" fill="currentColor" viewBox="0 0 24 24">
          <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
        </svg>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center relative z-10 h-full">
        {/* Contenu principal */}
        <div className="text-white space-y-6">
          <div className="text-sm font-bold">{t('support_review_saas.support')}</div>
          
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            {t('support_review_saas.support_message')}
          </h1>
          
          <p className="text-lg opacity-90 leading-relaxed">
            {t('support_review_saas.support_contact_message')}
          </p>
          
    <button className="bg-white text-blue-500 hover:bg-blue-100 dark:bg-blue-600 dark:text-white dark:hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold transition-colors inline-flex items-center gap-2">
      {t('support_review_saas.contact_us')}
      <i className="fa-solid fa-up-right-and-down-left-from-center"></i>
    </button>

        </div>

        {/* iPhone Mockup */}
        <div className="relative flex justify-center">
          <div className="relative">
            {/* iPhone Body */}
            <div className="w-64 h-[520px] bg-gray-900 rounded-[2.5rem] p-2 shadow-2xl">
              {/* iPhone Screen */}
              <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden relative">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-28 h-5 bg-gray-900 rounded-b-2xl z-10"></div>
                
                {/* Screen Content */}
                <div className="pt-8 px-4 h-full bg-white relative">
                  {/* Header */}
                  <div className="text-center mb-6">
                    <div className="text-xs font-bold text-blue-600 bg-blue-50 py-2 px-4 rounded-full inline-block">
                     {t('support_review_saas.help_center_review_saas')}
                    </div>
                  </div>
                  
                  {/* Chat Messages Area */}
                  <div className="space-y-4 mb-20">
                    
                    {/* Message utilisateur orange */}
                    <div className="flex justify-end items-center gap-2">
                      <div className="bg-orange-500 rounded-2xl px-4 py-2 max-w-[180px] shadow-sm">
                        <p className="text-xs text-white">{t('support_review_saas.contact')}</p>
                      </div>
                      <div className="w-8 h-8 bg-orange-600 rounded-full flex-shrink-0 overflow-hidden">
                  <i className="fa-solid fa-user w-full h-full text-center text-white"></i>
                      </div>
                    </div>
                    
                    {/* Message support blanc avec avatar */}
                    <div className="flex justify-start items-end gap-2">
                      <div className="w-10 h-10 bg-gray-100 rounded-full flex-shrink-0 overflow-hidden border-2 border-white shadow-sm">
<img src="https://cdn-icons-gif.flaticon.com/17576/17576964.gif"  alt="" />
                      </div>
                      <div className="bg-white rounded-2xl px-4 py-2 max-w-[180px] shadow-sm border border-gray-100">
                        <p className="text-xs text-gray-800">{t('support_review_saas.offer_help')}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Éléments flottants autour de l'iPhone */}
            <div className="absolute -top-4 -right-4 bg-orange-500 rounded-full p-3 shadow-lg animate-bounce">
            <i className="fa-regular fa-message text-white" size={24}></i>
            </div>
            
            
            {/* Avatar support en bas */}
            <div className="absolute -bottom-8 left-8 bg-white rounded-full p-3 shadow-lg animate-bounce">
              <div className="w-12 h-12  rounded-full flex items-center justify-center">
                <i class="fa-solid fa-headset text-2xl"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Support;