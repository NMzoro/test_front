// components/TestimonialsSection.jsx
import React from 'react';
import { useTranslation } from '../hooks/useTranslation';

const TestimonialsSection = () => {
  const { t } = useTranslation();

  return (
    <section className="section-padding bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold text-neutral-900 dark:text-white mb-6">
            {t('testimonialsTitle')}
          </h2>
          <p className="text-xl text-neutral-600 dark:text-neutral-300">
            {t('testimonialsDesc')}
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="testimonial-card card-shadow p-8 rounded-2xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center mr-4">
                <span className="text-white font-bold">JL</span>
              </div>
              <div>
                <h4 className="font-semibold text-neutral-900 dark:text-white">Mohammed</h4>
                <p className="text-sm text-neutral-500 dark:text-neutral-400">Cucina Napoli - Palmier</p>
              </div>
            </div>
            <div className="flex text-yellow-400 mb-4">
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
            </div>
            <p className="text-neutral-600 dark:text-neutral-300 italic">
              "{t('testimonialsText1')}"
            </p>
          </div>

          <div className="testimonial-card card-shadow p-8 rounded-2xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center mr-4">
                <span className="text-white font-bold">SM</span>
              </div>
              <div>
                <h4 className="font-semibold text-neutral-900 dark:text-white">Oussama</h4>
                <p className="text-sm text-neutral-500 dark:text-neutral-400">Restaurant Dar El Kaid</p>
              </div>
            </div>
            <div className="flex text-yellow-400 mb-4">
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
            </div>
            <p className="text-neutral-600 dark:text-neutral-300 italic">
              "{t('testimonialsText2')}"
            </p>
          </div>

          <div className="testimonial-card card-shadow p-8 rounded-2xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center mr-4">
                <span className="text-white font-bold">MD</span>
              </div>
              <div>
                <h4 className="font-semibold text-neutral-900 dark:text-white">Azzedine</h4>
                <p className="text-sm text-neutral-500 dark:text-neutral-400">Restaurant Marassi Seafood</p>
              </div>
            </div>
            <div className="flex text-yellow-400 mb-4">
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
            </div>
            <p className="text-neutral-600 dark:text-neutral-300 italic">
              "{t('testimonialsText3')}"
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;