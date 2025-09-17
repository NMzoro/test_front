import React, { useState, useEffect } from 'react';

const ActivityLogManagement = () => {
  const [activities, setActivities] = useState([]);
  const [filteredActivities, setFilteredActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userFilter, setUserFilter] = useState('all');
  const [companyFilter, setCompanyFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'cards'
  const [currentPage, setCurrentPage] = useState(1);
  const activitiesPerPage = 10;

  // Simuler la récupération des données depuis l'API
  useEffect(() => {
    const fetchActivities = async () => {
      setLoading(true);
      
      // Simulation de données basées sur le schéma fourni
      setTimeout(() => {
        const mockActivities = [
          {
            id: 1,
            user: {
              id: 2,
              name: 'Marie Lambert',
              email: 'marie.lambert@example.com'
            },
            company: {
              id: 1,
              name: 'TechCorp Solutions'
            },
            action: 'company_created',
            description: 'Nouvelle entreprise créée: TechCorp Solutions',
            created_at: '2023-10-15T14:30:00',
            deleted_at: null
          },
          {
            id: 2,
            user: {
              id: 3,
              name: 'Pierre Martin',
              email: 'pierre.martin@example.com'
            },
            company: {
              id: 2,
              name: 'Restaurant Le Gourmet'
            },
            action: 'review_submitted',
            description: 'Nouvel avis soumis pour Restaurant Le Gourmet',
            created_at: '2023-10-14T12:15:00',
            deleted_at: null
          },
          {
            id: 3,
            user: {
              id: 1,
              name: 'Jean Dupont',
              email: 'jean.dupont@example.com'
            },
            company: null,
            action: 'user_registered',
            description: 'Nouvel utilisateur inscrit: Sophie Leroux',
            created_at: '2023-10-13T16:45:00',
            deleted_at: null
          },
          {
            id: 4,
            user: {
              id: 5,
              name: 'Thomas Bernard',
              email: 'thomas.bernard@example.com'
            },
            company: null,
            action: 'subscription_created',
            description: 'Nouvel abonnement Enterprise activé',
            created_at: '2023-10-12T09:20:00',
            deleted_at: null
          },
          {
            id: 5,
            user: {
              id: 10,
              name: 'Julie Martinez',
              email: 'julie.martinez@example.com'
            },
            company: {
              id: 5,
              name: 'Marketing Pro'
            },
            action: 'payment_success',
            description: 'Paiement réussi de 299,00 € pour abonnement Pro',
            created_at: '2023-10-11T11:30:00',
            deleted_at: null
          },
          {
            id: 6,
            user: {
              id: 11,
              name: 'David Garcia',
              email: 'david.garcia@example.com'
            },
            company: {
              id: 6,
              name: 'Tech Solutions'
            },
            action: 'review_approved',
            description: 'Avis approuvé pour Tech Solutions',
            created_at: '2023-10-10T14:10:00',
            deleted_at: null
          },
          {
            id: 7,
            user: {
              id: 2,
              name: 'Marie Lambert',
              email: 'marie.lambert@example.com'
            },
            company: {
              id: 1,
              name: 'TechCorp Solutions'
            },
            action: 'company_updated',
            description: 'Informations de TechCorp Solutions mises à jour',
            created_at: '2023-10-09T10:45:00',
            deleted_at: null
          },
          {
            id: 8,
            user: {
              id: 3,
              name: 'Pierre Martin',
              email: 'pierre.martin@example.com'
            },
            company: {
              id: 2,
              name: 'Restaurant Le Gourmet'
            },
            action: 'review_rejected',
            description: 'Avis rejeté pour Restaurant Le Gourmet',
            created_at: '2023-10-08T19:30:00',
            deleted_at: null
          },
          {
            id: 9,
            user: {
              id: 6,
              name: 'Élodie Petit',
              email: 'elodie.petit@example.com'
            },
            company: {
              id: 3,
              name: 'Design Studio'
            },
            action: 'subscription_canceled',
            description: 'Abonnement Pro annulé pour Design Studio',
            created_at: '2023-10-07T15:20:00',
            deleted_at: null
          },
          {
            id: 10,
            user: {
              id: 7,
              name: 'Marc Dubois',
              email: 'marc.dubois@example.com'
            },
            company: {
              id: 4,
              name: 'Consulting Plus'
            },
            action: 'payment_refunded',
            description: 'Paiement remboursé de 899,00 € pour Consulting Plus',
            created_at: '2023-10-06T13:15:00',
            deleted_at: null
          },
          {
            id: 11,
            user: {
              id: 10,
              name: 'Julie Martinez',
              email: 'julie.martinez@example.com'
            },
            company: {
              id: 5,
              name: 'Marketing Pro'
            },
            action: 'user_suspended',
            description: 'Utilisateur Marc Dubois suspendu',
            created_at: '2023-10-05T16:40:00',
            deleted_at: null
          },
          {
            id: 12,
            user: {
              id: 12,
              name: 'Laura Robert',
              email: 'laura.robert@example.com'
            },
            company: null,
            action: 'user_activated',
            description: 'Utilisateur Sophie Leroux activé',
            created_at: '2023-10-04T11:25:00',
            deleted_at: null
          },
          {
            id: 13,
            user: {
              id: 1,
              name: 'Jean Dupont',
              email: 'jean.dupont@example.com'
            },
            company: null,
            action: 'admin_login',
            description: 'Connexion administrateur réussie',
            created_at: '2023-10-03T08:30:00',
            deleted_at: null
          },
          {
            id: 14,
            user: {
              id: 4,
              name: 'Sophie Leroux',
              email: 'sophie.leroux@example.com'
            },
            company: {
              id: 8,
              name: 'Fitness Center'
            },
            action: 'company_created',
            description: 'Nouvelle entreprise créée: Fitness Center',
            created_at: '2023-10-02T14:20:00',
            deleted_at: null
          },
          {
            id: 15,
            user: {
              id: 5,
              name: 'Thomas Bernard',
              email: 'thomas.bernard@example.com'
            },
            company: null,
            action: 'subscription_renewed',
            description: 'Abonnement Enterprise renouvelé',
            created_at: '2023-10-01T09:15:00',
            deleted_at: null
          }
        ];
        
        setActivities(mockActivities);
        setFilteredActivities(mockActivities);
        setLoading(false);
      }, 1000);
    };

    fetchActivities();
  }, []);

  // Filtrer les activités en fonction des critères
  useEffect(() => {
    let result = activities;
    
    // Filtre par utilisateur
    if (userFilter !== 'all') {
      result = result.filter(activity => activity.user && activity.user.id.toString() === userFilter);
    }
    
    // Filtre par entreprise
    if (companyFilter !== 'all') {
      result = result.filter(activity => activity.company && activity.company.id.toString() === companyFilter);
    }
    
    // Filtre par recherche
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(activity => 
        activity.description.toLowerCase().includes(term) || 
        (activity.user && activity.user.name.toLowerCase().includes(term)) ||
        (activity.company && activity.company.name.toLowerCase().includes(term))
      );
    }
    
    setFilteredActivities(result);
    setCurrentPage(1); // Reset à la première page lors du filtrage
  }, [activities, userFilter, companyFilter, searchTerm]);

  // Pagination
  const indexOfLastActivity = currentPage * activitiesPerPage;
  const indexOfFirstActivity = indexOfLastActivity - activitiesPerPage;
  const currentActivities = filteredActivities.slice(indexOfFirstActivity, indexOfLastActivity);
  const totalPages = Math.ceil(filteredActivities.length / activitiesPerPage);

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

  // Obtenir la classe CSS pour le type d'action
  const getActionClass = (action) => {
    if (action.includes('created') || action.includes('success') || action.includes('approved') || action.includes('activated')) {
      return 'bg-green-100 text-green-800';
    } else if (action.includes('updated') || action.includes('renewed')) {
      return 'bg-blue-100 text-blue-800';
    } else if (action.includes('deleted') || action.includes('rejected') || action.includes('suspended') || action.includes('failed')) {
      return 'bg-red-100 text-red-800';
    } else if (action.includes('canceled') || action.includes('refunded')) {
      return 'bg-orange-100 text-orange-800';
    } else {
      return 'bg-gray-100 text-gray-800';
    }
  };

  // Obtenir l'icône pour le type d'action
  const getActionIcon = (action) => {
    if (action.includes('created') || action.includes('registered')) {
      return 'fa-plus-circle';
    } else if (action.includes('updated')) {
      return 'fa-edit';
    } else if (action.includes('deleted') || action.includes('canceled')) {
      return 'fa-trash';
    } else if (action.includes('success') || action.includes('approved')) {
      return 'fa-check-circle';
    } else if (action.includes('rejected') || action.includes('failed')) {
      return 'fa-times-circle';
    } else if (action.includes('payment')) {
      return 'fa-credit-card';
    } else if (action.includes('subscription')) {
      return 'fa-certificate';
    } else if (action.includes('review')) {
      return 'fa-star';
    } else if (action.includes('login')) {
      return 'fa-sign-in-alt';
    } else if (action.includes('user')) {
      return 'fa-user';
    } else if (action.includes('company')) {
      return 'fa-building';
    } else {
      return 'fa-history';
    }
  };

  // Traduire l'action
  const translateAction = (action) => {
    const actions = {
      'company_created': 'Création entreprise',
      'company_updated': 'Mise à jour entreprise',
      'review_submitted': 'Soumission avis',
      'review_approved': 'Avis approuvé',
      'review_rejected': 'Avis rejeté',
      'user_registered': 'Inscription utilisateur',
      'user_suspended': 'Utilisateur suspendu',
      'user_activated': 'Utilisateur activé',
      'subscription_created': 'Création abonnement',
      'subscription_canceled': 'Annulation abonnement',
      'subscription_renewed': 'Renouvellement abonnement',
      'payment_success': 'Paiement réussi',
      'payment_refunded': 'Paiement remboursé',
      'admin_login': 'Connexion admin'
    };
    
    return actions[action] || action;
  };

  // Obtenir les utilisateurs uniques pour le filtre
  const users = [...new Map(activities.filter(a => a.user).map(activity => [activity.user.id, activity.user])).values()];

  // Obtenir les entreprises uniques pour le filtre
  const companies = [...new Map(activities.filter(a => a.company).map(activity => [activity.company.id, activity.company])).values()];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement des activités...</p>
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
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Journal d'Activité</h1>
            <p className="text-gray-600">Historique complet des actions sur la plateforme</p>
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
                placeholder="Action, utilisateur ou entreprise"
                className="w-full pl-10 p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Utilisateur</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i className="fas fa-user text-gray-400"></i>
              </div>
              <select
                className="w-full pl-10 p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={userFilter}
                onChange={(e) => setUserFilter(e.target.value)}
              >
                <option value="all">Tous les utilisateurs</option>
                {users.map(user => (
                  <option key={user.id} value={user.id}>{user.name}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Entreprise</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i className="fas fa-building text-gray-400"></i>
              </div>
              <select
                className="w-full pl-10 p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={companyFilter}
                onChange={(e) => setCompanyFilter(e.target.value)}
              >
                <option value="all">Toutes les entreprises</option>
                {companies.map(company => (
                  <option key={company.id} value={company.id}>{company.name}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex items-end">
            <button
              className="w-full bg-gray-100 text-gray-700 py-2.5 px-4 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center"
              onClick={() => {
                setUserFilter('all');
                setCompanyFilter('all');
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
          <div className="text-2xl font-bold text-gray-900">{activities.length}</div>
          <div className="text-sm text-gray-500 mt-1">Total activités</div>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
          <div className="text-2xl font-bold text-gray-900">{activities.filter(a => a.action.includes('user')).length}</div>
          <div className="text-sm text-gray-500 mt-1">Actions utilisateurs</div>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
          <div className="text-2xl font-bold text-gray-900">{activities.filter(a => a.action.includes('company')).length}</div>
          <div className="text-sm text-gray-500 mt-1">Actions entreprises</div>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
          <div className="text-2xl font-bold text-gray-900">{activities.filter(a => a.action.includes('payment')).length}</div>
          <div className="text-sm text-gray-500 mt-1">Actions paiements</div>
        </div>
      </div>

      {/* Résultats et pagination top */}
      <div className="mb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div className="text-sm text-gray-500">
          {filteredActivities.length} {filteredActivities.length === 1 ? 'activité trouvée' : 'activités trouvées'}
        </div>
        
        {filteredActivities.length > activitiesPerPage && (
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
        /* Tableau des activités */
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-6">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Action
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Description
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Utilisateur
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Entreprise
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {currentActivities.length > 0 ? (
                  currentActivities.map((activity) => (
                    <tr key={activity.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getActionClass(activity.action)}`}>
                          <i className={`fas ${getActionIcon(activity.action)} mr-1`}></i> {translateAction(activity.action)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900">{activity.description}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {activity.user ? (
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-8 w-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xs shadow-sm">
                              {activity.user.name.charAt(0)}
                            </div>
                            <div className="ml-3">
                              <div className="text-sm font-medium text-gray-900">{activity.user.name}</div>
                              <div className="text-xs text-gray-500">{activity.user.email}</div>
                            </div>
                          </div>
                        ) : (
                          <span className="text-sm text-gray-500">Système</span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {activity.company ? (
                          <div className="text-sm text-gray-900">{activity.company.name}</div>
                        ) : (
                          <span className="text-sm text-gray-500">Aucune</span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {formatDate(activity.created_at)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="px-6 py-8 text-center">
                      <i className="fas fa-history text-4xl text-gray-300 mb-3"></i>
                      <div className="text-gray-500">Aucune activité trouvée</div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Affichage en cartes */
        <div className="space-y-4 mb-6">
          {currentActivities.length > 0 ? (
            currentActivities.map((activity) => (
              <div key={activity.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start">
                    <div className={`p-2 rounded-lg ${getActionClass(activity.action)}`}>
                      <i className={`fas ${getActionIcon(activity.action)} text-lg`}></i>
                    </div>
                    <div className="ml-4">
                      <div className="text-lg font-medium text-gray-900">{activity.description}</div>
                      <div className="text-sm text-gray-500 mt-1">{formatDate(activity.created_at)}</div>
                    </div>
                  </div>
                  <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getActionClass(activity.action)}`}>
                    {translateAction(activity.action)}
                  </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 pt-4 border-t border-gray-100">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Utilisateur</div>
                    {activity.user ? (
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-8 w-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xs shadow-sm">
                          {activity.user.name.charAt(0)}
                        </div>
                        <div className="ml-3">
                          <div className="text-sm font-medium text-gray-900">{activity.user.name}</div>
                          <div className="text-xs text-gray-500">{activity.user.email}</div>
                        </div>
                      </div>
                    ) : (
                      <div className="text-sm text-gray-500">Système</div>
                    )}
                  </div>
                  
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Entreprise</div>
                    {activity.company ? (
                      <div className="text-sm font-medium text-gray-900">{activity.company.name}</div>
                    ) : (
                      <div className="text-sm text-gray-500">Aucune entreprise</div>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
              <i className="fas fa-history text-4xl text-gray-300 mb-3"></i>
              <div className="text-gray-500">Aucune activité trouvée</div>
            </div>
          )}
        </div>
      )}

      {/* Pagination bottom */}
      {filteredActivities.length > activitiesPerPage && (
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
    </div>
  );
};

export default ActivityLogManagement;