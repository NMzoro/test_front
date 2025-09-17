// components/FeaturesSection.jsx
import React from 'react';
import { useTranslation } from '../hooks/useTranslation';

const FeaturesSection = () => {
  const { t } = useTranslation();

  return (
    <section id="fonctionnalites" className="section-padding bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white mb-6">
            {t('professionalTools')}
          </h2>
          <p className="text-xl text-neutral-600 dark:text-neutral-300 max-w-3xl mx-auto">
            {t('toolsDescription')}
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="feature-card card-shadow p-8 rounded-2xl">
            <div className="w-14 h-14 bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mb-6">
              <i className="fas fa-comment-alt text-white text-xl"></i>
            </div>
            <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-4">{t('smartCollection')}</h3>
            <p className="text-neutral-600 dark:text-neutral-300 mb-6 leading-relaxed">
              Page publique personnalisée, widgets intégrables et QR codes pour une collecte d'avis sans friction, adaptée à tous les points de contact client.
            </p>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center text-neutral-700 dark:text-neutral-300">
                <i className="fas fa-check-circle text-green-500 mr-3"></i>
                QR codes personnalisés haute qualité
              </li>
              <li className="flex items-center text-neutral-700 dark:text-neutral-300">
                <i className="fas fa-check-circle text-green-500 mr-3"></i>
                Widgets web responsive et customisables
              </li>
              <li className="flex items-center text-neutral-700 dark:text-neutral-300">
                <i className="fas fa-check-circle text-green-500 mr-3"></i>
                Interface mobile native optimisée
              </li>
            </ul>
          </div>

          <div className="feature-card card-shadow p-8 rounded-2xl">
            <div className="w-14 h-14 bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mb-6">
              <i className="fas fa-chart-line text-white text-xl"></i>
            </div>
            <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-4">{t('analytics')}</h3>
            <p className="text-neutral-600 dark:text-neutral-300 mb-6 leading-relaxed">
              Tableaux de bord complets avec métriques en temps réel, analyses prédictives et insights actionnables pour piloter votre stratégie client.
            </p>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center text-neutral-700 dark:text-neutral-300">
                <i className="fas fa-check-circle text-green-500 mr-3"></i>
                Évolution des performances dans le temps
              </li>
              <li className="flex items-center text-neutral-700 dark:text-neutral-300">
                <i className="fas fa-check-circle text-green-500 mr-3"></i>
                Analyse sémantique des commentaires
              </li>
              <li className="flex items-center text-neutral-700 dark:text-neutral-300">
                <i className="fas fa-check-circle text-green-500 mr-3"></i>
                Rapports automatiques personnalisés
              </li>
            </ul>
          </div>

          <div className="feature-card card-shadow p-8 rounded-2xl">
            <div className="w-14 h-14 bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mb-6">
              <i className="fas fa-comments text-white text-xl"></i>
            </div>
            <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-4">{t('interactiveManagement')}</h3>
            <p className="text-neutral-600 dark:text-neutral-300 mb-6 leading-relaxed">
              Outils de réponse automatisée et personnalisée, modération intelligente et suivi des interactions pour maximiser l'engagement client.
            </p>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center text-neutral-700 dark:text-neutral-300">
                <i className="fas fa-check-circle text-green-500 mr-3"></i>
                Réponses template personnalisables
              </li>
              <li className="flex items-center text-neutral-700 dark:text-neutral-300">
                <i className="fas fa-check-circle text-green-500 mr-3"></i>
                Notifications push temps réel
              </li>
              <li className="flex items-center text-neutral-700 dark:text-neutral-300">
                <i className="fas fa-check-circle text-green-500 mr-3"></i>
                Modération automatique avancée
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;