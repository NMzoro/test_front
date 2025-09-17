// components/CTASection.js
import React from 'react';

const CTASection = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold mb-6">Prêt à transformer vos avis clients ?</h2>
        <p className="text-xl text-primary-100 mb-10 max-w-3xl mx-auto">
          Rejoignez les milliers d'entreprises qui utilisent déjà ReviewSaaS pour améliorer leur réputation en ligne et booster leur croissance.
        </p>
        <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
          <button className="bg-white text-primary-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-colors">
            Commencer gratuitement
          </button>
          <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-primary-600 transition-colors">
            Contacter les ventes
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;