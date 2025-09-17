import React, { useState, useEffect } from 'react';

const ClientReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [replyText, setReplyText] = useState('');
  const [replyingTo, setReplyingTo] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState('all');

  // Données simulées (à remplacer par un appel API réel)
  useEffect(() => {
    const fetchReviews = async () => {
      try {
        // Simulation d'un appel API
        setTimeout(() => {
          const mockReviews = [
            {
              id: 1,
              companyId: 1,
              companyName: "Entreprise A",
              authorName: "Jean Dupont",
              authorEmail: "jean.dupont@email.com",
              rating: 5,
              comment: "Excellent service, je recommande vivement ! Le support client a été extrêmement réactif et professionnel.",
              sentiment: "positive",
              status: "approved",
              createdAt: "2023-10-15T14:30:00",
              read: true,
              response: null
            },
            {
              id: 2,
              companyId: 2,
              companyName: "Entreprise B",
              authorName: "Marie Martin",
              authorEmail: "marie.martin@email.com",
              rating: 3,
              comment: "Service correct mais pourrait être amélioré. Les délais de livraison étaient un peu longs.",
              sentiment: "neutral",
              status: "pending",
              createdAt: "2023-10-16T09:15:00",
              read: false,
              response: null
            },
            {
              id: 3,
              companyId: 1,
              companyName: "Entreprise A",
              authorName: "Pierre Leroy",
              authorEmail: "pierre.leroy@email.com",
              rating: 1,
              comment: "Très déçu par la qualité du service. Le produit reçu ne correspondait pas à la description.",
              sentiment: "negative",
              status: "approved",
              createdAt: "2023-10-17T16:45:00",
              read: false,
              response: "Nous sommes désolés pour cette mauvaise expérience. Pouvez-vous nous contacter directement à support@entreprisaa.com pour que nous puissions résoudre ce problème ?"
            },
            {
              id: 4,
              companyId: 3,
              companyName: "Entreprise C",
              authorName: "Sophie Lambert",
              authorEmail: "sophie.lambert@email.com",
              rating: 4,
              comment: "Globalement satisfaite, quelques petits points à améliorer mais dans l'ensemble bonne expérience.",
              sentiment: "positive",
              status: "rejected",
              createdAt: "2023-10-18T11:20:00",
              read: true,
              response: null
            }
          ];
          setReviews(mockReviews);
          setLoading(false);
        }, 1000);
      } catch (error) {
        console.error("Erreur lors du chargement des avis:", error);
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  // Obtenir la liste des entreprises uniques
  const companies = [...new Set(reviews.map(review => review.companyName))];

  // Filtrer les avis par statut et entreprise
  const filteredReviews = reviews.filter(review => {
    const statusMatch = selectedStatus === 'all' || review.status === selectedStatus;
    const companyMatch = selectedCompany === 'all' || review.companyName === selectedCompany;
    return statusMatch && companyMatch;
  });

  // Marquer un avis comme lu
  const markAsRead = (id) => {
    setReviews(reviews.map(review => 
      review.id === id ? { ...review, read: true } : review
    ));
    // Ici, vous ajouteriez l'appel API pour mettre à jour le statut "lu"
  };

  // Répondre à un avis
  const handleReply = (id) => {
    if (replyText.trim() === '') return;
    
    setReviews(reviews.map(review => 
      review.id === id ? { ...review, response: replyText } : review
    ));
    
    setReplyText('');
    setReplyingTo(null);
    // Ici, vous ajouteriez l'appel API pour enregistrer la réponse
  };

  // Obtenir la classe CSS en fonction du sentiment
  const getSentimentClass = (sentiment) => {
    switch (sentiment) {
      case 'positive': return 'bg-green-100 text-green-800';
      case 'negative': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // Obtenir la classe CSS en fonction du statut
  const getStatusClass = (status) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // Afficher les étoiles de notation
  const renderRatingStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span key={index} className={index < rating ? 'text-yellow-400' : 'text-gray-300'}>
        ★
      </span>
    ));
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Avis reçus</h1>
        <p className="text-gray-600 mt-2">Gérez les avis laissés sur vos entreprises</p>
        
        <div className="flex flex-col sm:flex-row gap-4 mt-6">
          <div className="w-full sm:w-auto">
            <label htmlFor="status-filter" className="block text-sm font-medium text-gray-700 mb-1">Filtrer par statut</label>
            <select 
              id="status-filter"
              value={selectedStatus} 
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 py-2 px-3 border"
            >
              <option value="all">Tous les statuts</option>
              <option value="pending">En attente</option>
              <option value="approved">Approuvés</option>
              <option value="rejected">Rejetés</option>
            </select>
          </div>
          
          <div className="w-full sm:w-auto">
            <label htmlFor="company-filter" className="block text-sm font-medium text-gray-700 mb-1">Filtrer par entreprise</label>
            <select 
              id="company-filter"
              value={selectedCompany} 
              onChange={(e) => setSelectedCompany(e.target.value)}
              className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 py-2 px-3 border"
            >
              <option value="all">Toutes les entreprises</option>
              {companies.map(company => (
                <option key={company} value={company}>{company}</option>
              ))}
            </select>
          </div>
        </div>
      </header>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        {filteredReviews.length === 0 ? (
          <div className="text-center py-12">
            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">Aucun avis</h3>
            <p className="mt-1 text-sm text-gray-500">Aucun avis ne correspond aux filtres sélectionnés.</p>
          </div>
        ) : (
          <ul className="divide-y divide-gray-200">
            {filteredReviews.map(review => (
              <li key={review.id} className={`p-6 ${!review.read ? 'bg-blue-50' : ''}`}>
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-medium text-gray-900">{review.companyName}</h3>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusClass(review.status)}`}>
                        {review.status === 'pending' && 'En attente'}
                        {review.status === 'approved' && 'Approuvé'}
                        {review.status === 'rejected' && 'Rejeté'}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex">
                        {renderRatingStars(review.rating)}
                      </div>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getSentimentClass(review.sentiment)}`}>
                        {review.sentiment === 'positive' && 'Positif'}
                        {review.sentiment === 'negative' && 'Négatif'}
                        {review.sentiment === 'neutral' && 'Neutre'}
                      </span>
                    </div>
                    
                    <div className="mt-2 flex flex-col sm:flex-row sm:items-center text-sm text-gray-500 gap-2">
                      <span className="font-medium">{review.authorName}</span>
                      {review.authorEmail && (
                        <span className="hidden sm:block">•</span>
                      )}
                      {review.authorEmail && (
                        <span>{review.authorEmail}</span>
                      )}
                      <span className="hidden sm:block">•</span>
                      <span>{new Date(review.createdAt).toLocaleDateString('fr-FR')}</span>
                    </div>
                    
                    <p className="mt-4 text-gray-700">{review.comment}</p>
                    
                    {review.response && (
                      <div className="mt-4 p-4 bg-gray-50 rounded-md border border-gray-200">
                        <h4 className="text-sm font-medium text-gray-900">Votre réponse</h4>
                        <p className="mt-2 text-gray-700">{review.response}</p>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    {!review.read && (
                      <button 
                        onClick={() => markAsRead(review.id)}
                        className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                      >
                        <svg className="-ml-0.5 mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        Marquer comme lu
                      </button>
                    )}
                    
                    {replyingTo === review.id ? (
                      <div className="mt-4 md:mt-0">
                        <textarea
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                          placeholder="Écrivez votre réponse ici..."
                          rows="3"
                          className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                        />
                        <div className="mt-2 flex justify-end gap-2">
                          <button 
                            onClick={() => setReplyingTo(null)}
                            className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                          >
                            Annuler
                          </button>
                          <button 
                            onClick={() => handleReply(review.id)}
                            className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                          >
                            Envoyer la réponse
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button 
                        onClick={() => {
                          setReplyingTo(review.id);
                          setReplyText('');
                        }}
                        className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={review.status === 'rejected'}
                      >
                        <svg className="-ml-1 mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M18 5v8a2 2 0 01-2 2h-5l-5 4v-4H4a2 2 0 01-2-2V5a2 2 0 012-2h12a2 2 0 012 2zM7 8H5v2h2V8zm2 0h2v2H9V8zm6 0h-2v2h2V8z" clipRule="evenodd" />
                        </svg>
                        Répondre
                      </button>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
      
      <div className="mt-8 bg-blue-50 rounded-lg p-4 border border-blue-200">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-blue-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-blue-800">Informations</h3>
            <div className="mt-2 text-sm text-blue-700">
              <p>• Les avis en attente nécessitent votre approbation ou rejet</p>
              <p>• Vous pouvez répondre aux avis approuvés pour engager la conversation</p>
              <p>• Les avis rejetés ne sont pas visibles publiquement</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientReviews;