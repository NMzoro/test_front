// components/HeroSection.jsx
import React, { useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';

const HeroSection = () => {
  const { t } = useTranslation();
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const openVideo = () => setIsVideoOpen(true);
  const closeVideo = () => setIsVideoOpen(false);

  return (
    <section className="pt-28 pb-20 hero-pattern overflow-hidden relative">
      {/* Background shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-32 w-80 h-80 bg-primary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-secondary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Hero Content */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-white dark:bg-slate-800 rounded-full text-primary-700 dark:text-primary-300 text-sm font-medium mb-8 animate-slide-up shadow-sm border border-primary-100 dark:border-slate-700">
            <span className="w-2 h-2 bg-primary-500 rounded-full mr-2"></span>
            {t('saasSolution')}
          </div>
          <h1 className="text-5xl lg:text-6xl font-bold text-neutral-900 dark:text-white mb-8 leading-tight animate-slide-up">
            {t('heroTitle')}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-800">
              {' '}{t('competitiveAdvantage')}
            </span>
          </h1>
          <p className="text-xl text-neutral-600 dark:text-neutral-300 mb-12 leading-relaxed max-w-3xl mx-auto animate-fade-in">
            {t('heroDescription')}
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6 animate-scale-in">
            <button className="btn-primary text-white px-8 py-4 rounded-xl font-semibold text-lg">
              {t('freeTrial')}
              <i className="fas fa-arrow-right ml-2"></i>
            </button>
            <button
              onClick={openVideo}
              className="bg-white dark:bg-slate-800 text-neutral-900 dark:text-white px-8 py-4 rounded-xl font-semibold text-lg border border-neutral-200 dark:border-slate-700 hover:border-neutral-300 dark:hover:border-slate-600 transition-colors shadow-sm hover:shadow-md"
            >
              <i className="fas fa-play-circle mr-2"></i>
              {t('viewDemo')}
            </button>
          </div>

          {/* Features */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-12 text-sm text-neutral-500 dark:text-neutral-400">
            <div className="flex items-center space-x-2">
              <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
              </svg>
              <span>{t('setupIn5')}</span>
            </div>
            <div className="flex items-center space-x-2">
              <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
              </svg>
              <span>{t('noCardRequired')}</span>
            </div>
            <div className="flex items-center space-x-2">
              <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
              </svg>
              <span>{t('expertSupport')}</span>
            </div>
          </div>
        </div>

        {/* Dashboard Preview */}
        <div className="max-w-5xl mx-auto relative">
          <div className="absolute -inset-4 bg-gradient-to-r from-primary-400 to-secondary-400 rounded-2xl opacity-20 blur-lg"></div>
          <div className="relative bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-neutral-100 dark:border-slate-700 overflow-hidden">
            {/* Dashboard header */}
            <div className="bg-neutral-50 dark:bg-slate-900 px-6 py-4 border-b border-neutral-200 dark:border-slate-700 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="ml-4 text-sm text-neutral-500 dark:text-neutral-400">dashboard.reviewsaas.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary-500 to-primary-600 flex items-center justify-center text-white text-xs font-bold">
                  RS
                </div>
              </div>
            </div>

            {/* Dashboard content */}
            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="text-center p-4 bg-neutral-50 dark:bg-slate-900 rounded-lg">
                  <div className="text-3xl font-bold text-primary-600 mb-2">4.8</div>
                  <div className="text-sm text-neutral-600 dark:text-neutral-300">Note moyenne</div>
                  <div className="flex justify-center text-yellow-400 mt-1">
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star-half-alt"></i>
                  </div>
                </div>
                <div className="text-center p-4 bg-neutral-50 dark:bg-slate-900 rounded-lg">
                  <div className="text-3xl font-bold text-green-600 mb-2">847</div>
                  <div className="text-sm text-neutral-600 dark:text-neutral-300">Avis collectés</div>
                  <div className="text-xs text-green-600 mt-1 flex items-center justify-center">
                    <i className="fas fa-arrow-up mr-1"></i>
                    +23% ce mois
                  </div>
                </div>
                <div className="text-center p-4 bg-neutral-50 dark:bg-slate-900 rounded-lg">
                  <div className="text-3xl font-bold text-blue-600 mb-2">94%</div>
                  <div className="text-sm text-neutral-600 dark:text-neutral-300">Satisfaction</div>
                  <div className="text-xs text-blue-600 mt-1 flex items-center justify-center">
                    <i className="fas fa-check-circle mr-1"></i>
                    Excellent
                  </div>
                </div>
              </div>

              {/* Testimonials */}
              <div className="space-y-4">
                <div className="flex items-start space-x-4 p-4 bg-neutral-50 dark:bg-slate-900 rounded-lg hover:bg-white dark:hover:bg-slate-800 transition-colors cursor-pointer">
                  <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-green-600 dark:text-green-400 font-semibold">MB</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center space-x-2 mb-1">
                      <span className="font-medium dark:text-white">Med Bouhaddou</span>
                      <div className="flex text-yellow-400 text-sm">
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                      </div>
                      <span className="text-xs text-neutral-500 dark:text-neutral-400">Il y a 2h</span>
                    </div>
                    <p className="text-sm text-neutral-700 dark:text-neutral-300">"Service exceptionnel et équipe très professionnelle. Je recommande vivement !"</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4 p-4 bg-neutral-50 dark:bg-slate-900 rounded-lg hover:bg-white dark:hover:bg-slate-800 transition-colors cursor-pointer">
                  <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-600 dark:text-blue-400 font-semibold">HL</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center space-x-2 mb-1">
                      <span className="font-medium dark:text-white">Haitam Lehmouch</span>
                      <div className="flex text-yellow-400 text-sm">
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                      </div>
                      <span className="text-xs text-neutral-500 dark:text-neutral-400">Il y a 5h</span>
                    </div>
                    <p className="text-sm text-neutral-700 dark:text-neutral-300">"Qualité remarquable et service client au top. Une expérience parfaite !"</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Video Modal */}
        {isVideoOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70">
            <div className="relative w-full max-w-3xl p-4">
              <button
                onClick={closeVideo}
                className="absolute top-2 right-2 text-white text-2xl font-bold"
              >
                &times;
              </button>
              <div className="w-full aspect-video">
                <iframe
                  className="w-full h-full rounded-lg"
                  src="/video.mp4"
                  title="Demo Video"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default HeroSection;
