import React, { useState, useEffect } from 'react';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [editingUser, setEditingUser] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'cards'
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 6;

  // Simuler la récupération des données depuis l'API
  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      
      // Simulation de données basées sur le schéma fourni
      setTimeout(() => {
        const mockUsers = [
          {
            id: 1,
            name: 'Jean Dupont',
            email: 'jean.dupont@example.com',
            role: 'admin',
            status: 'active',
            last_login: '2023-10-15T14:30:00',
            email_verified_at: '2023-09-01T10:15:00',
            created_at: '2023-09-01T10:15:00',
            company: null
          },
          {
            id: 2,
            name: 'Marie Lambert',
            email: 'marie.lambert@example.com',
            role: 'client',
            status: 'active',
            last_login: '2023-10-18T09:45:00',
            email_verified_at: '2023-09-05T14:20:00',
            created_at: '2023-09-05T14:20:00',
            company: {
              id: 1,
              name: 'TechCorp Solutions'
            }
          },
          {
            id: 3,
            name: 'Pierre Martin',
            email: 'pierre.martin@example.com',
            role: 'client',
            status: 'suspended',
            last_login: '2023-10-10T16:20:00',
            email_verified_at: '2023-09-10T11:30:00',
            created_at: '2023-09-10T11:30:00',
            company: {
              id: 2,
              name: 'Restaurant Le Gourmet'
            }
          },
          {
            id: 4,
            name: 'Sophie Leroux',
            email: 'sophie.leroux@example.com',
            role: 'client',
            status: 'pending',
            last_login: null,
            email_verified_at: null,
            created_at: '2023-10-20T08:45:00',
            company: null
          },
          {
            id: 5,
            name: 'Thomas Bernard',
            email: 'thomas.bernard@example.com',
            role: 'admin',
            status: 'active',
            last_login: '2023-10-19T17:15:00',
            email_verified_at: '2023-08-15T09:10:00',
            created_at: '2023-08-15T09:10:00',
            company: null
          },
          {
            id: 6,
            name: 'Élodie Petit',
            email: 'elodie.petit@example.com',
            role: 'client',
            status: 'active',
            last_login: '2023-10-17T11:20:00',
            email_verified_at: '2023-08-20T14:30:00',
            created_at: '2023-08-20T14:30:00',
            company: {
              id: 3,
              name: 'Design Studio'
            }
          },
          {
            id: 7,
            name: 'Marc Dubois',
            email: 'marc.dubois@example.com',
            role: 'client',
            status: 'suspended',
            last_login: '2023-10-05T09:15:00',
            email_verified_at: '2023-09-15T16:45:00',
            created_at: '2023-09-15T16:45:00',
            company: {
              id: 4,
              name: 'Consulting Plus'
            }
          },
          {
            id: 8,
            name: 'Céline Moreau',
            email: 'celine.moreau@example.com',
            role: 'admin',
            status: 'active',
            last_login: '2023-10-22T08:30:00',
            email_verified_at: '2023-07-10T11:20:00',
            created_at: '2023-07-10T11:20:00',
            company: null
          },
          {
            id: 9,
            name: 'Antoine Leroy',
            email: 'antoine.leroy@example.com',
            role: 'client',
            status: 'pending',
            last_login: null,
            email_verified_at: null,
            created_at: '2023-10-21T13:40:00',
            company: null
          },
          {
            id: 10,
            name: 'Julie Martinez',
            email: 'julie.martinez@example.com',
            role: 'client',
            status: 'active',
            last_login: '2023-10-20T15:25:00',
            email_verified_at: '2023-09-25T10:15:00',
            created_at: '2023-09-25T10:15:00',
            company: {
              id: 5,
              name: 'Marketing Pro'
            }
          },
          {
            id: 11,
            name: 'David Garcia',
            email: 'david.garcia@example.com',
            role: 'client',
            status: 'active',
            last_login: '2023-10-19T17:30:00',
            email_verified_at: '2023-08-30T09:45:00',
            created_at: '2023-08-30T09:45:00',
            company: {
              id: 6,
              name: 'Tech Solutions'
            }
          },
          {
            id: 12,
            name: 'Laura Robert',
            email: 'laura.robert@example.com',
            role: 'admin',
            status: 'active',
            last_login: '2023-10-18T14:20:00',
            email_verified_at: '2023-07-22T12:10:00',
            created_at: '2023-07-22T12:10:00',
            company: null
          }
        ];
        
        setUsers(mockUsers);
        setFilteredUsers(mockUsers);
        setLoading(false);
      }, 1000);
    };

    fetchUsers();
  }, []);

  // Filtrer les utilisateurs en fonction des critères
  useEffect(() => {
    let result = users;
    
    // Filtre par rôle
    if (roleFilter !== 'all') {
      result = result.filter(user => user.role === roleFilter);
    }
    
    // Filtre par statut
    if (statusFilter !== 'all') {
      result = result.filter(user => user.status === statusFilter);
    }
    
    // Filtre par recherche
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(user => 
        user.name.toLowerCase().includes(term) || 
        user.email.toLowerCase().includes(term) ||
        (user.company && user.company.name.toLowerCase().includes(term))
      );
    }
    
    setFilteredUsers(result);
    setCurrentPage(1); // Reset à la première page lors du filtrage
  }, [users, roleFilter, statusFilter, searchTerm]);

  // Pagination
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // Formater la date
  const formatDate = (dateString) => {
    if (!dateString) return 'Jamais';
    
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
      case 'active': return 'bg-green-100 text-green-800';
      case 'suspended': return 'bg-red-100 text-red-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // Obtenir la classe CSS pour le rôle
  const getRoleClass = (role) => {
    switch (role) {
      case 'admin': return 'bg-purple-100 text-purple-800';
      case 'client': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // Obtenir l'icône pour le rôle
  const getRoleIcon = (role) => {
    switch (role) {
      case 'admin': return 'fa-user-shield';
      case 'client': return 'fa-user';
      default: return 'fa-user';
    }
  };

  // Traduire le statut
  const translateStatus = (status) => {
    switch (status) {
      case 'active': return 'Actif';
      case 'suspended': return 'Suspendu';
      case 'pending': return 'En attente';
      default: return status;
    }
  };

  // Traduire le rôle
  const translateRole = (role) => {
    switch (role) {
      case 'admin': return 'Administrateur';
      case 'client': return 'Client';
      default: return role;
    }
  };

  // Obtenir l'icône pour le statut
  const getStatusIcon = (status) => {
    switch (status) {
      case 'active': return 'fa-check-circle';
      case 'suspended': return 'fa-ban';
      case 'pending': return 'fa-clock';
      default: return 'fa-user';
    }
  };

  // Ouvrir la modal d'édition
  const handleEdit = (user) => {
    setEditingUser(user);
    setShowEditModal(true);
  };

  // Suspendre un utilisateur
  const handleSuspend = (userId) => {
    setUsers(users.map(user => 
      user.id === userId ? { ...user, status: 'suspended' } : user
    ));
  };

  // Activer un utilisateur
  const handleActivate = (userId) => {
    setUsers(users.map(user => 
      user.id === userId ? { ...user, status: 'active' } : user
    ));
  };

  // Supprimer un utilisateur (soft delete)
  const handleDelete = (userId) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
      setUsers(users.filter(user => user.id !== userId));
    }
  };

  // Sauvegarder les modifications
  const handleSaveEdit = (updatedUser) => {
    setUsers(users.map(user => 
      user.id === updatedUser.id ? updatedUser : user
    ));
    setShowEditModal(false);
    setEditingUser(null);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement des utilisateurs...</p>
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
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Gestion des Utilisateurs</h1>
            <p className="text-gray-600">Gérez tous les utilisateurs de votre plateforme</p>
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
                placeholder="Nom, email ou entreprise"
                className="w-full pl-10 p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Rôle</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i className="fas fa-user-tag text-gray-400"></i>
              </div>
              <select
                className="w-full pl-10 p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
              >
                <option value="all">Tous les rôles</option>
                <option value="admin">Administrateur</option>
                <option value="client">Client</option>
              </select>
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
                <option value="suspended">Suspendu</option>
                <option value="pending">En attente</option>
              </select>
            </div>
          </div>
          <div className="flex items-end">
            <button
              className="w-full bg-gray-100 text-gray-700 py-2.5 px-4 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center"
              onClick={() => {
                setRoleFilter('all');
                setStatusFilter('all');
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
          <div className="text-2xl font-bold text-gray-900">{users.length}</div>
          <div className="text-sm text-gray-500 mt-1">Total utilisateurs</div>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
          <div className="text-2xl font-bold text-gray-900">{users.filter(u => u.role === 'admin').length}</div>
          <div className="text-sm text-gray-500 mt-1">Administrateurs</div>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
          <div className="text-2xl font-bold text-gray-900">{users.filter(u => u.role === 'client').length}</div>
          <div className="text-sm text-gray-500 mt-1">Clients</div>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
          <div className="text-2xl font-bold text-gray-900">{users.filter(u => u.status === 'active').length}</div>
          <div className="text-sm text-gray-500 mt-1">Utilisateurs actifs</div>
        </div>
      </div>

      {/* Résultats et pagination top */}
      <div className="mb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div className="text-sm text-gray-500">
          {filteredUsers.length} {filteredUsers.length === 1 ? 'utilisateur trouvé' : 'utilisateurs trouvés'}
        </div>
        

      </div>

      {/* Affichage tableau ou cartes */}
      {viewMode === 'table' ? (
        /* Tableau des utilisateurs */
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-6">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Utilisateur
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Rôle
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Statut
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Dernière connexion
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Entreprise
                  </th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {currentUsers.length > 0 ? (
                  currentUsers.map((user) => (
                    <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold shadow-sm">
                            {user.name.charAt(0)}
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{user.name}</div>
                            <div className="text-sm text-gray-500">{user.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getRoleClass(user.role)}`}>
                          <i className={`fas ${getRoleIcon(user.role)} mr-1 mt-1`}></i> {translateRole(user.role)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClass(user.status)}`}>
                          <i className={`fas ${getStatusIcon(user.status)} mr-1 mt-1`}></i> {translateStatus(user.status)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <div className="flex items-center">
                          <i className="fas fa-clock text-gray-400 mr-2"></i>
                          {formatDate(user.last_login)}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <div className="flex items-center">
                          <i className="fas fa-building text-gray-400 mr-2"></i>
                          {user.company ? user.company.name : 'Aucune'}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex justify-end space-x-2">
                          <button
                            onClick={() => handleEdit(user)}
                            className="text-blue-600 hover:text-blue-900 p-2 rounded-full hover:bg-blue-50 transition-colors"
                            title="Modifier"
                          >
                            <i className="fas fa-edit w-4 h-4"></i>
                          </button>
                          {user.status === 'active' ? (
                            <button
                              onClick={() => handleSuspend(user.id)}
                              className="text-yellow-600 hover:text-yellow-900 p-2 rounded-full hover:bg-yellow-50 transition-colors"
                              title="Suspendre"
                            >
                              <i className="fas fa-pause w-4 h-4"></i>
                            </button>
                          ) : (
                            <button
                              onClick={() => handleActivate(user.id)}
                              className="text-green-600 hover:text-green-900 p-2 rounded-full hover:bg-green-50 transition-colors"
                              title="Activer"
                            >
                              <i className="fas fa-play w-4 h-4"></i>
                            </button>
                          )}
                          <button
                            onClick={() => handleDelete(user.id)}
                            className="text-red-600 hover:text-red-900 p-2 rounded-full hover:bg-red-50 transition-colors"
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
                    <td colSpan="6" className="px-6 py-8 text-center">
                      <i className="fas fa-users text-4xl text-gray-300 mb-3"></i>
                      <div className="text-gray-500">Aucun utilisateur trouvé</div>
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
          {currentUsers.length > 0 ? (
            currentUsers.map((user) => (
              <div key={user.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-12 w-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-sm">
                      {user.name.charAt(0)}
                    </div>
                    <div className="ml-4">
                      <div className="text-lg font-medium text-gray-900">{user.name}</div>
                      <div className="text-sm text-gray-500">{user.email}</div>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Rôle</div>
                    <div className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getRoleClass(user.role)}`}>
                      <i className={`fas ${getRoleIcon(user.role)} mr-1 mt-1`}></i> {translateRole(user.role)}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Statut</div>
                    <div className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClass(user.status)}`}>
                      <i className={`fas ${getStatusIcon(user.status)} mr-1 mt-1`}></i> {translateStatus(user.status)}
                    </div>
                  </div>
                </div>
                
                <div className="mb-4">
                  <div className="text-xs text-gray-500 mb-1 flex items-center">
                    <i className="fas fa-clock text-gray-400 mr-2"></i>
                    Dernière connexion
                  </div>
                  <div className="text-sm text-gray-900">{formatDate(user.last_login)}</div>
                </div>
                
                <div className="mb-5">
                  <div className="text-xs text-gray-500 mb-1 flex items-center">
                    <i className="fas fa-building text-gray-400 mr-2"></i>
                    Entreprise
                  </div>
                  <div className="text-sm text-gray-900">{user.company ? user.company.name : 'Aucune'}</div>
                </div>
                
                <div className="flex justify-between border-t border-gray-100 pt-4">
                  <button
                    onClick={() => handleEdit(user)}
                    className="text-blue-600 hover:text-blue-900 px-3 py-1 rounded-lg hover:bg-blue-50 transition-colors flex items-center"
                    title="Modifier"
                  >
                    <i className="fas fa-edit mr-1"></i> 
                  </button>
                  {user.status === 'active' ? (
                    <button
                      onClick={() => handleSuspend(user.id)}
                      className="text-yellow-600 hover:text-yellow-900 px-3 py-1 rounded-lg hover:bg-yellow-50 transition-colors flex items-center"
                      title="Suspendre"
                    >
                      <i className="fas fa-pause mr-1"></i> 
                    </button>
                  ) : (
                    <button
                      onClick={() => handleActivate(user.id)}
                      className="text-green-600 hover:text-green-900 px-3 py-1 rounded-lg hover:bg-green-50 transition-colors flex items-center"
                      title="Activer"
                    >
                      <i className="fas fa-play mr-1"></i> 
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(user.id)}
                    className="text-red-600 hover:text-red-900 px-3 py-1 rounded-lg hover:bg-red-50 transition-colors flex items-center"
                    title="Supprimer"
                  >
                    <i className="fas fa-trash mr-1"></i> 
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
              <i className="fas fa-users text-4xl text-gray-300 mb-3"></i>
              <div className="text-gray-500">Aucun utilisateur trouvé</div>
            </div>
          )}
        </div>
      )}

      {/* Pagination bottom */}
      {filteredUsers.length > usersPerPage && (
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
      {showEditModal && editingUser && (
        <EditUserModal
          user={editingUser}
          onSave={handleSaveEdit}
          onClose={() => {
            setShowEditModal(false);
            setEditingUser(null);
          }}
        />
      )}
    </div>
  );
};

// Composant Modal pour l'édition d'utilisateur
const EditUserModal = ({ user, onSave, onClose }) => {
  const [formData, setFormData] = useState(user);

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
          <h2 className="text-xl font-semibold text-gray-900">Modifier l'utilisateur</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-500 p-1 rounded-full hover:bg-gray-100">
            <i className="fas fa-times"></i>
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nom</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Rôle</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="admin">Administrateur</option>
                <option value="client">Client</option>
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
                <option value="suspended">Suspendu</option>
                <option value="pending">En attente</option>
              </select>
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

export default UserManagement;