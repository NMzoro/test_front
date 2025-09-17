// components/TrustIndicators.jsx
import React from 'react';
import { useTranslation } from '../hooks/useTranslation';

const TrustIndicators = () => {
  const { t } = useTranslation();

  return (
    <section className="py-16 bg-white dark:bg-slate-900 border-b border-neutral-100 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-neutral-500 dark:text-neutral-400 font-medium">{t('trustUs')}</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-80">
          <div className="text-center p-6 rounded-xl bg-neutral-50 dark:bg-slate-800 hover:bg-white dark:hover:bg-slate-700 transition-colors cursor-pointer">
            <div className="text-3xl font-bold text-primary-600">500+</div>
            <div className="text-sm text-neutral-600 dark:text-neutral-300 mt-1">{t('activeBusinesses')}</div>
          </div>
          <div className="text-center p-6 rounded-xl bg-neutral-50 dark:bg-slate-800 hover:bg-white dark:hover:bg-slate-700 transition-colors cursor-pointer">
            <div className="text-3xl font-bold text-primary-600">50K+</div>
            <div className="text-sm text-neutral-600 dark:text-neutral-300 mt-1">{t('reviewsProcessed')}</div>
          </div>
          <div className="text-center p-6 rounded-xl bg-neutral-50 dark:bg-slate-800 hover:bg-white dark:hover:bg-slate-700 transition-colors cursor-pointer">
            <div className="text-3xl font-bold text-primary-600">99.9%</div>
            <div className="text-sm text-neutral-600 dark:text-neutral-300 mt-1">{t('availability')}</div>
          </div>
          <div className="text-center p-6 rounded-xl bg-neutral-50 dark:bg-slate-800 hover:bg-white dark:hover:bg-slate-700 transition-colors cursor-pointer">
            <div className="text-3xl font-bold text-primary-600">4.9★</div>
            <div className="text-sm text-neutral-600 dark:text-neutral-300 mt-1">{t('customerSatisfaction')}</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustIndicators;