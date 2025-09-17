export default function AccessDenied() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="text-center max-w-md mx-auto">
        {/* Icône octogonale */}
        <div className="relative mx-auto mb-8 w-24 h-24">
          <div className="w-24 h-24 bg-gradient-to-r from-sky-500 to-blue-600 rounded-2xl rotate-45 shadow-lg"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <i className="fa-solid fa-x text-white text-[5rem]"></i>
          </div>
        </div>
        
        {/* Titre principal */}
        <h1 className="text-4xl font-bold text-gray-800 mb-4 tracking-tight">
          ACCÈS REFUSÉ
        </h1>
        
        {/* Message de description */}
        <p className="text-gray-600 text-lg mb-8 leading-relaxed">
          Vous n'avez pas accès à cette section. Choisissez un lien différent.
        </p>
        
        {/* Boutons d'action */}
        <div className="space-y-3">
          <button 
            onClick={() => window.history.back()}
            className="w-full bg-gradient-to-r from-sky-500 to-blue-600 hover:bg-gradient-to-r from-sky-500 to-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Retour à la page précédente
          </button>
          
          <button 
            onClick={() => window.location.href = '/'}
            className="w-full bg-white hover:bg-gray-50 text-gray-700 font-semibold py-3 px-6 rounded-lg border-2 border-gray-200 hover:border-gray-300 transition-all duration-300"
          >
            Retour à l'accueil
          </button>
        </div>
        
        {/* Code d'erreur */}
        <div className="mt-12 text-gray-400 text-sm">
          Erreur 403 - Accès non autorisé
        </div>
      </div>
    </div>
  );
}
