// components/Footer.jsx
import React from 'react';
import { useTranslation } from '../hooks/useTranslation';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-neutral-900 dark:bg-slate-950 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <span className="text-2xl font-bold">ReviewSaaS</span>
            </div>
            <p className="text-neutral-400 mb-6">
              La solution tout-en-un pour gérer et optimiser vos avis clients professionnellement.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-neutral-400 hover:text-white transition-colors">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="text-neutral-400 hover:text-white transition-colors">
                <i className="fab fa-linkedin"></i>
              </a>
              <a href="#" className="text-neutral-400 hover:text-white transition-colors">
                <i className="fab fa-facebook"></i>
              </a>
              <a href="#" className="text-neutral-400 hover:text-white transition-colors">
                <i className="fab fa-instagram"></i>
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-6">{t('product')}</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-neutral-400 hover:text-white transition-colors">{t('features')}</a></li>
              <li><a href="#" className="text-neutral-400 hover:text-white transition-colors">{t('pricing')}</a></li>
              <li><a href="#" className="text-neutral-400 hover:text-white transition-colors">Intégrations</a></li>
              <li><a href="#" className="text-neutral-400 hover:text-white transition-colors">Cas clients</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-6">{t('resources')}</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-neutral-400 hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="text-neutral-400 hover:text-white transition-colors">{t('guide')}</a></li>
              <li><a href="#" className="text-neutral-400 hover:text-white transition-colors">{t('webinar')}</a></li>
              <li><a href="#" className="text-neutral-400 hover:text-white transition-colors">Support</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-6">{t('company')}</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-neutral-400 hover:text-white transition-colors">À propos</a></li>
              <li><a href="#" className="text-neutral-400 hover:text-white transition-colors">Carrières</a></li>
              <li><a href="#" className="text-neutral-400 hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="text-neutral-400 hover:text-white transition-colors">Mentions légales</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-neutral-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-neutral-400 text-sm">© {new Date().getFullYear()} ReviewSaaS. {t('allRights')}</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-neutral-400 hover:text-white text-sm transition-colors">{t('privacy')}</a>
            <a href="#" className="text-neutral-400 hover:text-white text-sm transition-colors">{t('terms')}</a>
            <a href="#" className="text-neutral-400 hover:text-white text-sm transition-colors">{t('cookies')}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;