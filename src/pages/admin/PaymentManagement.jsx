import React, { useState, useEffect } from 'react';

const PaymentManagement = () => {
  const [payments, setPayments] = useState([]);
  const [filteredPayments, setFilteredPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [userFilter, setUserFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [viewingPayment, setViewingPayment] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'cards'
  const [currentPage, setCurrentPage] = useState(1);
  const paymentsPerPage = 6;

  // Simuler la récupération des données depuis l'API
  useEffect(() => {
    const fetchPayments = async () => {
      setLoading(true);
      
      // Simulation de données basées sur le schéma fourni
      setTimeout(() => {
        const mockPayments = [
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
            subscription: {
              id: 1,
              plan: 'pro',
              status: 'active'
            },
            amount: 299.00,
            currency: 'EUR',
            provider: 'stripe',
            transaction_id: 'ch_1J8ZQ72eZvKYlo2C0ZJZ1ZvK',
            status: 'success',
            paid_at: '2023-09-01T10:30:00',
            created_at: '2023-09-01T10:15:00',
            deleted_at: null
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
            subscription: {
              id: 2,
              plan: 'enterprise',
              status: 'active'
            },
            amount: 899.00,
            currency: 'EUR',
            provider: 'stripe',
            transaction_id: 'ch_1J8ZQ72eZvKYlo2C0ZJZ1ZvL',
            status: 'success',
            paid_at: '2023-08-15T14:35:00',
            created_at: '2023-08-15T14:20:00',
            deleted_at: null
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
            subscription: {
              id: 3,
              plan: 'pro',
              status: 'expired'
            },
            amount: 299.00,
            currency: 'EUR',
            provider: 'stripe',
            transaction_id: 'ch_1J8ZQ72eZvKYlo2C0ZJZ1ZvM',
            status: 'success',
            paid_at: '2023-06-01T09:45:00',
            created_at: '2023-06-01T09:30:00',
            deleted_at: null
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
            subscription: {
              id: 4,
              plan: 'enterprise',
              status: 'canceled'
            },
            amount: 899.00,
            currency: 'EUR',
            provider: 'stripe',
            transaction_id: 'ch_1J8ZQ72eZvKYlo2C0ZJZ1ZvN',
            status: 'refunded',
            paid_at: '2023-07-10T11:35:00',
            created_at: '2023-07-10T11:20:00',
            deleted_at: null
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
            subscription: {
              id: 5,
              plan: 'pro',
              status: 'active'
            },
            amount: 299.00,
            currency: 'EUR',
            provider: 'stripe',
            transaction_id: 'ch_1J8ZQ72eZvKYlo2C0ZJZ1ZvO',
            status: 'success',
            paid_at: '2023-09-20T09:00:00',
            created_at: '2023-09-20T08:45:00',
            deleted_at: null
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
            subscription: {
              id: 6,
              plan: 'free',
              status: 'active'
            },
            amount: 0.00,
            currency: 'EUR',
            provider: 'stripe',
            transaction_id: 'ch_1J8ZQ72eZvKYlo2C0ZJZ1ZvP',
            status: 'success',
            paid_at: '2023-10-01T12:30:00',
            created_at: '2023-10-01T12:30:00',
            deleted_at: null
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
            subscription: {
              id: 7,
              plan: 'pro',
              status: 'active'
            },
            amount: 299.00,
            currency: 'EUR',
            provider: 'stripe',
            transaction_id: 'ch_1J8ZQ72eZvKYlo2C0ZJZ1ZvQ',
            status: 'pending',
            paid_at: null,
            created_at: '2023-10-05T15:20:00',
            deleted_at: null
          },
          {
            id: 8,
            user: {
              id: 5,
              name: 'Thomas Bernard',
              email: 'thomas.bernard@example.com',
              company: null
            },
            subscription: {
              id: 8,
              plan: 'enterprise',
              status: 'active'
            },
            amount: 899.00,
            currency: 'EUR',
            provider: 'stripe',
            transaction_id: 'ch_1J8ZQ72eZvKYlo2C0ZJZ1ZvR',
            status: 'success',
            paid_at: '2023-08-01T16:25:00',
            created_at: '2023-08-01T16:10:00',
            deleted_at: null
          },
          {
            id: 9,
            user: {
              id: 8,
              name: 'Céline Moreau',
              email: 'celine.moreau@example.com',
              company: null
            },
            subscription: {
              id: 9,
              plan: 'free',
              status: 'active'
            },
            amount: 0.00,
            currency: 'EUR',
            provider: 'stripe',
            transaction_id: 'ch_1J8ZQ72eZvKYlo2C0ZJZ1ZvS',
            status: 'success',
            paid_at: '2023-10-10T09:15:00',
            created_at: '2023-10-10T09:15:00',
            deleted_at: null
          },
          {
            id: 10,
            user: {
              id: 9,
              name: 'Antoine Leroy',
              email: 'antoine.leroy@example.com',
              company: null
            },
            subscription: {
              id: 10,
              plan: 'pro',
              status: 'expired'
            },
            amount: 299.00,
            currency: 'EUR',
            provider: 'stripe',
            transaction_id: 'ch_1J8ZQ72eZvKYlo2C0ZJZ1ZvT',
            status: 'success',
            paid_at: '2023-05-15T14:45:00',
            created_at: '2023-05-15T14:30:00',
            deleted_at: null
          },
          {
            id: 11,
            user: {
              id: 12,
              name: 'Laura Robert',
              email: 'laura.robert@example.com',
              company: null
            },
            subscription: {
              id: 11,
              plan: 'enterprise',
              status: 'canceled'
            },
            amount: 899.00,
            currency: 'EUR',
            provider: 'stripe',
            transaction_id: 'ch_1J8ZQ72eZvKYlo2C0ZJZ1ZvU',
            status: 'refunded',
            paid_at: '2023-07-20T11:55:00',
            created_at: '2023-07-20T11:40:00',
            deleted_at: null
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
            subscription: {
              id: 12,
              plan: 'pro',
              status: 'active'
            },
            amount: 299.00,
            currency: 'EUR',
            provider: 'stripe',
            transaction_id: 'ch_1J8ZQ72eZvKYlo2C0ZJZ1ZvV',
            status: 'failed',
            paid_at: null,
            created_at: '2023-09-25T10:20:00',
            deleted_at: null
          }
        ];
        
        setPayments(mockPayments);
        setFilteredPayments(mockPayments);
        setLoading(false);
      }, 1000);
    };

    fetchPayments();
  }, []);

  // Filtrer les paiements en fonction des critères
  useEffect(() => {
    let result = payments;
    
    // Filtre par statut
    if (statusFilter !== 'all') {
      result = result.filter(payment => payment.status === statusFilter);
    }
    
    // Filtre par utilisateur
    if (userFilter !== 'all') {
      result = result.filter(payment => payment.user.id.toString() === userFilter);
    }
    
    // Filtre par recherche
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(payment => 
        payment.user.name.toLowerCase().includes(term) || 
        payment.transaction_id.toLowerCase().includes(term) ||
        payment.user.email.toLowerCase().includes(term)
      );
    }
    
    setFilteredPayments(result);
    setCurrentPage(1); // Reset à la première page lors du filtrage
  }, [payments, statusFilter, userFilter, searchTerm]);

  // Pagination
  const indexOfLastPayment = currentPage * paymentsPerPage;
  const indexOfFirstPayment = indexOfLastPayment - paymentsPerPage;
  const currentPayments = filteredPayments.slice(indexOfFirstPayment, indexOfLastPayment);
  const totalPages = Math.ceil(filteredPayments.length / paymentsPerPage);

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

  // Formater le montant
  const formatAmount = (amount, currency) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: currency
    }).format(amount);
  };

  // Obtenir la classe CSS pour le statut
  const getStatusClass = (status) => {
    switch (status) {
      case 'success': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'failed': return 'bg-red-100 text-red-800';
      case 'refunded': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // Obtenir l'icône pour le statut
  const getStatusIcon = (status) => {
    switch (status) {
      case 'success': return 'fa-check-circle';
      case 'pending': return 'fa-clock';
      case 'failed': return 'fa-times-circle';
      case 'refunded': return 'fa-undo';
      default: return 'fa-question-circle';
    }
  };

  // Traduire le statut
  const translateStatus = (status) => {
    switch (status) {
      case 'success': return 'Réussi';
      case 'pending': return 'En attente';
      case 'failed': return 'Échoué';
      case 'refunded': return 'Remboursé';
      default: return status;
    }
  };

  // Obtenir les utilisateurs uniques pour le filtre
  const users = [...new Map(payments.map(payment => [payment.user.id, payment.user])).values()];

  // Ouvrir la modal de visualisation
  const handleView = (payment) => {
    setViewingPayment(payment);
    setShowViewModal(true);
  };

  // Rembourser un paiement
  const handleRefund = (paymentId) => {
    if (window.confirm('Êtes-vous sûr de vouloir rembourser ce paiement ?')) {
      setPayments(payments.map(payment => 
        payment.id === paymentId ? { ...payment, status: 'refunded' } : payment
      ));
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement des paiements...</p>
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
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Gestion des Paiements</h1>
            <p className="text-gray-600">Suivez tous les paiements de votre plateforme</p>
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
                placeholder="Utilisateur, transaction ID"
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
                <option value="success">Réussi</option>
                <option value="pending">En attente</option>
                <option value="failed">Échoué</option>
                <option value="refunded">Remboursé</option>
              </select>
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
          <div className="flex items-end">
            <button
              className="w-full bg-gray-100 text-gray-700 py-2.5 px-4 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center"
              onClick={() => {
                setStatusFilter('all');
                setUserFilter('all');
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
          <div className="text-2xl font-bold text-gray-900">{payments.length}</div>
          <div className="text-sm text-gray-500 mt-1">Total paiements</div>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
          <div className="text-2xl font-bold text-gray-900">{payments.filter(p => p.status === 'success').length}</div>
          <div className="text-sm text-gray-500 mt-1">Paiements réussis</div>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
          <div className="text-2xl font-bold text-gray-900">
            {payments.filter(p => p.status === 'success').reduce((sum, payment) => sum + payment.amount, 0).toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
          </div>
          <div className="text-sm text-gray-500 mt-1">Chiffre d'affaires</div>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
          <div className="text-2xl font-bold text-gray-900">{payments.filter(p => p.status === 'pending').length}</div>
          <div className="text-sm text-gray-500 mt-1">Paiements en attente</div>
        </div>
      </div>

      {/* Résultats et pagination top */}
      <div className="mb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div className="text-sm text-gray-500">
          {filteredPayments.length} {filteredPayments.length === 1 ? 'paiement trouvé' : 'paiements trouvés'}
        </div>
        
        {filteredPayments.length > paymentsPerPage && (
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
        /* Tableau des paiements */
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-6">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Utilisateur
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Transaction
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Montant
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Abonnement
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
                {currentPayments.length > 0 ? (
                  currentPayments.map((payment) => (
                    <tr key={payment.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold shadow-sm">
                            {payment.user.name.charAt(0)}
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{payment.user.name}</div>
                            <div className="text-sm text-gray-500">{payment.user.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900 font-mono">{payment.transaction_id}</div>
                        <div className="text-xs text-gray-500">{payment.provider}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{formatAmount(payment.amount, payment.currency)}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900 capitalize">{payment.subscription.plan}</div>
                        <div className="text-xs text-gray-500">{translateStatus(payment.subscription.status)}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClass(payment.status)}`}>
                          <i className={`fas ${getStatusIcon(payment.status)} mr-1`}></i> {translateStatus(payment.status)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {formatDate(payment.paid_at)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex justify-end space-x-2">
                          <button
                            onClick={() => handleView(payment)}
                            className="text-blue-600 hover:text-blue-900 p-2 rounded-full hover:bg-blue-50 transition-colors"
                            title="Voir détails"
                          >
                            <i className="fas fa-eye w-4 h-4"></i>
                          </button>
                          {payment.status === 'success' && (
                            <button
                              onClick={() => handleRefund(payment.id)}
                              className="text-purple-600 hover:text-purple-900 p-2 rounded-full hover:bg-purple-50 transition-colors"
                              title="Rembourser"
                            >
                              <i className="fas fa-undo w-4 h-4"></i>
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="px-6 py-8 text-center">
                      <i className="fas fa-credit-card text-4xl text-gray-300 mb-3"></i>
                      <div className="text-gray-500">Aucun paiement trouvé</div>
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
          {currentPayments.length > 0 ? (
            currentPayments.map((payment) => (
              <div key={payment.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-12 w-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-sm">
                      {payment.user.name.charAt(0)}
                    </div>
                    <div className="ml-4">
                      <div className="text-lg font-medium text-gray-900">{payment.user.name}</div>
                      <div className="text-sm text-gray-500">{payment.user.email}</div>
                    </div>
                  </div>
                  <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClass(payment.status)}`}>
                    <i className={`fas ${getStatusIcon(payment.status)} mr-1`}></i> {translateStatus(payment.status)}
                  </span>
                </div>
                
                <div className="mb-4">
                  <div className="text-xs text-gray-500 mb-1">Transaction ID</div>
                  <div className="text-sm font-mono text-gray-900 truncate">{payment.transaction_id}</div>
                  <div className="text-xs text-gray-500 capitalize">{payment.provider}</div>
                </div>
                
                <div className="mb-4">
                  <div className="text-xs text-gray-500 mb-1">Montant</div>
                  <div className="text-xl font-bold text-gray-900">{formatAmount(payment.amount, payment.currency)}</div>
                </div>
                
                <div className="mb-5 grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Abonnement</div>
                    <div className="text-sm text-gray-900 capitalize">{payment.subscription.plan}</div>
                    <div className="text-xs text-gray-500">{translateStatus(payment.subscription.status)}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Date</div>
                    <div className="text-sm text-gray-900">{formatDate(payment.paid_at)}</div>
                  </div>
                </div>
                
                <div className="flex justify-between border-t border-gray-100 pt-4">
                  <button
                    onClick={() => handleView(payment)}
                    className="text-blue-600 hover:text-blue-900 px-3 py-1 rounded-lg hover:bg-blue-50 transition-colors flex items-center"
                    title="Voir détails"
                  >
                    <i className="fas fa-eye mr-1"></i> Détails
                  </button>
                  {payment.status === 'success' && (
                    <button
                      onClick={() => handleRefund(payment.id)}
                      className="text-purple-600 hover:text-purple-900 px-3 py-1 rounded-lg hover:bg-purple-50 transition-colors flex items-center"
                      title="Rembourser"
                    >
                      <i className="fas fa-undo mr-1"></i> Rembourser
                    </button>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
              <i className="fas fa-credit-card text-4xl text-gray-300 mb-3"></i>
              <div className="text-gray-500">Aucun paiement trouvé</div>
            </div>
          )}
        </div>
      )}

      {/* Pagination bottom */}
      {filteredPayments.length > paymentsPerPage && (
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
      {showViewModal && viewingPayment && (
        <ViewPaymentModal
          payment={viewingPayment}
          onClose={() => {
            setShowViewModal(false);
            setViewingPayment(null);
          }}
        />
      )}
    </div>
  );
};

// Composant Modal pour la visualisation de paiement
const ViewPaymentModal = ({ payment, onClose }) => {
  // Formater le montant
  const formatAmount = (amount, currency) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: currency
    }).format(amount);
  };

  // Formater la date
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('fr-FR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-900">Détails du paiement</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-500 p-1 rounded-full hover:bg-gray-100">
            <i className="fas fa-times"></i>
          </button>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Informations de paiement</h3>
              
              <div className="mb-4">
                <div className="text-sm text-gray-500 mb-1">Montant</div>
                <div className="text-xl font-bold text-gray-900">{formatAmount(payment.amount, payment.currency)}</div>
              </div>
              
              <div className="mb-4">
                <div className="text-sm text-gray-500 mb-1">Statut</div>
                <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${payment.status === 'success' ? 'bg-green-100 text-green-800' : payment.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : payment.status === 'failed' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'}`}>
                  <i className={`fas ${payment.status === 'success' ? 'fa-check-circle' : payment.status === 'pending' ? 'fa-clock' : payment.status === 'failed' ? 'fa-times-circle' : 'fa-undo'} mr-1`}></i> 
                  {payment.status === 'success' ? 'Réussi' : payment.status === 'pending' ? 'En attente' : payment.status === 'failed' ? 'Échoué' : 'Remboursé'}
                </span>
              </div>
              
              <div className="mb-4">
                <div className="text-sm text-gray-500 mb-1">Transaction ID</div>
                <div className="text-sm font-mono text-gray-900">{payment.transaction_id}</div>
              </div>
              
              <div className="mb-4">
                <div className="text-sm text-gray-500 mb-1">Processeur de paiement</div>
                <div className="text-sm text-gray-900 capitalize">{payment.provider}</div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Informations utilisateur</h3>
              
              <div className="mb-4">
                <div className="text-sm text-gray-500 mb-1">Utilisateur</div>
                <div className="text-sm font-medium text-gray-900">{payment.user.name}</div>
                <div className="text-sm text-gray-600">{payment.user.email}</div>
              </div>
              
              {payment.user.company && (
                <div className="mb-4">
                  <div className="text-sm text-gray-500 mb-1">Entreprise</div>
                  <div className="text-sm font-medium text-gray-900">{payment.user.company.name}</div>
                </div>
              )}
              
              <div className="mb-4">
                <div className="text-sm text-gray-500 mb-1">Abonnement</div>
                <div className="text-sm font-medium text-gray-900 capitalize">{payment.subscription.plan}</div>
                <div className="text-sm text-gray-600">{payment.subscription.status === 'active' ? 'Actif' : payment.subscription.status === 'expired' ? 'Expiré' : 'Annulé'}</div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Dates</h3>
              
              <div className="mb-4">
                <div className="text-sm text-gray-500 mb-1">Date de création</div>
                <div className="text-sm text-gray-900">{formatDate(payment.created_at)}</div>
              </div>
              
              {payment.paid_at && (
                <div className="mb-4">
                  <div className="text-sm text-gray-500 mb-1">Date de paiement</div>
                  <div className="text-sm text-gray-900">{formatDate(payment.paid_at)}</div>
                </div>
              )}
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

export default PaymentManagement;