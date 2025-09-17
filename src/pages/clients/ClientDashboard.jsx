import React, { useState, useEffect } from 'react';

const ClientDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Données de démonstration pour le client
  const mockClientData = {
    user: {
      id: 2,
      name: 'Marie Lambert',
      email: 'marie.lambert@example.com',
      role: 'client',
      status: 'active'
    },
    companies: [
      {
        id: 1,
        name: 'TechCorp Solutions',
        sector: 'Technologie',
        total_reviews: 45,
        average_rating: 4.9,
        reviews: [
          {
            id: 1,
            author_name: 'Jean Dupont',
            rating: 5,
            comment: 'Excellent service ! Le support technique est très réactif et compétent.',
            sentiment: 'positive',
            status: 'approved',
            created_at: '2023-10-15T14:30:00'
          },
          {
            id: 2,
            author_name: 'Sophie Martin',
            rating: 4,
            comment: 'Très bon produit, mais le délai de livraison était un peu long.',
            sentiment: 'positive',
            status: 'approved',
            created_at: '2023-10-14T11:20:00'
          }
        ]
      },
      {
        id: 2,
        name: 'Restaurant Le Gourmet',
        sector: 'Restauration',
        total_reviews: 28,
        average_rating: 4.7,
        reviews: [
          {
            id: 3,
            author_name: 'Pierre Dubois',
            rating: 5,
            comment: 'Cuisine exceptionnelle et service impeccable !',
            sentiment: 'positive',
            status: 'approved',
            created_at: '2023-10-13T19:45:00'
          }
        ]
      }
    ],
    subscription: {
      id: 1,
      plan: 'pro',
      status: 'active',
      start_date: '2023-09-01',
      end_date: '2024-09-01',
      price: 299.00,
      currency: 'EUR'
    },
    recentPayment: {
      id: 1,
      amount: 299.00,
      currency: 'EUR',
      status: 'success',
      paid_at: '2023-09-01T10:30:00',
      transaction_id: 'ch_1J8ZQ72eZvKYlo2C0ZJZ1ZvK'
    },
    activities: [
      {
        id: 1,
        action: 'review_received',
        description: 'Nouvel avis reçu pour TechCorp Solutions',
        company_name: 'TechCorp Solutions',
        created_at: '2023-10-15T14:30:00'
      },
      {
        id: 2,
        action: 'subscription_renewed',
        description: 'Abonnement Pro renouvelé',
        company_name: null,
        created_at: '2023-10-01T09:15:00'
      },
      {
        id: 3,
        action: 'company_updated',
        description: 'Informations de Restaurant Le Gourmet mises à jour',
        company_name: 'Restaurant Le Gourmet',
        created_at: '2023-09-28T16:20:00'
      }
    ],
    stats: {
      total_reviews: 73,
      average_rating: 4.8,
      pending_reviews: 3,
      total_companies: 2
    }
  };

  // Simuler la récupération des données
  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      setTimeout(() => {
        setDashboardData(mockClientData);
        setLoading(false);
      }, 1000);
    };

    fetchDashboardData();
  }, []);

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

  // Afficher les étoiles de notation
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <i
        key={i}
        className={`fas fa-star ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
      ></i>
    ));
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

  // Obtenir l'icône pour le type d'action
  const getActionIcon = (action) => {
    switch (action) {
      case 'review_received': return 'fa-star';
      case 'subscription_renewed': return 'fa-certificate';
      case 'company_updated': return 'fa-building';
      default: return 'fa-bell';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement du tableau de bord...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* En-tête */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Tableau de Bord</h1>
        <p className="text-gray-600">Bienvenue, {dashboardData.user.name}</p>
      </div>

      {/* Cartes de statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-50 rounded-xl">
              <i className="fas fa-star text-blue-600 text-2xl"></i>
            </div>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">Total des avis</p>
            <h2 className="text-3xl font-bold text-gray-900">{dashboardData.stats.total_reviews}</h2>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green-50 rounded-xl">
              <i className="fas fa-chart-line text-green-600 text-2xl"></i>
            </div>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">Moyenne des notes</p>
            <h2 className="text-3xl font-bold text-gray-900">{dashboardData.stats.average_rating}/5</h2>
            <div className="flex items-center mt-1">
              {renderStars(Math.round(dashboardData.stats.average_rating))}
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-yellow-50 rounded-xl">
              <i className="fas fa-clock text-yellow-600 text-2xl"></i>
            </div>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">Avis en attente</p>
            <h2 className="text-3xl font-bold text-gray-900">{dashboardData.stats.pending_reviews}</h2>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-purple-50 rounded-xl">
              <i className="fas fa-building text-purple-600 text-2xl"></i>
            </div>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">Entreprises</p>
            <h2 className="text-3xl font-bold text-gray-900">{dashboardData.stats.total_companies}</h2>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Avis récents */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Avis Récents</h2>
          <div className="space-y-4">
            {dashboardData.companies.flatMap(company => 
              company.reviews.slice(0, 3).map((review) => (
                <div key={review.id} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="font-medium text-gray-900">{review.author_name}</div>
                      <div className="text-sm text-gray-500">{company.name}</div>
                    </div>
                    <div className="flex items-center">
                      {renderStars(review.rating)}
                      <span className="ml-2 text-sm text-gray-600">({review.rating}/5)</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-700 mb-2 line-clamp-2">{review.comment}</p>
                  <div className="flex items-center justify-between">
                    <span className={`px-2 py-1 text-xs rounded-full ${getSentimentClass(review.sentiment)}`}>
                      {review.sentiment === 'positive' ? 'Positif' : review.sentiment === 'negative' ? 'Négatif' : 'Neutre'}
                    </span>
                    <span className="text-xs text-gray-500">{formatDate(review.created_at)}</span>
                  </div>
                </div>
              ))
            )}
          </div>
          <div className="mt-6 text-center">
            <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
              Voir tous les avis <i className="fas fa-arrow-right ml-1"></i>
            </button>
          </div>
        </div>

        {/* Statut d'abonnement et paiement */}
        <div className="space-y-6">
          {/* Statut d'abonnement */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Votre Abonnement</h2>
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-lg font-bold text-gray-900 capitalize">{dashboardData.subscription.plan}</div>
                <div className="text-sm text-gray-500">
                  {dashboardData.subscription.plan === 'free' ? 'Gratuit' : `€${dashboardData.subscription.price}/mois`}
                </div>
              </div>
              <span className={`px-3 py-1 text-sm rounded-full ${
                dashboardData.subscription.status === 'active' 
                  ? 'bg-green-100 text-green-800' 
                  : dashboardData.subscription.status === 'expired'
                  ? 'bg-yellow-100 text-yellow-800'
                  : 'bg-red-100 text-red-800'
              }`}>
                {dashboardData.subscription.status === 'active' ? 'Actif' : 'Expiré'}
              </span>
            </div>
            
            <div className="mb-4">
              <div className="text-sm text-gray-500 mb-1">Période</div>
              <div className="text-sm text-gray-900">
                Du {new Date(dashboardData.subscription.start_date).toLocaleDateString('fr-FR')} 
                {' '}au {dashboardData.subscription.end_date ? new Date(dashboardData.subscription.end_date).toLocaleDateString('fr-FR') : 'Illimité'}
              </div>
            </div>

            <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
              {dashboardData.subscription.plan === 'free' ? 'Passer à Pro' : 'Gérer l\'abonnement'}
            </button>
          </div>

          {/* Dernier paiement */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Dernier Paiement</h2>
            {dashboardData.recentPayment ? (
              <>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-lg font-bold text-gray-900">
                      €{dashboardData.recentPayment.amount}
                    </div>
                    <div className="text-sm text-gray-500">
                      {new Date(dashboardData.recentPayment.paid_at).toLocaleDateString('fr-FR')}
                    </div>
                  </div>
                  <span className={`px-3 py-1 text-sm rounded-full ${
                    dashboardData.recentPayment.status === 'success' 
                      ? 'bg-green-100 text-green-800' 
                      : dashboardData.recentPayment.status === 'pending'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {dashboardData.recentPayment.status === 'success' ? 'Réussi' : 'En attente'}
                  </span>
                </div>
                
                <div className="mb-4">
                  <div className="text-sm text-gray-500 mb-1">Référence</div>
                  <div className="text-sm font-mono text-gray-900 truncate">
                    {dashboardData.recentPayment.transaction_id}
                  </div>
                </div>

                <button className="w-full border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors">
                  Voir tous les paiements
                </button>
              </>
            ) : (
              <div className="text-center py-8">
                <i className="fas fa-receipt text-4xl text-gray-300 mb-3"></i>
                <p className="text-gray-500">Aucun paiement récent</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Activité récente */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Activité Récente</h2>
        <div className="space-y-4">
          {dashboardData.activities.map((activity) => (
            <div key={activity.id} className="flex items-start p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="flex-shrink-0 p-2 bg-blue-100 rounded-lg text-blue-600 mt-1">
                <i className={`fas ${getActionIcon(activity.action)}`}></i>
              </div>
              <div className="ml-4 flex-1">
                <div className="text-sm font-medium text-gray-900">{activity.description}</div>
                {activity.company_name && (
                  <div className="text-sm text-gray-500 mt-1">Entreprise: {activity.company_name}</div>
                )}
                <div className="text-xs text-gray-500 mt-2">{formatDate(activity.created_at)}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 text-center">
          <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
            Voir toute l'activité <i className="fas fa-arrow-right ml-1"></i>
          </button>
        </div>
      </div>

      {/* Entreprises */}
      <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Vos Entreprises</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {dashboardData.companies.map((company) => (
            <div key={company.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">{company.name}</h3>
                <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                  {company.sector}
                </span>
              </div>
              
              <div className="mb-4">
                <div className="flex items-center mb-2">
                  {renderStars(Math.round(company.average_rating))}
                  <span className="ml-2 text-sm text-gray-600">({company.average_rating}/5)</span>
                </div>
                <div className="text-sm text-gray-500">{company.total_reviews} avis</div>
              </div>

              <div className="flex space-x-3">
                <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-sm">
                  <i className="fas fa-chart-bar mr-2"></i>Statistiques
                </button>
                <button className="flex-1 border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                  <i className="fas fa-edit mr-2"></i>Modifier
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-6 text-center">
          <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
            <i className="fas fa-plus-circle mr-2"></i>Ajouter une entreprise
          </button>
        </div>
      </div>
    </div>
  );
};

export default ClientDashboard;