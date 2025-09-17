// components/PricingSection.jsx
import { useTranslation } from '../hooks/useTranslation';

const PricingSection = () => {
  const { t } = useTranslation();

  return (
    <section
      id="tarifs"
      className="section-padding bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-900 dark:to-slate-800 relative overflow-hidden"
    >
      {/* Éléments de fond fluides */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20">
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-blue-300 dark:bg-blue-800 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-3xl animate-blob"></div>
        <div className="absolute top-0 -right-20 w-80 h-80 bg-purple-300 dark:bg-purple-800 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-20 left-20 w-80 h-80 bg-indigo-300 dark:bg-indigo-800 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white mb-6">
            {t('pricingTitle')}
          </h2>
          <p className="text-xl text-neutral-600 dark:text-neutral-300 max-w-3xl mx-auto">
            {t('pricingDescription')}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Plan Essentiel */}
          <div className="feature-card card-shadow p-8 rounded-2xl bg-white dark:bg-slate-800 backdrop-blur-sm bg-opacity-70 dark:bg-opacity-70">
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-2">{t('essential')}</h3>
              <p className="text-neutral-600 dark:text-neutral-300">{t('perfectForSmall')}</p>
            </div>
            <div className="mb-8">
              <div className="text-4xl font-bold text-neutral-900 dark:text-white">{t('freePrice')}</div>
            </div>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
                <i className="fas fa-check-circle text-green-500"></i>
                {t('essentialFeatures.reviewsPerMonth')}
              </li>
              <li className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
                <i className="fas fa-check-circle text-green-500"></i>
                {t('essentialFeatures.customPage')}
              </li>
              <li className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
                <i className="fas fa-check-circle text-green-500"></i>
                {t('essentialFeatures.replyReviews')}
              </li>
              <li className="flex items-center gap-2 text-neutral-500 dark:text-neutral-500">
                <i className="fas fa-times-circle text-red-400"></i>
                {t('essentialFeatures.advancedAnalytics')}
              </li>
              <li className="flex items-center gap-2 text-neutral-500 dark:text-neutral-500">
                <i className="fas fa-times-circle text-red-400"></i>
                {t('essentialFeatures.premiumIntegrations')}
              </li>
            </ul>

            <button className="w-full bg-neutral-100 dark:bg-slate-700 text-neutral-700 dark:text-neutral-300 py-3 rounded-lg font-semibold hover:bg-neutral-200 dark:hover:bg-slate-600 transition-colors">
              {t('startFree')}
            </button>
          </div>

          {/* Plan Professionnel */}
          <div className="feature-card card-shadow p-8 rounded-2xl border-2 border-primary-500 relative bg-white dark:bg-slate-800 backdrop-blur-sm bg-opacity-70 dark:bg-opacity-70 transform hover:scale-105 transition-all duration-300">
            <div className="absolute top-0 right-0 bg-amber-500 text-white text-xs font-semibold px-4 py-1 rounded-bl-lg">
              Pas encore disponible
            </div>
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-2">{t('professional')}</h3>
              <p className="text-neutral-600 dark:text-neutral-300">{t('idealForGrowth')}</p>
            </div>
            <div className="mb-8">
              <div className="text-4xl font-bold text-neutral-900 dark:text-white">
                79€<span className="text-lg text-neutral-500 dark:text-neutral-400">/mois</span>
              </div>
            </div>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
                <i className="fas fa-check-circle text-green-500"></i>
                {t('professionalFeatures.reviewsPerMonth')}
              </li>
              <li className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
                <i className="fas fa-check-circle text-green-500"></i>
                {t('professionalFeatures.customPage')}
              </li>
              <li className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
                <i className="fas fa-check-circle text-green-500"></i>
                {t('professionalFeatures.replyReviews')}
              </li>
              <li className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
                <i className="fas fa-check-circle text-green-500"></i>
                {t('professionalFeatures.advancedAnalytics')}
              </li>
              <li className="flex items-center gap-2 text-neutral-500 dark:text-neutral-500">
                <i className="fas fa-times-circle text-red-400"></i>
                {t('professionalFeatures.premiumIntegrations')}
              </li>
            </ul>

            <button className="w-full btn-primary text-white py-3 rounded-lg font-semibold hover:bg-primary-600 transition-colors">
              {t('commencer')}
            </button>
          </div>

          {/* Plan Entreprise */}
          <div className="feature-card card-shadow p-8 rounded-2xl bg-white dark:bg-slate-800 backdrop-blur-sm bg-opacity-70 dark:bg-opacity-70 relative">
            <div className="absolute top-0 right-0 bg-amber-500 text-white text-xs font-semibold px-4 py-1 rounded-bl-lg">
              Pas encore disponible
            </div>
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-2">{t('enterprise')}</h3>
              <p className="text-neutral-600 dark:text-neutral-300">{t('forLargeOrgs')}</p>
            </div>
            <div className="mb-8">
              <div className="text-4xl font-bold text-neutral-900 dark:text-white">{t('custom')}</div>
            </div>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
                <i className="fas fa-check-circle text-green-500"></i>
                {t('enterpriseFeatures.unlimitedReviews')}
              </li>
              <li className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
                <i className="fas fa-check-circle text-green-500"></i>
                {t('enterpriseFeatures.customPage')}
              </li>
              <li className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
                <i className="fas fa-check-circle text-green-500"></i>
                {t('enterpriseFeatures.replyReviews')}
              </li>
              <li className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
                <i className="fas fa-check-circle text-green-500"></i>
                {t('enterpriseFeatures.advancedAnalytics')}
              </li>
              <li className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
                <i className="fas fa-check-circle text-green-500"></i>
                {t('enterpriseFeatures.premiumIntegrations')}
              </li>
            </ul>

            <button
              className="w-full bg-neutral-100 dark:bg-slate-700 text-neutral-700 dark:text-neutral-300 py-3 rounded-lg font-semibold hover:bg-neutral-200 dark:hover:bg-slate-600 transition-colors opacity-80 cursor-not-allowed"
              disabled
            >
              {t('commencer')}
            </button>
          </div>
        </div>

        {/* Note explicative */}
        <div className="text-center mt-12 text-neutral-500 dark:text-neutral-400 text-sm">
          <p>{t('text')}</p>
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob { animation: blob 7s infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
      `}</style>
    </section>
  );
};

export default PricingSection;
