import React, { useState, useEffect } from 'react';

const ReviewManagement = () => {
  const [reviews, setReviews] = useState([]);
  const [filteredReviews, setFilteredReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [ratingFilter, setRatingFilter] = useState('all');
  const [sentimentFilter, setSentimentFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [viewingReview, setViewingReview] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'cards'
  const [currentPage, setCurrentPage] = useState(1);
  const reviewsPerPage = 6;

  // Simuler la récupération des données depuis l'API
  useEffect(() => {
    const fetchReviews = async () => {
      setLoading(true);
      
      // Simulation de données basées sur le schéma fourni
      setTimeout(() => {
        const mockReviews = [
          {
            id: 1,
            company: {
              id: 1,
              name: 'TechCorp Solutions'
            },
            author_name: 'Jean Dupont',
            author_email: 'jean.dupont@example.com',
            rating: 5,
            comment: 'Excellent service ! Le support technique est très réactif et compétent. Je recommande vivement cette entreprise.',
            sentiment: 'positive',
            status: 'approved',
            created_at: '2023-10-15T14:30:00',
            deleted_at: null
          },
          {
            id: 2,
            company: {
              id: 2,
              name: 'Restaurant Le Gourmet'
            },
            author_name: 'Marie Lambert',
            author_email: 'marie.lambert@example.com',
            rating: 4,
            comment: 'Très bon restaurant, ambiance chaleureuse et plats délicieux. Le service était un peu lent mais globalement une bonne expérience.',
            sentiment: 'positive',
            status: 'approved',
            created_at: '2023-10-14T12:15:00',
            deleted_at: null
          },
          {
            id: 3,
            company: {
              id: 3,
              name: 'Design Studio'
            },
            author_name: 'Pierre Martin',
            author_email: 'pierre.martin@example.com',
            rating: 2,
            comment: 'Déçu par la qualité du travail. Les délais n\'ont pas été respectés et le résultat final ne correspondait pas à nos attentes.',
            sentiment: 'negative',
            status: 'rejected',
            created_at: '2023-10-13T16:45:00',
            deleted_at: null
          },
          {
            id: 4,
            company: {
              id: 4,
              name: 'Consulting Plus'
            },
            author_name: 'Sophie Leroux',
            author_email: 'sophie.leroux@example.com',
            rating: 5,
            comment: 'Un consulting de grande qualité. Leur expertise nous a vraiment aidés à transformer notre business.',
            sentiment: 'positive',
            status: 'approved',
            created_at: '2023-10-12T09:20:00',
            deleted_at: null
          },
          {
            id: 5,
            company: {
              id: 5,
              name: 'Marketing Pro'
            },
            author_name: 'Thomas Bernard',
            author_email: 'thomas.bernard@example.com',
            rating: 3,
            comment: 'Des résultats mitigés. Certaines campagnes ont bien fonctionné, d\'autres moins. Le rapport qualité-prix est correct.',
            sentiment: 'neutral',
            status: 'pending',
            created_at: '2023-10-11T11:30:00',
            deleted_at: null
          },
          {
            id: 6,
            company: {
              id: 6,
              name: 'Tech Solutions'
            },
            author_name: 'Élodie Petit',
            author_email: 'elodie.petit@example.com',
            rating: 1,
            comment: 'Très mauvaise expérience. Le produit ne fonctionnait pas comme promis et le support client était inexistant.',
            sentiment: 'negative',
            status: 'pending',
            created_at: '2023-10-10T14:10:00',
            deleted_at: null
          },
          {
            id: 7,
            company: {
              id: 1,
              name: 'TechCorp Solutions'
            },
            author_name: 'Marc Dubois',
            author_email: 'marc.dubois@example.com',
            rating: 5,
            comment: 'Incroyable ! Leur solution a révolutionné notre façon de travailler. Interface intuitive et fonctionnalités puissantes.',
            sentiment: 'positive',
            status: 'approved',
            created_at: '2023-10-09T10:45:00',
            deleted_at: null
          },
          {
            id: 8,
            company: {
              id: 2,
              name: 'Restaurant Le Gourmet'
            },
            author_name: 'Céline Moreau',
            author_email: 'celine.moreau@example.com',
            rating: 4,
            comment: 'Cadre agréable et cuisine raffinée. Le chef propose des plats créatifs avec des produits de qualité.',
            sentiment: 'positive',
            status: 'approved',
            created_at: '2023-10-08T19:30:00',
            deleted_at: null
          },
          {
            id: 9,
            company: {
              id: 3,
              name: 'Design Studio'
            },
            author_name: 'Antoine Leroy',
            author_email: 'antoine.leroy@example.com',
            rating: 5,
            comment: 'Un travail exceptionnel ! Notre nouvelle identité visuelle est parfaitement alignée avec nos valeurs et attire beaucoup de compliments.',
            sentiment: 'positive',
            status: 'pending',
            created_at: '2023-10-07T15:20:00',
            deleted_at: null
          },
          {
            id: 10,
            company: {
              id: 4,
              name: 'Consulting Plus'
            },
            author_name: 'Julie Martinez',
            author_email: 'julie.martinez@example.com',
            rating: 2,
            comment: 'Consultants peu investis et recommandations peu adaptées à notre secteur. Déçu par la prestation.',
            sentiment: 'negative',
            status: 'rejected',
            created_at: '2023-10-06T13:15:00',
            deleted_at: null
          },
          {
            id: 11,
            company: {
              id: 5,
              name: 'Marketing Pro'
            },
            author_name: 'David Garcia',
            author_email: 'david.garcia@example.com',
            rating: 4,
            comment: 'Bonne agence avec une approche data-driven. Les campagnes ont généré un bon ROI même si certains canels étaient moins performants.',
            sentiment: 'positive',
            status: 'approved',
            created_at: '2023-10-05T16:40:00',
            deleted_at: null
          },
          {
            id: 12,
            company: {
              id: 6,
              name: 'Tech Solutions'
            },
            author_name: 'Laura Robert',
            author_email: 'laura.robert@example.com',
            rating: 3,
            comment: 'Solution technique correcte mais l\'implémentation a pris plus de temps que prévu. Support technique réactif cependant.',
            sentiment: 'neutral',
            status: 'pending',
            created_at: '2023-10-04T11:25:00',
            deleted_at: null
          }
        ];
        
        setReviews(mockReviews);
        setFilteredReviews(mockReviews);
        setLoading(false);
      }, 1000);
    };

    fetchReviews();
  }, []);

  // Filtrer les avis en fonction des critères
  useEffect(() => {
    let result = reviews;
    
    // Filtre par statut
    if (statusFilter !== 'all') {
      result = result.filter(review => review.status === statusFilter);
    }
    
    // Filtre par note
    if (ratingFilter !== 'all') {
      result = result.filter(review => review.rating === parseInt(ratingFilter));
    }
    
    // Filtre par sentiment
    if (sentimentFilter !== 'all') {
      result = result.filter(review => review.sentiment === sentimentFilter);
    }
    
    // Filtre par recherche
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(review => 
        review.author_name.toLowerCase().includes(term) || 
        review.company.name.toLowerCase().includes(term) ||
        review.comment.toLowerCase().includes(term)
      );
    }
    
    setFilteredReviews(result);
    setCurrentPage(1); // Reset à la première page lors du filtrage
  }, [reviews, statusFilter, ratingFilter, sentimentFilter, searchTerm]);

  // Pagination
  const indexOfLastReview = currentPage * reviewsPerPage;
  const indexOfFirstReview = indexOfLastReview - reviewsPerPage;
  const currentReviews = filteredReviews.slice(indexOfFirstReview, indexOfLastReview);
  const totalPages = Math.ceil(filteredReviews.length / reviewsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // Formater la date
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  // Obtenir la classe CSS pour le statut
  const getStatusClass = (status) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // Obtenir la classe CSS pour le sentiment
  const getSentimentClass = (sentiment) => {
    switch (sentiment) {
      case 'positive': return 'bg-green-100 text-green-800';
      case 'negative': return 'bg-red-100 text-red-800';
      case 'neutral': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // Obtenir l'icône pour le statut
  const getStatusIcon = (status) => {
    switch (status) {
      case 'approved': return 'fa-check-circle';
      case 'rejected': return 'fa-times-circle';
      case 'pending': return 'fa-clock';
      default: return 'fa-question-circle';
    }
  };

  // Obtenir l'icône pour le sentiment
  const getSentimentIcon = (sentiment) => {
    switch (sentiment) {
      case 'positive': return 'fa-smile';
      case 'negative': return 'fa-frown';
      case 'neutral': return 'fa-meh';
      default: return 'fa-question-circle';
    }
  };

  // Traduire le statut
  const translateStatus = (status) => {
    switch (status) {
      case 'approved': return 'Approuvé';
      case 'rejected': return 'Rejeté';
      case 'pending': return 'En attente';
      default: return status;
    }
  };

  // Traduire le sentiment
  const translateSentiment = (sentiment) => {
    switch (sentiment) {
      case 'positive': return 'Positif';
      case 'negative': return 'Négatif';
      case 'neutral': return 'Neutre';
      default: return sentiment;
    }
  };

  // Afficher les étoiles de notation
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <i
        key={i}
        className={`fas fa-star ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
      ></i>
    ));
  };

  // Ouvrir la modal de visualisation
  const handleView = (review) => {
    setViewingReview(review);
    setShowViewModal(true);
  };

  // Approuver un avis
  const handleApprove = (reviewId) => {
    setReviews(reviews.map(review => 
      review.id === reviewId ? { ...review, status: 'approved' } : review
    ));
  };

  // Rejeter un avis
  const handleReject = (reviewId) => {
    setReviews(reviews.map(review => 
      review.id === reviewId ? { ...review, status: 'rejected' } : review
    ));
  };

  // Supprimer un avis (soft delete)
  const handleDelete = (reviewId) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet avis ?')) {
      setReviews(reviews.map(review => 
        review.id === reviewId ? { ...review, deleted_at: new Date().toISOString() } : review
      ));
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement des avis...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* En-tête */}
      <div className="mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Gestion des Avis</h1>
            <p className="text-gray-600">Modérez les avis laissés par les utilisateurs</p>
          </div>
          <div className="mt-4 lg:mt-0 flex gap-2">
            <button
              className={`px-4 py-2 rounded-lg transition-colors flex items-center ${viewMode === 'table' ? 'bg-blue-600 text-white shadow-md' : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              onClick={() => setViewMode('table')}
            >
              <i className="fas fa-table mr-2"></i>Tableau
            </button>
            <button
              className={`px-4 py-2 rounded-lg transition-colors flex items-center ${viewMode === 'cards' ? 'bg-blue-600 text-white shadow-md' : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              onClick={() => setViewMode('cards')}
            >
              <i className="fas fa-th-large mr-2"></i>Cartes
            </button>
          </div>
        </div>
      </div>

      {/* Filtres et recherche */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Rechercher</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i className="fas fa-search text-gray-400"></i>
              </div>
              <input
                type="text"
                placeholder="Auteur, entreprise ou commentaire"
                className="w-full pl-10 p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Statut</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i className="fas fa-circle-notch text-gray-400"></i>
              </div>
              <select
                className="w-full pl-10 p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">Tous les statuts</option>
                <option value="pending">En attente</option>
                <option value="approved">Approuvé</option>
                <option value="rejected">Rejeté</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Note</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i className="fas fa-star text-gray-400"></i>
              </div>
              <select
                className="w-full pl-10 p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={ratingFilter}
                onChange={(e) => setRatingFilter(e.target.value)}
              >
                <option value="all">Toutes les notes</option>
                <option value="5">5 étoiles</option>
                <option value="4">4 étoiles</option>
                <option value="3">3 étoiles</option>
                <option value="2">2 étoiles</option>
                <option value="1">1 étoile</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Sentiment</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i className="fas fa-smile text-gray-400"></i>
              </div>
              <select
                className="w-full pl-10 p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={sentimentFilter}
                onChange={(e) => setSentimentFilter(e.target.value)}
              >
                <option value="all">Tous les sentiments</option>
                <option value="positive">Positif</option>
                <option value="neutral">Neutre</option>
                <option value="negative">Négatif</option>
              </select>
            </div>
          </div>
        </div>
        <div className="mt-4 flex justify-end">
          <button
            className="bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors flex items-center"
            onClick={() => {
              setStatusFilter('all');
              setRatingFilter('all');
              setSentimentFilter('all');
              setSearchTerm('');
            }}
          >
            <i className="fas fa-redo mr-2"></i>Réinitialiser
          </button>
        </div>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-6">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
          <div className="text-2xl font-bold text-gray-900">{reviews.length}</div>
          <div className="text-sm text-gray-500 mt-1">Total avis</div>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
          <div className="text-2xl font-bold text-gray-900">{reviews.filter(r => r.status === 'pending').length}</div>
          <div className="text-sm text-gray-500 mt-1">En attente</div>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
          <div className="text-2xl font-bold text-gray-900">{reviews.filter(r => r.status === 'approved').length}</div>
          <div className="text-sm text-gray-500 mt-1">Approuvés</div>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
          <div className="text-2xl font-bold text-gray-900">{reviews.filter(r => r.status === 'rejected').length}</div>
          <div className="text-sm text-gray-500 mt-1">Rejetés</div>
        </div>
      </div>

      {/* Résultats et pagination top */}
      <div className="mb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div className="text-sm text-gray-500">
          {filteredReviews.length} {filteredReviews.length === 1 ? 'avis trouvé' : 'avis trouvés'}
        </div>
        
        {filteredReviews.length > reviewsPerPage && (
          <div className="flex items-center">
            <button
              onClick={() => paginate(currentPage - 1)}
              disabled={currentPage === 1}
              className={`p-2 rounded-lg mr-2 ${currentPage === 1 ? 'text-gray-400 cursor-not-allowed' : 'text-gray-700 hover:bg-gray-100'}`}
            >
              <i className="fas fa-chevron-left"></i>
            </button>
            
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(number => (
              <button
                key={number}
                onClick={() => paginate(number)}
                className={`w-8 h-8 flex items-center justify-center rounded-lg mx-1 ${currentPage === number ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'}`}
              >
                {number}
              </button>
            ))}
            
            <button
              onClick={() => paginate(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`p-2 rounded-lg ml-2 ${currentPage === totalPages ? 'text-gray-400 cursor-not-allowed' : 'text-gray-700 hover:bg-gray-100'}`}
            >
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>
        )}
      </div>

      {/* Affichage tableau ou cartes */}
      {viewMode === 'table' ? (
        /* Tableau des avis */
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-6">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Auteur & Entreprise
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Note
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Commentaire
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Sentiment
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Statut
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {currentReviews.length > 0 ? (
                  currentReviews.map((review) => (
                    <tr key={review.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold shadow-sm">
                            {review.author_name.charAt(0)}
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{review.author_name}</div>
                            <div className="text-sm text-gray-500">{review.company.name}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center text-yellow-400">
                          {renderStars(review.rating)}
                          <span className="ml-2 text-sm text-gray-600">({review.rating}/5)</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900 line-clamp-2">{review.comment}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getSentimentClass(review.sentiment)}`}>
                          <i className={`fas ${getSentimentIcon(review.sentiment)} mr-1`}></i> {translateSentiment(review.sentiment)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClass(review.status)}`}>
                          <i className={`fas ${getStatusIcon(review.status)} mr-1`}></i> {translateStatus(review.status)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {formatDate(review.created_at)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex justify-end space-x-2">
                          <button
                            onClick={() => handleView(review)}
                            className="text-blue-600 hover:text-blue-900 p-2 rounded-full hover:bg-blue-50 transition-colors"
                            title="Voir détails"
                          >
                            <i className="fas fa-eye w-4 h-4"></i>
                          </button>
                          {review.status !== 'approved' && (
                            <button
                              onClick={() => handleApprove(review.id)}
                              className="text-green-600 hover:text-green-900 p-2 rounded-full hover:bg-green-50 transition-colors"
                              title="Approuver"
                            >
                              <i className="fas fa-check w-4 h-4"></i>
                            </button>
                          )}
                          {review.status !== 'rejected' && (
                            <button
                              onClick={() => handleReject(review.id)}
                              className="text-red-600 hover:text-red-900 p-2 rounded-full hover:bg-red-50 transition-colors"
                              title="Rejeter"
                            >
                              <i className="fas fa-times w-4 h-4"></i>
                            </button>
                          )}
                          <button
                            onClick={() => handleDelete(review.id)}
                            className="text-gray-600 hover:text-gray-900 p-2 rounded-full hover:bg-gray-50 transition-colors"
                            title="Supprimer"
                          >
                            <i className="fas fa-trash w-4 h-4"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="px-6 py-8 text-center">
                      <i className="fas fa-comments text-4xl text-gray-300 mb-3"></i>
                      <div className="text-gray-500">Aucun avis trouvé</div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Affichage en cartes */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          {currentReviews.length > 0 ? (
            currentReviews.map((review) => (
              <div key={review.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-12 w-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-sm">
                      {review.author_name.charAt(0)}
                    </div>
                    <div className="ml-4">
                      <div className="text-lg font-medium text-gray-900">{review.author_name}</div>
                      <div className="text-sm text-gray-500">{review.company.name}</div>
                    </div>
                  </div>
                  <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClass(review.status)}`}>
                    <i className={`fas ${getStatusIcon(review.status)} mr-1`}></i> {translateStatus(review.status)}
                  </span>
                </div>
                
                <div className="mb-4 flex items-center text-yellow-400">
                  {renderStars(review.rating)}
                  <span className="ml-2 text-sm text-gray-600">({review.rating}/5)</span>
                </div>
                
                <div className="mb-4">
                  <div className="text-xs text-gray-500 mb-1 flex items-center">
                    <i className="fas fa-comment text-gray-400 mr-2"></i>
                    Commentaire
                  </div>
                  <div className="text-sm text-gray-900 line-clamp-3">{review.comment}</div>
                </div>
                
                <div className="mb-5 flex justify-between">
                  <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getSentimentClass(review.sentiment)}`}>
                    <i className={`fas ${getSentimentIcon(review.sentiment)} mr-1`}></i> {translateSentiment(review.sentiment)}
                  </span>
                  <div className="text-xs text-gray-500">
                    {formatDate(review.created_at)}
                  </div>
                </div>
                
                <div className="flex justify-between border-t border-gray-100 pt-4">
                  <button
                    onClick={() => handleView(review)}
                    className="text-blue-600 hover:text-blue-900 px-3 py-1 rounded-lg hover:bg-blue-50 transition-colors flex items-center"
                    title="Voir détails"
                  >
                    <i className="fas fa-eye mr-1"></i> Détails
                  </button>
                  {review.status !== 'approved' && (
                    <button
                      onClick={() => handleApprove(review.id)}
                      className="text-green-600 hover:text-green-900 px-3 py-1 rounded-lg hover:bg-green-50 transition-colors flex items-center"
                      title="Approuver"
                    >
                      <i className="fas fa-check mr-1"></i> Approuver
                    </button>
                  )}
                  {review.status !== 'rejected' && (
                    <button
                      onClick={() => handleReject(review.id)}
                      className="text-red-600 hover:text-red-900 px-3 py-1 rounded-lg hover:bg-red-50 transition-colors flex items-center"
                      title="Rejeter"
                    >
                      <i className="fas fa-times mr-1"></i> Rejeter
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(review.id)}
                    className="text-gray-600 hover:text-gray-900 px-3 py-1 rounded-lg hover:bg-gray-50 transition-colors flex items-center"
                    title="Supprimer"
                  >
                    <i className="fas fa-trash mr-1"></i> Supprimer
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
              <i className="fas fa-comments text-4xl text-gray-300 mb-3"></i>
              <div className="text-gray-500">Aucun avis trouvé</div>
            </div>
          )}
        </div>
      )}

      {/* Pagination bottom */}
      {filteredReviews.length > reviewsPerPage && (
        <div className="flex justify-center mt-6">
          <nav className="flex items-center bg-white rounded-xl shadow-sm border border-gray-100 px-4 py-2">
            <button
              onClick={() => paginate(currentPage - 1)}
              disabled={currentPage === 1}
              className={`p-2 rounded-lg mr-1 ${currentPage === 1 ? 'text-gray-400 cursor-not-allowed' : 'text-gray-700 hover:bg-gray-100'}`}
            >
              <i className="fas fa-chevron-left"></i>
            </button>
            
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(number => (
              <button
                key={number}
                onClick={() => paginate(number)}
                className={`w-8 h-8 flex items-center justify-center rounded-lg mx-1 ${currentPage === number ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'}`}
              >
                {number}
              </button>
            ))}
            
            <button
              onClick={() => paginate(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`p-2 rounded-lg ml-1 ${currentPage === totalPages ? 'text-gray-400 cursor-not-allowed' : 'text-gray-700 hover:bg-gray-100'}`}
            >
              <i className="fas fa-chevron-right"></i>
            </button>
          </nav>
        </div>
      )}

      {/* Modal de visualisation */}
      {showViewModal && viewingReview && (
        <ViewReviewModal
          review={viewingReview}
          onClose={() => {
            setShowViewModal(false);
            setViewingReview(null);
          }}
        />
      )}
    </div>
  );
};

// Composant Modal pour la visualisation d'avis
const ViewReviewModal = ({ review, onClose }) => {
  // Afficher les étoiles de notation
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <i
        key={i}
        className={`fas fa-star text-2xl ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
      ></i>
    ));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-900">Détails de l'avis</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-500 p-1 rounded-full hover:bg-gray-100">
            <i className="fas fa-times"></i>
          </button>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Informations générales</h3>
              
              <div className="mb-4">
                <div className="text-sm text-gray-500 mb-1">Auteur</div>
                <div className="text-sm font-medium text-gray-900">{review.author_name}</div>
                {review.author_email && (
                  <div className="text-sm text-gray-600">{review.author_email}</div>
                )}
              </div>
              
              <div className="mb-4">
                <div className="text-sm text-gray-500 mb-1">Entreprise</div>
                <div className="text-sm font-medium text-gray-900">{review.company.name}</div>
              </div>
              
              <div className="mb-4">
                <div className="text-sm text-gray-500 mb-1">Date de publication</div>
                <div className="text-sm font-medium text-gray-900">
                  {new Date(review.created_at).toLocaleDateString('fr-FR', {
                    day: '2-digit',
                    month: 'long',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Évaluation</h3>
              
              <div className="mb-4">
                <div className="text-sm text-gray-500 mb-2">Note</div>
                <div className="flex items-center">
                  {renderStars(review.rating)}
                  <span className="ml-2 text-lg font-medium text-gray-900">({review.rating}/5)</span>
                </div>
              </div>
              
              <div className="mb-4">
                <div className="text-sm text-gray-500 mb-1">Sentiment</div>
                <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${review.sentiment === 'positive' ? 'bg-green-100 text-green-800' : review.sentiment === 'negative' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'}`}>
                  <i className={`fas ${review.sentiment === 'positive' ? 'fa-smile' : review.sentiment === 'negative' ? 'fa-frown' : 'fa-meh'} mr-1`}></i> 
                  {review.sentiment === 'positive' ? 'Positif' : review.sentiment === 'negative' ? 'Négatif' : 'Neutre'}
                </span>
              </div>
              
              <div className="mb-4">
                <div className="text-sm text-gray-500 mb-1">Statut</div>
                <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${review.status === 'approved' ? 'bg-green-100 text-green-800' : review.status === 'rejected' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}`}>
                  <i className={`fas ${review.status === 'approved' ? 'fa-check-circle' : review.status === 'rejected' ? 'fa-times-circle' : 'fa-clock'} mr-1`}></i> 
                  {review.status === 'approved' ? 'Approuvé' : review.status === 'rejected' ? 'Rejeté' : 'En attente'}
                </span>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Commentaire</h3>
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="text-sm text-gray-900 whitespace-pre-line">{review.comment}</div>
            </div>
          </div>
        </div>
        <div className="p-6 border-t border-gray-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReviewManagement;