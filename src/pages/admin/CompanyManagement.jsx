import React, { useState, useEffect } from 'react';

const CompanyManagement = () => {
  const [companies, setCompanies] = useState([]);
  const [filteredCompanies, setFilteredCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sectorFilter, setSectorFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [editingCompany, setEditingCompany] = useState(null);
  const [viewingCompany, setViewingCompany] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'cards'
  const [currentPage, setCurrentPage] = useState(1);
  const companiesPerPage = 6;

  // Simuler la récupération des données depuis l'API
  useEffect(() => {
    const fetchCompanies = async () => {
      setLoading(true);
      
      // Simulation de données basées sur le schéma fourni
      setTimeout(() => {
        const mockCompanies = [
          {
            id: 1,
            user: {
              id: 2,
              name: 'Marie Lambert',
              email: 'marie.lambert@example.com'
            },
            name: 'TechCorp Solutions',
            sector: 'Technologie',
            email: 'contact@techcorp.com',
            phone: '+33 1 23 45 67 89',
            address: '123 Rue de la Tech, 75001 Paris, France',
            website: 'https://www.techcorp.com',
            primary_responsible_name: 'Marie Lambert',
            primary_responsible_email: 'marie.lambert@techcorp.com',
            primary_responsible_phone: '+33 6 12 34 56 78',
            secondary_responsible_name: 'Pierre Dubois',
            secondary_responsible_email: 'pierre.dubois@techcorp.com',
            secondary_responsible_phone: '+33 6 98 76 54 32',
            deleted_at: null,
            created_at: '2023-09-05T14:20:00',
            reviews_count: 15,
            average_rating: 4.7
          },
          {
            id: 2,
            user: {
              id: 3,
              name: 'Pierre Martin',
              email: 'pierre.martin@example.com'
            },
            name: 'Restaurant Le Gourmet',
            sector: 'Restauration',
            email: 'contact@legourmet.com',
            phone: '+33 1 34 56 78 90',
            address: '45 Avenue des Gastronomes, 69002 Lyon, France',
            website: 'https://www.legourmet.com',
            primary_responsible_name: 'Pierre Martin',
            primary_responsible_email: 'pierre.martin@legourmet.com',
            primary_responsible_phone: '+33 6 23 45 67 89',
            secondary_responsible_name: null,
            secondary_responsible_email: null,
            secondary_responsible_phone: null,
            deleted_at: null,
            created_at: '2023-09-10T11:30:00',
            reviews_count: 28,
            average_rating: 4.9
          },
          {
            id: 3,
            user: {
              id: 6,
              name: 'Élodie Petit',
              email: 'elodie.petit@example.com'
            },
            name: 'Design Studio',
            sector: 'Design',
            email: 'info@designstudio.com',
            phone: '+33 1 45 67 89 01',
            address: '78 Boulevard des Créatifs, 13006 Marseille, France',
            website: 'https://www.designstudio.com',
            primary_responsible_name: 'Élodie Petit',
            primary_responsible_email: 'elodie.petit@designstudio.com',
            primary_responsible_phone: '+33 6 34 56 78 90',
            secondary_responsible_name: 'Thomas Leroy',
            secondary_responsible_email: 'thomas.leroy@designstudio.com',
            secondary_responsible_phone: '+33 6 45 67 89 01',
            deleted_at: null,
            created_at: '2023-08-20T14:30:00',
            reviews_count: 9,
            average_rating: 4.5
          },
          {
            id: 4,
            user: {
              id: 7,
              name: 'Marc Dubois',
              email: 'marc.dubois@example.com'
            },
            name: 'Consulting Plus',
            sector: 'Consulting',
            email: 'contact@consultingplus.com',
            phone: '+33 1 56 78 90 12',
            address: '32 Rue des Conseils, 31000 Toulouse, France',
            website: 'https://www.consultingplus.com',
            primary_responsible_name: 'Marc Dubois',
            primary_responsible_email: 'marc.dubois@consultingplus.com',
            primary_responsible_phone: '+33 6 56 78 90 12',
            secondary_responsible_name: 'Sophie Martin',
            secondary_responsible_email: 'sophie.martin@consultingplus.com',
            secondary_responsible_phone: '+33 6 67 89 01 23',
            deleted_at: '2023-10-10T09:15:00',
            created_at: '2023-09-15T16:45:00',
            reviews_count: 5,
            average_rating: 4.2
          },
          {
            id: 5,
            user: {
              id: 10,
              name: 'Julie Martinez',
              email: 'julie.martinez@example.com'
            },
            name: 'Marketing Pro',
            sector: 'Marketing',
            email: 'info@marketingpro.com',
            phone: '+33 1 67 89 01 23',
            address: '56 Avenue du Marketing, 33000 Bordeaux, France',
            website: 'https://www.marketingpro.com',
            primary_responsible_name: 'Julie Martinez',
            primary_responsible_email: 'julie.martinez@marketingpro.com',
            primary_responsible_phone: '+33 6 78 90 12 34',
            secondary_responsible_name: null,
            secondary_responsible_email: null,
            secondary_responsible_phone: null,
            deleted_at: null,
            created_at: '2023-09-25T10:15:00',
            reviews_count: 12,
            average_rating: 4.8
          },
          {
            id: 6,
            user: {
              id: 11,
              name: 'David Garcia',
              email: 'david.garcia@example.com'
            },
            name: 'Tech Solutions',
            sector: 'Technologie',
            email: 'contact@techsolutions.com',
            phone: '+33 1 78 90 12 34',
            address: '90 Rue de l Innovation, 59000 Lille, France',
            website: 'https://www.techsolutions.com',
            primary_responsible_name: 'David Garcia',
            primary_responsible_email: 'david.garcia@techsolutions.com',
            primary_responsible_phone: '+33 6 89 01 23 45',
            secondary_responsible_name: 'Laura Petit',
            secondary_responsible_email: 'laura.petit@techsolutions.com',
            secondary_responsible_phone: '+33 6 90 12 34 56',
            deleted_at: null,
            created_at: '2023-08-30T09:45:00',
            reviews_count: 20,
            average_rating: 4.6
          },
          {
            id: 7,
            user: null,
            name: 'Hôtel BelleVue',
            sector: 'Hôtellerie',
            email: 'accueil@hotelbellevue.com',
            phone: '+33 1 89 01 23 45',
            address: '123 Avenue de la Mer, 06000 Nice, France',
            website: 'https://www.hotelbellevue.com',
            primary_responsible_name: 'Michel Durand',
            primary_responsible_email: 'michel.durand@hotelbellevue.com',
            primary_responsible_phone: '+33 6 01 23 45 67',
            secondary_responsible_name: 'Céline Moreau',
            secondary_responsible_email: 'celine.moreau@hotelbellevue.com',
            secondary_responsible_phone: '+33 6 12 34 56 78',
            deleted_at: null,
            created_at: '2023-10-05T11:20:00',
            reviews_count: 7,
            average_rating: 4.3
          },
          {
            id: 8,
            user: {
              id: 4,
              name: 'Sophie Leroux',
              email: 'sophie.leroux@example.com'
            },
            name: 'Fitness Center',
            sector: 'Sport',
            email: 'info@fitnesscenter.com',
            phone: '+33 1 90 12 34 56',
            address: '67 Rue du Sport, 44000 Nantes, France',
            website: 'https://www.fitnesscenter.com',
            primary_responsible_name: 'Sophie Leroux',
            primary_responsible_email: 'sophie.leroux@fitnesscenter.com',
            primary_responsible_phone: '+33 6 23 45 67 89',
            secondary_responsible_name: null,
            secondary_responsible_email: null,
            secondary_responsible_phone: null,
            deleted_at: null,
            created_at: '2023-10-20T08:45:00',
            reviews_count: 3,
            average_rating: 4.1
          }
        ];
        
        setCompanies(mockCompanies);
        setFilteredCompanies(mockCompanies);
        setLoading(false);
      }, 1000);
    };

    fetchCompanies();
  }, []);

  // Filtrer les entreprises en fonction des critères
  useEffect(() => {
    let result = companies;
    
    // Filtre par secteur
    if (sectorFilter !== 'all') {
      result = result.filter(company => company.sector === sectorFilter);
    }
    
    // Filtre par statut
    if (statusFilter !== 'all') {
      if (statusFilter === 'active') {
        result = result.filter(company => company.deleted_at === null);
      } else if (statusFilter === 'deleted') {
        result = result.filter(company => company.deleted_at !== null);
      }
    }
    
    // Filtre par recherche
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(company => 
        company.name.toLowerCase().includes(term) || 
        company.email.toLowerCase().includes(term) ||
        (company.user && company.user.name.toLowerCase().includes(term))
      );
    }
    
    setFilteredCompanies(result);
    setCurrentPage(1); // Reset à la première page lors du filtrage
  }, [companies, sectorFilter, statusFilter, searchTerm]);

  // Pagination
  const indexOfLastCompany = currentPage * companiesPerPage;
  const indexOfFirstCompany = indexOfLastCompany - companiesPerPage;
  const currentCompanies = filteredCompanies.slice(indexOfFirstCompany, indexOfLastCompany);
  const totalPages = Math.ceil(filteredCompanies.length / companiesPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // Formater la date
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }).format(date);
  };

  // Obtenir les secteurs uniques pour le filtre
  const sectors = [...new Set(companies.map(company => company.sector))];

  // Obtenir la classe CSS pour le statut
  const getStatusClass = (deletedAt) => {
    return deletedAt ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800';
  };

  // Traduire le statut
  const translateStatus = (deletedAt) => {
    return deletedAt ? 'Supprimée' : 'Active';
  };

  // Obtenir l'icône pour le statut
  const getStatusIcon = (deletedAt) => {
    return deletedAt ? 'fa-times-circle' : 'fa-check-circle';
  };

  // Ouvrir la modal d'édition
  const handleEdit = (company) => {
    setEditingCompany(company);
    setShowEditModal(true);
  };

  // Ouvrir la modal de visualisation
  const handleView = (company) => {
    setViewingCompany(company);
    setShowViewModal(true);
  };

  // Supprimer une entreprise (soft delete)
  const handleDelete = (companyId) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette entreprise ?')) {
      setCompanies(companies.map(company => 
        company.id === companyId ? { ...company, deleted_at: new Date().toISOString() } : company
      ));
    }
  };

  // Restaurer une entreprise
  const handleRestore = (companyId) => {
    setCompanies(companies.map(company => 
      company.id === companyId ? { ...company, deleted_at: null } : company
    ));
  };

  // Sauvegarder les modifications
  const handleSaveEdit = (updatedCompany) => {
    setCompanies(companies.map(company => 
      company.id === updatedCompany.id ? updatedCompany : company
    ));
    setShowEditModal(false);
    setEditingCompany(null);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement des entreprises...</p>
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
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Gestion des Entreprises</h1>
            <p className="text-gray-600">Gérez toutes les entreprises de votre plateforme</p>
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
                placeholder="Nom, email ou propriétaire"
                className="w-full pl-10 p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Secteur</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i className="fas fa-industry text-gray-400"></i>
              </div>
              <select
                className="w-full pl-10 p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={sectorFilter}
                onChange={(e) => setSectorFilter(e.target.value)}
              >
                <option value="all">Tous les secteurs</option>
                {sectors.map(sector => (
                  <option key={sector} value={sector}>{sector}</option>
                ))}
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
                <option value="active">Actives</option>
                <option value="deleted">Supprimées</option>
              </select>
            </div>
          </div>
          <div className="flex items-end">
            <button
              className="w-full bg-gray-100 text-gray-700 py-2.5 px-4 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center"
              onClick={() => {
                setSectorFilter('all');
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
          <div className="text-2xl font-bold text-gray-900">{companies.length}</div>
          <div className="text-sm text-gray-500 mt-1">Total entreprises</div>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
          <div className="text-2xl font-bold text-gray-900">{companies.filter(c => c.deleted_at === null).length}</div>
          <div className="text-sm text-gray-500 mt-1">Entreprises actives</div>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
          <div className="text-2xl font-bold text-gray-900">{companies.filter(c => c.deleted_at !== null).length}</div>
          <div className="text-sm text-gray-500 mt-1">Entreprises supprimées</div>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
          <div className="text-2xl font-bold text-gray-900">{companies.filter(c => c.user !== null).length}</div>
          <div className="text-sm text-gray-500 mt-1">Avec propriétaire</div>
        </div>
      </div>

      {/* Résultats et pagination top */}
      <div className="mb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div className="text-sm text-gray-500">
          {filteredCompanies.length} {filteredCompanies.length === 1 ? 'entreprise trouvée' : 'entreprises trouvées'}
        </div>
        
        {filteredCompanies.length > companiesPerPage && (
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
        /* Tableau des entreprises */
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-6">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Entreprise
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Secteur
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Contact
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Propriétaire
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Statut
                  </th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {currentCompanies.length > 0 ? (
                  currentCompanies.map((company) => (
                    <tr key={company.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold shadow-sm">
                            {company.name.charAt(0)}
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{company.name}</div>
                            <div className="text-sm text-gray-500">{company.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{company.sector}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{company.phone}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {company.user ? (
                          <div>
                            <div className="text-sm font-medium text-gray-900">{company.user.name}</div>
                            <div className="text-sm text-gray-500">{company.user.email}</div>
                          </div>
                        ) : (
                          <span className="text-sm text-gray-500">Aucun</span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClass(company.deleted_at)}`}>
                          <i className={`fas ${getStatusIcon(company.deleted_at)} mr-1`}></i> {translateStatus(company.deleted_at)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex justify-end space-x-2">
                          <button
                            onClick={() => handleView(company)}
                            className="text-blue-600 hover:text-blue-900 p-2 rounded-full hover:bg-blue-50 transition-colors"
                            title="Voir détails"
                          >
                            <i className="fas fa-eye w-4 h-4"></i>
                          </button>
                          <button
                            onClick={() => handleEdit(company)}
                            className="text-indigo-600 hover:text-indigo-900 p-2 rounded-full hover:bg-indigo-50 transition-colors"
                            title="Éditer"
                          >
                            <i className="fas fa-edit w-4 h-4"></i>
                          </button>
                          {company.deleted_at ? (
                            <button
                              onClick={() => handleRestore(company.id)}
                              className="text-green-600 hover:text-green-900 p-2 rounded-full hover:bg-green-50 transition-colors"
                              title="Restaurer"
                            >
                              <i className="fas fa-undo w-4 h-4"></i>
                            </button>
                          ) : (
                            <button
                              onClick={() => handleDelete(company.id)}
                              className="text-red-600 hover:text-red-900 p-2 rounded-full hover:bg-red-50 transition-colors"
                              title="Supprimer"
                            >
                              <i className="fas fa-trash w-4 h-4"></i>
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="px-6 py-8 text-center">
                      <i className="fas fa-building text-4xl text-gray-300 mb-3"></i>
                      <div className="text-gray-500">Aucune entreprise trouvée</div>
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
          {currentCompanies.length > 0 ? (
            currentCompanies.map((company) => (
              <div key={company.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-12 w-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-sm">
                      {company.name.charAt(0)}
                    </div>
                    <div className="ml-4">
                      <div className="text-lg font-medium text-gray-900">{company.name}</div>
                      <div className="text-sm text-gray-500">{company.sector}</div>
                    </div>
                  </div>
                  <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClass(company.deleted_at)}`}>
                    <i className={`fas ${getStatusIcon(company.deleted_at)} mr-1`}></i> {translateStatus(company.deleted_at)}
                  </span>
                </div>
                
                <div className="mb-4">
                  <div className="text-xs text-gray-500 mb-1 flex items-center">
                    <i className="fas fa-envelope text-gray-400 mr-2"></i>
                    Email
                  </div>
                  <div className="text-sm text-gray-900 truncate">{company.email}</div>
                </div>
                
                <div className="mb-4">
                  <div className="text-xs text-gray-500 mb-1 flex items-center">
                    <i className="fas fa-phone text-gray-400 mr-2"></i>
                    Téléphone
                  </div>
                  <div className="text-sm text-gray-900">{company.phone}</div>
                </div>
                
                <div className="mb-5">
                  <div className="text-xs text-gray-500 mb-1 flex items-center">
                    <i className="fas fa-user text-gray-400 mr-2"></i>
                    Propriétaire
                  </div>
                  <div className="text-sm text-gray-900">
                    {company.user ? company.user.name : 'Aucun propriétaire'}
                  </div>
                </div>
                
                <div className="flex justify-between border-t border-gray-100 pt-4">
                  <button
                    onClick={() => handleView(company)}
                    className="text-blue-600 hover:text-blue-900 px-3 py-1 rounded-lg hover:bg-blue-50 transition-colors flex items-center"
                    title="Voir détails"
                  >
                    <i className="fas fa-eye mr-1"></i> Détails
                  </button>
                  <button
                    onClick={() => handleEdit(company)}
                    className="text-indigo-600 hover:text-indigo-900 px-3 py-1 rounded-lg hover:bg-indigo-50 transition-colors flex items-center"
                    title="Éditer"
                  >
                    <i className="fas fa-edit mr-1"></i> Éditer
                  </button>
                  {company.deleted_at ? (
                    <button
                      onClick={() => handleRestore(company.id)}
                      className="text-green-600 hover:text-green-900 px-3 py-1 rounded-lg hover:bg-green-50 transition-colors flex items-center"
                      title="Restaurer"
                    >
                      <i className="fas fa-undo mr-1"></i> Restaurer
                    </button>
                  ) : (
                    <button
                      onClick={() => handleDelete(company.id)}
                      className="text-red-600 hover:text-red-900 px-3 py-1 rounded-lg hover:bg-red-50 transition-colors flex items-center"
                      title="Supprimer"
                    >
                      <i className="fas fa-trash mr-1"></i> Supprimer
                    </button>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
              <i className="fas fa-building text-4xl text-gray-300 mb-3"></i>
              <div className="text-gray-500">Aucune entreprise trouvée</div>
            </div>
          )}
        </div>
      )}

      {/* Pagination bottom */}
      {filteredCompanies.length > companiesPerPage && (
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
      {showViewModal && viewingCompany && (
        <ViewCompanyModal
          company={viewingCompany}
          onClose={() => {
            setShowViewModal(false);
            setViewingCompany(null);
          }}
        />
      )}

      {/* Modal d'édition */}
      {showEditModal && editingCompany && (
        <EditCompanyModal
          company={editingCompany}
          onSave={handleSaveEdit}
          onClose={() => {
            setShowEditModal(false);
            setEditingCompany(null);
          }}
        />
      )}
    </div>
  );
};

// Composant Modal pour la visualisation d'entreprise
const ViewCompanyModal = ({ company, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-900">Détails de l'entreprise</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-500 p-1 rounded-full hover:bg-gray-100">
            <i className="fas fa-times"></i>
          </button>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Informations générales</h3>
              
              <div className="mb-4">
                <div className="text-sm text-gray-500 mb-1">Nom de l'entreprise</div>
                <div className="text-sm font-medium text-gray-900">{company.name}</div>
              </div>
              
              <div className="mb-4">
                <div className="text-sm text-gray-500 mb-1">Secteur d'activité</div>
                <div className="text-sm font-medium text-gray-900">{company.sector}</div>
              </div>
              
              <div className="mb-4">
                <div className="text-sm text-gray-500 mb-1">Email</div>
                <div className="text-sm font-medium text-gray-900">{company.email}</div>
              </div>
              
              <div className="mb-4">
                <div className="text-sm text-gray-500 mb-1">Téléphone</div>
                <div className="text-sm font-medium text-gray-900">{company.phone}</div>
              </div>
              
              <div className="mb-4">
                <div className="text-sm text-gray-500 mb-1">Site web</div>
                <div className="text-sm font-medium text-blue-600">
                  <a href={company.website} target="_blank" rel="noopener noreferrer">{company.website}</a>
                </div>
              </div>
              
              <div className="mb-4">
                <div className="text-sm text-gray-500 mb-1">Propriétaire</div>
                <div className="text-sm font-medium text-gray-900">
                  {company.user ? `${company.user.name} (${company.user.email})` : 'Aucun propriétaire'}
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Responsables</h3>
              
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Responsable principal</h4>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="mb-2">
                    <div className="text-sm text-gray-500">Nom</div>
                    <div className="text-sm font-medium text-gray-900">{company.primary_responsible_name}</div>
                  </div>
                  <div className="mb-2">
                    <div className="text-sm text-gray-500">Email</div>
                    <div className="text-sm font-medium text-gray-900">{company.primary_responsible_email}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Téléphone</div>
                    <div className="text-sm font-medium text-gray-900">{company.primary_responsible_phone}</div>
                  </div>
                </div>
              </div>
              
              {company.secondary_responsible_name && (
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Responsable secondaire</h4>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="mb-2">
                      <div className="text-sm text-gray-500">Nom</div>
                      <div className="text-sm font-medium text-gray-900">{company.secondary_responsible_name}</div>
                    </div>
                    <div className="mb-2">
                      <div className="text-sm text-gray-500">Email</div>
                      <div className="text-sm font-medium text-gray-900">{company.secondary_responsible_email}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Téléphone</div>
                      <div className="text-sm font-medium text-gray-900">{company.secondary_responsible_phone}</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
          
          <div className="mt-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Adresse</h3>
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="text-sm text-gray-900">{company.address}</div>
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

// Composant Modal pour l'édition d'entreprise
const EditCompanyModal = ({ company, onSave, onClose }) => {
  const [formData, setFormData] = useState(company);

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
      <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-900">Modifier l'entreprise</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-500 p-1 rounded-full hover:bg-gray-100">
            <i className="fas fa-times"></i>
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nom de l'entreprise</label>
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
              <label className="block text-sm font-medium text-gray-700 mb-1">Secteur d'activité</label>
              <input
                type="text"
                name="sector"
                value={formData.sector}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Site web</label>
              <input
                type="url"
                name="website"
                value={formData.website}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="https://www.example.com"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Adresse</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                rows={3}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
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

export default CompanyManagement;