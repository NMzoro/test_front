// components/SolutionsSection.jsx
import React from 'react';
import { useTranslation } from '../hooks/useTranslation';

const SolutionsSection = () => {
  const { t } = useTranslation();

  return (
    <section id="solutions" className="section-padding bg-neutral-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white mb-6">
            {t('sectorSolutions')}
          </h2>
          <p className="text-xl text-neutral-600 dark:text-neutral-300 max-w-3xl mx-auto">
            {t('sectorDescription')}
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="feature-card card-shadow p-8 rounded-2xl">
            <div className="w-14 h-14 bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mb-6">
              <i className="fas fa-utensils text-white text-xl"></i>
            </div>
            <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-4">{t('restaurants')}</h3>
            <p className="text-neutral-600 dark:text-neutral-300 mb-6 leading-relaxed">
              {t('restaurantsDesc')}
            </p>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center text-neutral-700 dark:text-neutral-300">
                <i className="fas fa-check-circle text-green-500 mr-3"></i>
                QR codes pour menus digitaux
              </li>
              <li className="flex items-center text-neutral-700 dark:text-neutral-300">
                <i className="fas fa-check-circle text-green-500 mr-3"></i>
                Intégration avec les plateformes de réservation
              </li>
              <li className="flex items-center text-neutral-700 dark:text-neutral-300">
                <i className="fas fa-check-circle text-green-500 mr-3"></i>
                Analyse des plats les plus appréciés
              </li>
            </ul>
          </div>

          <div className="feature-card card-shadow p-8 rounded-2xl">
            <div className="w-14 h-14 bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mb-6">
              <i className="fas fa-hotel text-white text-xl"></i>
            </div>
            <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-4">{t('hotels')}</h3>
            <p className="text-neutral-600 dark:text-neutral-300 mb-6 leading-relaxed">
              {t('hotelsDesc')}
            </p>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center text-neutral-700 dark:text-neutral-300">
                <i className="fas fa-check-circle text-green-500 mr-3"></i>
                Synchronisation avec les systèmes de gestion
              </li>
              <li className="flex items-center text-neutral-700 dark:text-neutral-300">
                <i className="fas fa-check-circle text-green-500 mr-3"></i>
                Avis post-séjour automatisés
              </li>
              <li className="flex items-center text-neutral-700 dark:text-neutral-300">
                <i className="fas fa-check-circle text-green-500 mr-3"></i>
                Analyse comparative avec les concurrents
              </li>
            </ul>
          </div>

          <div className="feature-card card-shadow p-8 rounded-2xl">
            <div className="w-14 h-14 bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mb-6">
              <i className="fas fa-store text-white text-xl"></i>
            </div>
            <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-4">{t('retail')}</h3>
            <p className="text-neutral-600 dark:text-neutral-300 mb-6 leading-relaxed">
              {t('retailDesc')}
            </p>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center text-neutral-700 dark:text-neutral-300">
                <i className="fas fa-check-circle text-green-500 mr-3"></i>
                Intégration avec les systèmes de caisse
              </li>
              <li className="flex items-center text-neutral-700 dark:text-neutral-300">
                <i className="fas fa-check-circle text-green-500 mr-3"></i>
                Cartes de fidélité digitales
              </li>
              <li className="flex items-center text-neutral-700 dark:text-neutral-300">
                <i className="fas fa-check-circle text-green-500 mr-3"></i>
                Feedback produit ciblé
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionsSection;