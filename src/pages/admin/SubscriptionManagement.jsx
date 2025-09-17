import React, { useState, useEffect } from 'react';

const SubscriptionManagement = () => {
  const [subscriptions, setSubscriptions] = useState([]);
  const [filteredSubscriptions, setFilteredSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [planFilter, setPlanFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [editingSubscription, setEditingSubscription] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'cards'
  const [currentPage, setCurrentPage] = useState(1);
  const subscriptionsPerPage = 6;

  // Simuler la récupération des données depuis l'API
  useEffect(() => {
    const fetchSubscriptions = async () => {
      setLoading(true);
      
      // Simulation de données basées sur le schéma fourni
      setTimeout(() => {
        const mockSubscriptions = [
          {
            id: 1,
            user: {
              id: 2,
              name: 'Marie Lambert',
              email: 'marie.lambert@example.com',
              company: {
                id: 1,
                name: 'TechCorp Solutions'
              }
            },
            plan: 'pro',
            status: 'active',
            start_date: '2023-09-01',
            end_date: '2024-09-01',
            created_at: '2023-09-01T10:15:00',
            deleted_at: null,
            payment: {
              amount: 299.00,
              currency: 'EUR',
              status: 'success',
              paid_at: '2023-09-01T10:30:00'
            }
          },
          {
            id: 2,
            user: {
              id: 3,
              name: 'Pierre Martin',
              email: 'pierre.martin@example.com',
              company: {
                id: 2,
                name: 'Restaurant Le Gourmet'
              }
            },
            plan: 'enterprise',
            status: 'active',
            start_date: '2023-08-15',
            end_date: '2024-08-15',
            created_at: '2023-08-15T14:20:00',
            deleted_at: null,
            payment: {
              amount: 899.00,
              currency: 'EUR',
              status: 'success',
              paid_at: '2023-08-15T14:35:00'
            }
          },
          {
            id: 3,
            user: {
              id: 6,
              name: 'Élodie Petit',
              email: 'elodie.petit@example.com',
              company: {
                id: 3,
                name: 'Design Studio'
              }
            },
            plan: 'pro',
            status: 'expired',
            start_date: '2023-06-01',
            end_date: '2023-09-01',
            created_at: '2023-06-01T09:30:00',
            deleted_at: null,
            payment: {
              amount: 299.00,
              currency: 'EUR',
              status: 'success',
              paid_at: '2023-06-01T09:45:00'
            }
          },
          {
            id: 4,
            user: {
              id: 7,
              name: 'Marc Dubois',
              email: 'marc.dubois@example.com',
              company: {
                id: 4,
                name: 'Consulting Plus'
              }
            },
            plan: 'enterprise',
            status: 'canceled',
            start_date: '2023-07-10',
            end_date: '2024-07-10',
            created_at: '2023-07-10T11:20:00',
            deleted_at: '2023-08-05T16:40:00',
            payment: {
              amount: 899.00,
              currency: 'EUR',
              status: 'refunded',
              paid_at: '2023-07-10T11:35:00'
            }
          },
          {
            id: 5,
            user: {
              id: 10,
              name: 'Julie Martinez',
              email: 'julie.martinez@example.com',
              company: {
                id: 5,
                name: 'Marketing Pro'
              }
            },
            plan: 'pro',
            status: 'active',
            start_date: '2023-09-20',
            end_date: '2024-09-20',
            created_at: '2023-09-20T08:45:00',
            deleted_at: null,
            payment: {
              amount: 299.00,
              currency: 'EUR',
              status: 'success',
              paid_at: '2023-09-20T09:00:00'
            }
          },
          {
            id: 6,
            user: {
              id: 11,
              name: 'David Garcia',
              email: 'david.garcia@example.com',
              company: {
                id: 6,
                name: 'Tech Solutions'
              }
            },
            plan: 'free',
            status: 'active',
            start_date: '2023-10-01',
            end_date: null,
            created_at: '2023-10-01T12:30:00',
            deleted_at: null,
            payment: {
              amount: 0.00,
              currency: 'EUR',
              status: 'success',
              paid_at: '2023-10-01T12:30:00'
            }
          },
          {
            id: 7,
            user: {
              id: 4,
              name: 'Sophie Leroux',
              email: 'sophie.leroux@example.com',
              company: {
                id: 8,
                name: 'Fitness Center'
              }
            },
            plan: 'pro',
            status: 'active',
            start_date: '2023-10-05',
            end_date: '2024-10-05',
            created_at: '2023-10-05T15:20:00',
            deleted_at: null,
            payment: {
              amount: 299.00,
              currency: 'EUR',
              status: 'pending',
              paid_at: null
            }
          },
          {
            id: 8,
            user: {
              id: 5,
              name: 'Thomas Bernard',
              email: 'thomas.bernard@example.com',
              company: null
            },
            plan: 'enterprise',
            status: 'active',
            start_date: '2023-08-01',
            end_date: '2024-08-01',
            created_at: '2023-08-01T16:10:00',
            deleted_at: null,
            payment: {
              amount: 899.00,
              currency: 'EUR',
              status: 'success',
              paid_at: '2023-08-01T16:25:00'
            }
          },
          {
            id: 9,
            user: {
              id: 8,
              name: 'Céline Moreau',
              email: 'celine.moreau@example.com',
              company: null
            },
            plan: 'free',
            status: 'active',
            start_date: '2023-10-10',
            end_date: null,
            created_at: '2023-10-10T09:15:00',
            deleted_at: null,
            payment: {
              amount: 0.00,
              currency: 'EUR',
              status: 'success',
              paid_at: '2023-10-10T09:15:00'
            }
          },
          {
            id: 10,
            user: {
              id: 9,
              name: 'Antoine Leroy',
              email: 'antoine.leroy@example.com',
              company: null
            },
            plan: 'pro',
            status: 'expired',
            start_date: '2023-05-15',
            end_date: '2023-08-15',
            created_at: '2023-05-15T14:30:00',
            deleted_at: null,
            payment: {
              amount: 299.00,
              currency: 'EUR',
              status: 'success',
              paid_at: '2023-05-15T14:45:00'
            }
          },
          {
            id: 11,
            user: {
              id: 12,
              name: 'Laura Robert',
              email: 'laura.robert@example.com',
              company: null
            },
            plan: 'enterprise',
            status: 'canceled',
            start_date: '2023-07-20',
            end_date: '2024-07-20',
            created_at: '2023-07-20T11:40:00',
            deleted_at: '2023-08-10T13:20:00',
            payment: {
              amount: 899.00,
              currency: 'EUR',
              status: 'refunded',
              paid_at: '2023-07-20T11:55:00'
            }
          },
          {
            id: 12,
            user: {
              id: 13,
              name: 'Nicolas Petit',
              email: 'nicolas.petit@example.com',
              company: {
                id: 7,
                name: 'Hôtel BelleVue'
              }
            },
            plan: 'pro',
            status: 'active',
            start_date: '2023-09-25',
            end_date: '2024-09-25',
            createdated_at: '2023-09-25T10:20:00',
            deleted_at: null,
            payment: {
              amount: 299.00,
              currency: 'EUR',
              status: 'success',
              paid_at: '2023-09-25T10:35:00'
            }
          }
        ];
        
        setSubscriptions(mockSubscriptions);
        setFilteredSubscriptions(mockSubscriptions);
        setLoading(false);
      }, 1000);
    };

    fetchSubscriptions();
  }, []);

  // Filtrer les abonnements en fonction des critères
  useEffect(() => {
    let result = subscriptions;
    
    // Filtre par statut
    if (statusFilter !== 'all') {
      result = result.filter(sub => sub.status === statusFilter);
    }
    
    // Filtre par plan
    if (planFilter !== 'all') {
      result = result.filter(sub => sub.plan === planFilter);
    }
    
    // Filtre par recherche
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(sub => 
        sub.user.name.toLowerCase().includes(term) || 
        (sub.user.company && sub.user.company.name.toLowerCase().includes(term)) ||
        sub.plan.toLowerCase().includes(term)
      );
    }
    
    setFilteredSubscriptions(result);
    setCurrentPage(1); // Reset à la première page lors du filtrage
  }, [subscriptions, statusFilter, planFilter, searchTerm]);

  // Pagination
  const indexOfLastSubscription = currentPage * subscriptionsPerPage;
  const indexOfFirstSubscription = indexOfLastSubscription - subscriptionsPerPage;
  const currentSubscriptions = filteredSubscriptions.slice(indexOfFirstSubscription, indexOfLastSubscription);
  const totalPages = Math.ceil(filteredSubscriptions.length / subscriptionsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // Formater la date
  const formatDate = (dateString) => {
    if (!dateString) return 'Illimité';
    
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }).format(date);
  };

  // Calculer les jours restants
  const getDaysRemaining = (endDate) => {
    if (!endDate) return null;
    
    const today = new Date();
    const end = new Date(endDate);
    const diffTime = end - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return diffDays;
  };

  // Obtenir la classe CSS pour le statut
  const getStatusClass = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'expired': return 'bg-yellow-100 text-yellow-800';
      case 'canceled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // Obtenir la classe CSS pour le plan
  const getPlanClass = (plan) => {
    switch (plan) {
      case 'enterprise': return 'bg-purple-100 text-purple-800';
      case 'pro': return 'bg-blue-100 text-blue-800';
      case 'free': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // Obtenir l'icône pour le statut
  const getStatusIcon = (status) => {
    switch (status) {
      case 'active': return 'fa-check-circle';
      case 'expired': return 'fa-clock';
      case 'canceled': return 'fa-times-circle';
      default: return 'fa-question-circle';
    }
  };

  // Obtenir l'icône pour le plan
  const getPlanIcon = (plan) => {
    switch (plan) {
      case 'enterprise': return 'fa-crown';
      case 'pro': return 'fa-star';
      case 'free': return 'fa-user';
      default: return 'fa-question-circle';
    }
  };

  // Traduire le statut
  const translateStatus = (status) => {
    switch (status) {
      case 'active': return 'Actif';
      case 'expired': return 'Expiré';
      case 'canceled': return 'Annulé';
      default: return status;
    }
  };

  // Traduire le plan
  const translatePlan = (plan) => {
    switch (plan) {
      case 'enterprise': return 'Enterprise';
      case 'pro': return 'Pro';
      case 'free': return 'Gratuit';
      default: return plan;
    }
  };

  // Formater le prix
  const formatPrice = (plan) => {
    switch (plan) {
      case 'enterprise': return '899,00 €';
      case 'pro': return '299,00 €';
      case 'free': return 'Gratuit';
      default: return 'N/A';
    }
  };

  // Ouvrir la modal d'édition
  const handleEdit = (subscription) => {
    setEditingSubscription(subscription);
    setShowEditModal(true);
  };

  // Annuler un abonnement
  const handleCancel = (subscriptionId) => {
    if (window.confirm('Êtes-vous sûr de vouloir annuler cet abonnement ?')) {
      setSubscriptions(subscriptions.map(sub => 
        sub.id === subscriptionId ? { ...sub, status: 'canceled', deleted_at: new Date().toISOString() } : sub
      ));
    }
  };

  // Renouveler un abonnement
  const handleRenew = (subscriptionId) => {
    const subscription = subscriptions.find(sub => sub.id === subscriptionId);
    if (subscription) {
      const newEndDate = new Date();
      newEndDate.setFullYear(newEndDate.getFullYear() + 1);
      
      setSubscriptions(subscriptions.map(sub => 
        sub.id === subscriptionId ? { 
          ...sub, 
          status: 'active', 
          end_date: newEndDate.toISOString().split('T')[0],
          deleted_at: null
        } : sub
      ));
    }
  };

  // Sauvegarder les modifications
  const handleSaveEdit = (updatedSubscription) => {
    setSubscriptions(subscriptions.map(sub => 
      sub.id === updatedSubscription.id ? updatedSubscription : sub
    ));
    setShowEditModal(false);
    setEditingSubscription(null);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement des abonnements...</p>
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
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Gestion des Abonnements</h1>
            <p className="text-gray-600">Gérez tous les abonnements de votre plateforme</p>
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
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Rechercher</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i className="fas fa-search text-gray-400"></i>
              </div>
              <input
                type="text"
                placeholder="Utilisateur, entreprise ou plan"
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
                <option value="active">Actif</option>
                <option value="expired">Expiré</option>
                <option value="canceled">Annulé</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Plan</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i className="fas fa-crown text-gray-400"></i>
              </div>
              <select
                className="w-full pl-10 p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={planFilter}
                onChange={(e) => setPlanFilter(e.target.value)}
              >
                <option value="all">Tous les plans</option>
                <option value="free">Gratuit</option>
                <option value="pro">Pro</option>
                <option value="enterprise">Enterprise</option>
              </select>
            </div>
          </div>
          <div className="flex items-end">
            <button
              className="w-full bg-gray-100 text-gray-700 py-2.5 px-4 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center"
              onClick={() => {
                setStatusFilter('all');
                setPlanFilter('all');
                setSearchTerm('');
              }}
            >
              <i className="fas fa-redo mr-2"></i>Réinitialiser
            </button>
          </div>
        </div>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-6">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
          <div className="text-2xl font-bold text-gray-900">{subscriptions.length}</div>
          <div className="text-sm text-gray-500 mt-1">Total abonnements</div>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
          <div className="text-2xl font-bold text-gray-900">{subscriptions.filter(s => s.status === 'active').length}</div>
          <div className="text-sm text-gray-500 mt-1">Abonnements actifs</div>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
          <div className="text-2xl font-bold text-gray-900">{subscriptions.filter(s => s.plan === 'pro' || s.plan === 'enterprise').length}</div>
          <div className="text-sm text-gray-500 mt-1">Abonnements payants</div>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
          <div className="text-2xl font-bold text-gray-900">
            {subscriptions.filter(s => s.payment && s.payment.status === 'success').reduce((sum, sub) => sum + sub.payment.amount, 0).toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
          </div>
          <div className="text-sm text-gray-500 mt-1">Chiffre d'affaires</div>
        </div>
      </div>

      {/* Résultats et pagination top */}
      <div className="mb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div className="text-sm text-gray-500">
          {filteredSubscriptions.length} {filteredSubscriptions.length === 1 ? 'abonnement trouvé' : 'abonnements trouvés'}
        </div>
        
        {filteredSubscriptions.length > subscriptionsPerPage && (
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
        /* Tableau des abonnements */
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-6">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Utilisateur
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Plan
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Statut
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Période
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Prix
                  </th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {currentSubscriptions.length > 0 ? (
                  currentSubscriptions.map((subscription) => {
                    const daysRemaining = getDaysRemaining(subscription.end_date);
                    
                    return (
                      <tr key={subscription.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-10 w-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold shadow-sm">
                              {subscription.user.name.charAt(0)}
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">{subscription.user.name}</div>
                              <div className="text-sm text-gray-500">
                                {subscription.user.company ? subscription.user.company.name : 'Aucune entreprise'}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getPlanClass(subscription.plan)}`}>
                            <i className={`fas ${getPlanIcon(subscription.plan)} mr-1`}></i> {translatePlan(subscription.plan)}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClass(subscription.status)}`}>
                            <i className={`fas ${getStatusIcon(subscription.status)} mr-1`}></i> {translateStatus(subscription.status)}
                          </span>
                          {daysRemaining !== null && daysRemaining > 0 && subscription.status === 'active' && (
                            <div className="text-xs text-gray-500 mt-1">{daysRemaining} jours restants</div>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">Début: {formatDate(subscription.start_date)}</div>
                          <div className="text-sm text-gray-500">Fin: {formatDate(subscription.end_date)}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{formatPrice(subscription.plan)}</div>
                          <div className="text-xs text-gray-500">
                            {subscription.payment.status === 'success' ? 'Payé' : 
                             subscription.payment.status === 'pending' ? 'En attente' : 
                             subscription.payment.status === 'refunded' ? 'Remboursé' : 'Échoué'}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <div className="flex justify-end space-x-2">
                            <button
                              onClick={() => handleEdit(subscription)}
                              className="text-blue-600 hover:text-blue-900 p-2 rounded-full hover:bg-blue-50 transition-colors"
                              title="Modifier le plan"
                            >
                              <i className="fas fa-edit w-4 h-4"></i>
                            </button>
                            {subscription.status === 'active' && (
                              <button
                                onClick={() => handleCancel(subscription.id)}
                                className="text-red-600 hover:text-red-900 p-2 rounded-full hover:bg-red-50 transition-colors"
                                title="Annuler"
                              >
                                <i className="fas fa-times w-4 h-4"></i>
                              </button>
                            )}
                            {(subscription.status === 'expired' || subscription.status === 'canceled') && (
                              <button
                                onClick={() => handleRenew(subscription.id)}
                                className="text-green-600 hover:text-green-900 p-2 rounded-full hover:bg-green-50 transition-colors"
                                title="Renouveler"
                              >
                                <i className="fas fa-sync-alt w-4 h-4"></i>
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="6" className="px-6 py-8 text-center">
                      <i className="fas fa-credit-card text-4xl text-gray-300 mb-3"></i>
                      <div className="text-gray-500">Aucun abonnement trouvé</div>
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
          {currentSubscriptions.length > 0 ? (
            currentSubscriptions.map((subscription) => {
              const daysRemaining = getDaysRemaining(subscription.end_date);
              
              return (
                <div key={subscription.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-12 w-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-sm">
                        {subscription.user.name.charAt(0)}
                      </div>
                      <div className="ml-4">
                        <div className="text-lg font-medium text-gray-900">{subscription.user.name}</div>
                        <div className="text-sm text-gray-500">
                          {subscription.user.company ? subscription.user.company.name : 'Aucune entreprise'}
                        </div>
                      </div>
                    </div>
                    <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClass(subscription.status)}`}>
                      <i className={`fas ${getStatusIcon(subscription.status)} mr-1`}></i> {translateStatus(subscription.status)}
                    </span>
                  </div>
                  
                  <div className="mb-4">
                    <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getPlanClass(subscription.plan)}`}>
                      <i className={`fas ${getPlanIcon(subscription.plan)} mr-1`}></i> {translatePlan(subscription.plan)}
                    </span>
                    <div className="text-lg font-bold text-gray-900 mt-2">{formatPrice(subscription.plan)}</div>
                  </div>
                  
                  <div className="mb-4">
                    <div className="text-xs text-gray-500 mb-1">Période</div>
                    <div className="text-sm text-gray-900">Début: {formatDate(subscription.start_date)}</div>
                    <div className="text-sm text-gray-900">Fin: {formatDate(subscription.end_date)}</div>
                    {daysRemaining !== null && daysRemaining > 0 && subscription.status === 'active' && (
                      <div className="text-xs text-green-600 mt-1">{daysRemaining} jours restants</div>
                    )}
                  </div>
                  
                  <div className="mb-5">
                    <div className="text-xs text-gray-500 mb-1">Statut de paiement</div>
                    <div className="text-sm font-medium text-gray-900">
                      {subscription.payment.status === 'success' ? 'Payé' : 
                       subscription.payment.status === 'pending' ? 'En attente de paiement' : 
                       subscription.payment.status === 'refunded' ? 'Remboursé' : 'Échoué'}
                    </div>
                    {subscription.payment.paid_at && (
                      <div className="text-xs text-gray-500 mt-1">
                        Le {new Date(subscription.payment.paid_at).toLocaleDateString('fr-FR')}
                      </div>
                    )}
                  </div>
                  
                  <div className="flex justify-between border-t border-gray-100 pt-4">
                    <button
                      onClick={() => handleEdit(subscription)}
                      className="text-blue-600 hover:text-blue-900 px-3 py-1 rounded-lg hover:bg-blue-50 transition-colors flex items-center"
                      title="Modifier le plan"
                    >
                      <i className="fas fa-edit mr-1"></i> Modifier
                    </button>
                    {subscription.status === 'active' && (
                      <button
                        onClick={() => handleCancel(subscription.id)}
                        className="text-red-600 hover:text-red-900 px-3 py-1 rounded-lg hover:bg-red-50 transition-colors flex items-center"
                        title="Annuler"
                      >
                        <i className="fas fa-times mr-1"></i> Annuler
                      </button>
                    )}
                    {(subscription.status === 'expired' || subscription.status === 'canceled') && (
                      <button
                        onClick={() => handleRenew(subscription.id)}
                        className="text-green-600 hover:text-green-900 px-3 py-1 rounded-lg hover:bg-green-50 transition-colors flex items-center"
                        title="Renouveler"
                      >
                        <i className="fas fa-sync-alt mr-1"></i> Renouveler
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="col-span-full bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
              <i className="fas fa-credit-card text-4xl text-gray-300 mb-3"></i>
              <div className="text-gray-500">Aucun abonnement trouvé</div>
            </div>
          )}
        </div>
      )}

      {/* Pagination bottom */}
      {filteredSubscriptions.length > subscriptionsPerPage && (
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

      {/* Modal d'édition */}
      {showEditModal && editingSubscription && (
        <EditSubscriptionModal
          subscription={editingSubscription}
          onSave={handleSaveEdit}
          onClose={() => {
            setShowEditModal(false);
            setEditingSubscription(null);
          }}
        />
      )}
    </div>
  );
};

// Composant Modal pour l'édition d'abonnement
const EditSubscriptionModal = ({ subscription, onSave, onClose }) => {
  const [formData, setFormData] = useState(subscription);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-900">Modifier l'abonnement</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-500 p-1 rounded-full hover:bg-gray-100">
            <i className="fas fa-times"></i>
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Utilisateur</label>
              <div className="p-3 bg-gray-50 rounded-lg">
                <div className="text-sm font-medium text-gray-900">{subscription.user.name}</div>
                <div className="text-sm text-gray-500">{subscription.user.email}</div>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Plan</label>
              <select
                name="plan"
                value={formData.plan}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="free">Gratuit</option>
                <option value="pro">Pro (299,00 €/an)</option>
                <option value="enterprise">Enterprise (899,00 €/an)</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Statut</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="active">Actif</option>
                <option value="expired">Expiré</option>
                <option value="canceled">Annulé</option>
              </select>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date de début</label>
                <input
                  type="date"
                  name="start_date"
                  value={formData.start_date}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date de fin</label>
                <input
                  type="date"
                  name="end_date"
                  value={formData.end_date || ''}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Illimité"
                />
              </div>
            </div>
          </div>
          <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Enregistrer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SubscriptionManagement;