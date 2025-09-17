import React, { useState, useEffect } from 'react';

const ClientCompanies = () => {
  const [companies, setCompanies] = useState([]);
  const [templates, setTemplates] = useState([]);
  const [designers, setDesigners] = useState([]);
  const [filteredCompanies, setFilteredCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [editingCompany, setEditingCompany] = useState(null);
  const [viewingCompany, setViewingCompany] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [companyToDelete, setCompanyToDelete] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newCompany, setNewCompany] = useState({
    name: '',
    sector: '',
    email: '',
    phone: '',
    address: '',
    website: '',
    primary_responsible: '',
    secondary_responsible: '',
    template_id: '',
    status: 'active'
  });
  const [pageBuilderData, setPageBuilderData] = useState({});

  // Données de démonstration étendues
  const mockCompanies = [
    {
      id: 1,
      user_id: 1,
      name: 'TechCorp Solutions',
      sector: 'Technologie',
      email: 'contact@techcorp.com',
      phone: '+33 1 23 45 67 89',
      address: '123 Rue de la Tech, 75001 Paris, France',
      website: 'https://www.techcorp.com',
      primary_responsible: 'Marie Lambert',
      secondary_responsible: 'Pierre Dubois',
      slug: 'techcorp-solutions',
      template_id: 1,
      qr_code: 'qr_techcorp_12345',
      status: 'active',
      created_at: '2023-09-05T14:20:00',
      updated_at: '2023-09-05T14:20:00',
      total_reviews: 45,
      average_rating: 4.9,
      reviews: [
        { rating: 5, sentiment: 'positive' },
        { rating: 4, sentiment: 'positive' },
        { rating: 5, sentiment: 'positive' },
        { rating: 5, sentiment: 'positive' },
        { rating: 4, sentiment: 'positive' }
      ],
      template: {
        id: 1,
        name: 'Template Pro',
        type: 'pro',
        designer_id: 1,
        description: 'Template professionnel avec options avancées'
      }
    },
    {
      id: 2,
      user_id: 1,
      name: 'Restaurant Le Gourmet',
      sector: 'Restauration',
      email: 'contact@legourmet.com',
      phone: '+33 1 34 56 78 90',
      address: '45 Avenue des Gastronomes, 69002 Lyon, France',
      website: 'https://www.legourmet.com',
      primary_responsible: 'Marie Lambert',
      secondary_responsible: null,
      slug: 'restaurant-le-gourmet',
      template_id: 2,
      qr_code: 'qr_legourmet_67890',
      status: 'active',
      created_at: '2023-09-10T11:30:00',
      updated_at: '2023-09-10T11:30:00',
      total_reviews: 28,
      average_rating: 4.7,
      reviews: [
        { rating: 5, sentiment: 'positive' },
        { rating: 4, sentiment: 'positive' },
        { rating: 5, sentiment: 'positive' },
        { rating: 4, sentiment: 'positive' },
        { rating: 5, sentiment: 'positive' }
      ],
      template: {
        id: 2,
        name: 'Template Restaurant',
        type: 'pro',
        designer_id: 2,
        description: 'Template spécialisé pour restaurants'
      }
    },
    {
      id: 3,
      user_id: 1,
      name: 'Design Studio',
      sector: 'Design',
      email: 'info@designstudio.com',
      phone: '+33 1 45 67 89 01',
      address: '78 Boulevard des Créatifs, 13006 Marseille, France',
      website: 'https://www.designstudio.com',
      primary_responsible: 'Marie Lambert',
      secondary_responsible: 'Thomas Leroy',
      slug: 'design-studio',
      template_id: 3,
      qr_code: 'qr_designstudio_54321',
      status: 'active',
      created_at: '2023-08-20T14:30:00',
      updated_at: '2023-08-20T14:30:00',
      total_reviews: 32,
      average_rating: 4.6,
      reviews: [
        { rating: 5, sentiment: 'positive' },
        { rating: 4, sentiment: 'positive' },
        { rating: 4, sentiment: 'positive' },
        { rating: 5, sentiment: 'positive' },
        { rating: 4, sentiment: 'positive' }
      ],
      template: {
        id: 3,
        name: 'Template Creative',
        type: 'enterprise',
        designer_id: 1,
        description: 'Template créatif pour agences design'
      }
    }
  ];

  const mockTemplates = [
    {
      id: 1,
      name: 'Template Pro',
      type: 'pro',
      designer_id: 1,
      description: 'Template professionnel avec options avancées',
      created_at: '2023-01-15T10:30:00',
      updated_at: '2023-01-15T10:30:00'
    },
    {
      id: 2,
      name: 'Template Restaurant',
      type: 'pro',
      designer_id: 2,
      description: 'Template spécialisé pour restaurants',
      created_at: '2023-02-20T14:45:00',
      updated_at: '2023-02-20T14:45:00'
    },
    {
      id: 3,
      name: 'Template Creative',
      type: 'enterprise',
      designer_id: 1,
      description: 'Template créatif pour agences design',
      created_at: '2023-03-10T09:15:00',
      updated_at: '2023-03-10T09:15:00'
    },
    {
      id: 4,
      name: 'Template Basic',
      type: 'free',
      designer_id: null,
      description: 'Template gratuit avec fonctionnalités de base',
      created_at: '2023-01-01T08:00:00',
      updated_at: '2023-01-01T08:00:00'
    }
  ];

  const mockDesigners = [
    {
      id: 1,
      name: 'Design Agency Paris',
      email: 'contact@designagencyparis.com',
      phone: '+33 1 23 45 67 89',
      portfolio_link: 'https://portfolio.designagencyparis.com',
      status: 'active',
      created_at: '2022-05-10T11:20:00',
      updated_at: '2022-05-10T11:20:00'
    },
    {
      id: 2,
      name: 'UI/UX Studio Lyon',
      email: 'hello@uiuxlyon.com',
      phone: '+33 4 56 78 90 12',
      portfolio_link: 'https://uiuxlyon.com/portfolio',
      status: 'active',
      created_at: '2022-07-15T14:30:00',
      updated_at: '2022-07-15T14:30:00'
    }
  ];

  const mockPageBuilder = [
    {
      id: 1,
      company_id: 1,
      template_id: 1,
      custom_css: '.header { background: #007bff; }',
      custom_js: 'console.log("Custom script");',
      custom_content: { 
        sections: [
          { type: 'hero', title: 'Bienvenue chez TechCorp', subtitle: 'Solutions innovantes' },
          { type: 'services', items: ['Développement', 'Design', 'Consulting'] }
        ] 
      },
      status: 'active',
      created_at: '2023-09-06T10:15:00',
      updated_at: '2023-09-06T10:15:00'
    },
    {
      id: 2,
      company_id: 2,
      template_id: 2,
      custom_css: '.header { background: #ff6b6b; }',
      custom_js: '',
      custom_content: { 
        sections: [
          { type: 'hero', title: 'Restaurant Le Gourmet', subtitle: 'Cuisine gastronomique' },
          { type: 'menu', items: ['Entrées', 'Plats principaux', 'Desserts'] }
        ] 
      },
      status: 'active',
      created_at: '2023-09-11T11:45:00',
      updated_at: '2023-09-11T11:45:00'
    }
  ];

  // Simuler la récupération des données
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setTimeout(() => {
        setCompanies(mockCompanies);
        setFilteredCompanies(mockCompanies);
        setTemplates(mockTemplates);
        setDesigners(mockDesigners);
        
        // Préparer les données du page builder
        const pageBuilderMap = {};
        mockPageBuilder.forEach(page => {
          pageBuilderMap[page.company_id] = page;
        });
        setPageBuilderData(pageBuilderMap);
        
        setLoading(false);
      }, 1000);
    };

    fetchData();
  }, []);

  // Filtrer les entreprises
  useEffect(() => {
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      const filtered = companies.filter(company =>
        company.name.toLowerCase().includes(term) ||
        company.sector.toLowerCase().includes(term) ||
        company.email.toLowerCase().includes(term)
      );
      setFilteredCompanies(filtered);
    } else {
      setFilteredCompanies(companies);
    }
  }, [searchTerm, companies]);

  // Afficher les étoiles de notation
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <i
        key={i}
        className={`fas fa-star ${i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'}`}
      ></i>
    ));
  };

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

  // Générer un slug à partir d'un nom
  const generateSlug = (name) => {
    return name
      .toLowerCase()
      .replace(/[^\w ]+/g, '')
      .replace(/ +/g, '-');
  };

  // Générer un QR code (simulé)
  const generateQRCode = (companyId, companyName) => {
    return `qr_${generateSlug(companyName)}_${companyId}`;
  };

  // Ouvrir la modal d'édition
  const handleEdit = (company) => {
    setEditingCompany(company);
    setShowEditModal(true);
  };

  // Ouvrir la modal de création
  const handleCreate = () => {
    setNewCompany({
      name: '',
      sector: '',
      email: '',
      phone: '',
      address: '',
      website: '',
      primary_responsible: '',
      secondary_responsible: '',
      template_id: '',
      status: 'active'
    });
    setShowCreateModal(true);
  };

  // Ouvrir la modal de visualisation
  const handleView = (company) => {
    setViewingCompany(company);
    setShowViewModal(true);
  };

  // Confirmer la suppression
  const handleDelete = (company) => {
    setCompanyToDelete(company);
    setShowDeleteConfirm(true);
  };

  // Supprimer une entreprise
  const confirmDelete = () => {
    if (companyToDelete) {
      setCompanies(companies.filter(c => c.id !== companyToDelete.id));
      setShowDeleteConfirm(false);
      setCompanyToDelete(null);
    }
  };

  // Sauvegarder les modifications
  const handleSaveEdit = (updatedCompany) => {
    setCompanies(companies.map(company =>
      company.id === updatedCompany.id ? updatedCompany : company
    ));
    setShowEditModal(false);
    setEditingCompany(null);
  };

  // Créer une nouvelle entreprise
  const handleCreateCompany = () => {
    const newCompanyData = {
      ...newCompany,
      id: Math.max(...companies.map(c => c.id)) + 1,
      slug: generateSlug(newCompany.name),
      qr_code: generateQRCode(Math.max(...companies.map(c => c.id)) + 1, newCompany.name),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      total_reviews: 0,
      average_rating: 0,
      reviews: [],
      template: templates.find(t => t.id === parseInt(newCompany.template_id)) || null
    };

    setCompanies([...companies, newCompanyData]);
    setShowCreateModal(false);
    setNewCompany({
      name: '',
      sector: '',
      email: '',
      phone: '',
      address: '',
      website: '',
      primary_responsible: '',
      secondary_responsible: '',
      template_id: '',
      status: 'active'
    });
  };

  // Gérer le changement dans le formulaire de création
  const handleNewCompanyChange = (e) => {
    const { name, value } = e.target;
    setNewCompany(prev => ({ ...prev, [name]: value }));
  };

  // Gérer le changement dans le formulaire d'édition
  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditingCompany(prev => ({ ...prev, [name]: value }));
  };

  // Obtenir le nom du designer à partir de l'ID
  const getDesignerName = (designerId) => {
    const designer = designers.find(d => d.id === designerId);
    return designer ? designer.name : 'Non assigné';
  };

  // Obtenir le type de template en français
  const getTemplateType = (type) => {
    const types = {
      'free': 'Gratuit',
      'pro': 'Professionnel',
      'enterprise': 'Entreprise'
    };
    return types[type] || type;
  };

  // Copier le lien public dans le presse-papier
  const copyPublicLink = (slug) => {
    const publicUrl = `${window.location.origin}/company/${slug}`;
    navigator.clipboard.writeText(publicUrl)
      .then(() => {
        alert('Lien copié dans le presse-papier !');
      })
      .catch(err => {
        console.error('Erreur lors de la copie : ', err);
      });
  };

  // Télécharger le QR code
  const downloadQRCode = (company) => {
    // Simulation de téléchargement
    alert(`Téléchargement du QR code pour ${company.name}`);
    // En réalité, on générerait ou téléchargerait l'image du QR code
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement de vos entreprises...</p>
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
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Mes Entreprises</h1>
            <p className="text-gray-600">Gérez toutes vos entreprises en un seul endroit</p>
          </div>
          <div className="mt-4 lg:mt-0 flex gap-2">
            <button 
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              onClick={handleCreate}
            >
              <i className="fas fa-plus-circle mr-2"></i>Nouvelle entreprise
            </button>
          </div>
        </div>
      </div>

      {/* Barre de recherche et filtres */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Rechercher</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i className="fas fa-search text-gray-400"></i>
              </div>
              <input
                type="text"
                placeholder="Rechercher par nom, secteur ou email..."
                className="w-full pl-10 p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="flex items-end">
            <div className="flex gap-2">
              <button
                className={`px-4 py-2.5 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'}`}
                onClick={() => setViewMode('grid')}
              >
                <i className="fas fa-th-large"></i>
              </button>
              <button
                className={`px-4 py-2.5 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'}`}
                onClick={() => setViewMode('list')}
              >
                <i className="fas fa-list"></i>
              </button>
            </div>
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
          <div className="text-2xl font-bold text-gray-900">
            {companies.reduce((total, company) => total + company.total_reviews, 0)}
          </div>
          <div className="text-sm text-gray-500 mt-1">Total avis</div>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
          <div className="text-2xl font-bold text-gray-900">
            {companies.length > 0 
              ? (companies.reduce((total, company) => total + company.average_rating, 0) / companies.length).toFixed(1)
              : '0.0'
            }
          </div>
          <div className="text-sm text-gray-500 mt-1">Moyenne générale</div>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
          <div className="text-2xl font-bold text-gray-900">
            {companies.filter(c => c.total_reviews > 0).length}
          </div>
          <div className="text-sm text-gray-500 mt-1">Avec des avis</div>
        </div>
      </div>

      {/* Résultats */}
      <div className="mb-4 flex justify-between items-center">
        <div className="text-sm text-gray-500">
          {filteredCompanies.length} {filteredCompanies.length === 1 ? 'entreprise trouvée' : 'entreprises trouvées'}
        </div>
      </div>

      {/* Affichage grid ou list */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          {filteredCompanies.map((company) => (
            <CompanyCard
              key={company.id}
              company={company}
              onEdit={handleEdit}
              onView={handleView}
              onDelete={handleDelete}
              renderStars={renderStars}
              formatDate={formatDate}
              onCopyLink={copyPublicLink}
              onDownloadQR={downloadQRCode}
              getDesignerName={getDesignerName}
              getTemplateType={getTemplateType}
            />
          ))}
        </div>
      ) : (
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
                    Template
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Avis
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Note moyenne
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Créée le
                  </th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredCompanies.map((company) => (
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
                      <div className="text-sm text-gray-900">
                        {company.template ? company.template.name : 'Aucun'}
                      </div>
                      <div className="text-xs text-gray-500">
                        {company.template ? getTemplateType(company.template.type) : ''}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{company.total_reviews} avis</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        {renderStars(company.average_rating)}
                        <span className="ml-2 text-sm text-gray-600">({company.average_rating})</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDate(company.created_at)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex justify-end space-x-2">
                        <button
                          onClick={() => copyPublicLink(company.slug)}
                          className="text-green-600 hover:text-green-900 p-2 rounded-full hover:bg-green-50 transition-colors"
                          title="Copier le lien public"
                        >
                          <i className="fas fa-link w-4 h-4"></i>
                        </button>
                        <button
                          onClick={() => downloadQRCode(company)}
                          className="text-purple-600 hover:text-purple-900 p-2 rounded-full hover:bg-purple-50 transition-colors"
                          title="Télécharger QR code"
                        >
                          <i className="fas fa-qrcode w-4 h-4"></i>
                        </button>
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
                        <button
                          onClick={() => handleDelete(company)}
                          className="text-red-600 hover:text-red-900 p-2 rounded-full hover:bg-red-50 transition-colors"
                          title="Supprimer"
                        >
                          <i className="fas fa-trash w-4 h-4"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Message si aucune entreprise */}
      {filteredCompanies.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
          <i className="fas fa-building text-4xl text-gray-300 mb-4"></i>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Aucune entreprise</h3>
          <p className="text-gray-500 mb-6">Vous n'avez pas encore créé d'entreprise.</p>
          <button 
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            onClick={handleCreate}
          >
            <i className="fas fa-plus-circle mr-2"></i>Créer votre première entreprise
          </button>
        </div>
      )}

      {/* Modals */}
      {showViewModal && viewingCompany && (
        <ViewCompanyModal
          company={viewingCompany}
          onClose={() => {
            setShowViewModal(false);
            setViewingCompany(null);
          }}
          renderStars={renderStars}
          formatDate={formatDate}
          pageBuilderData={pageBuilderData[viewingCompany.id]}
          getDesignerName={getDesignerName}
          getTemplateType={getTemplateType}
          onCopyLink={copyPublicLink}
          onDownloadQR={downloadQRCode}
        />
      )}

      {showEditModal && editingCompany && (
        <EditCompanyModal
          company={editingCompany}
          onSave={handleSaveEdit}
          onClose={() => {
            setShowEditModal(false);
            setEditingCompany(null);
          }}
          templates={templates}
          onChange={handleEditChange}
        />
      )}

      {showCreateModal && (
        <CreateCompanyModal
          company={newCompany}
          onSave={handleCreateCompany}
          onClose={() => setShowCreateModal(false)}
          onChange={handleNewCompanyChange}
          templates={templates}
        />
      )}

      {showDeleteConfirm && companyToDelete && (
        <DeleteConfirmModal
          company={companyToDelete}
          onConfirm={confirmDelete}
          onCancel={() => {
            setShowDeleteConfirm(false);
            setCompanyToDelete(null);
          }}
        />
      )}
    </div>
  );
};

// Composant Carte Entreprise
const CompanyCard = ({ 
  company, 
  onEdit, 
  onView, 
  onDelete, 
  renderStars, 
  formatDate, 
  onCopyLink,
  onDownloadQR,
  getDesignerName,
  getTemplateType
}) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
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
        <div className="flex space-x-1">
          <button
            onClick={() => onCopyLink(company.slug)}
            className="text-green-600 hover:text-green-900 p-2 rounded-full hover:bg-green-50 transition-colors"
            title="Copier le lien public"
          >
            <i className="fas fa-link w-4 h-4"></i>
          </button>
          <button
            onClick={() => onDownloadQR(company)}
            className="text-purple-600 hover:text-purple-900 p-2 rounded-full hover:bg-purple-50 transition-colors"
            title="Télécharger QR code"
          >
            <i className="fas fa-qrcode w-4 h-4"></i>
          </button>
          <button
            onClick={() => onView(company)}
            className="text-blue-600 hover:text-blue-900 p-2 rounded-full hover:bg-blue-50 transition-colors"
            title="Voir détails"
          >
            <i className="fas fa-eye w-4 h-4"></i>
          </button>
          <button
            onClick={() => onEdit(company)}
            className="text-indigo-600 hover:text-indigo-900 p-2 rounded-full hover:bg-indigo-50 transition-colors"
            title="Éditer"
          >
            <i className="fas fa-edit w-4 h-4"></i>
          </button>
          <button
            onClick={() => onDelete(company)}
            className="text-red-600 hover:text-red-900 p-2 rounded-full hover:bg-red-50 transition-colors"
            title="Supprimer"
          >
            <i className="fas fa-trash w-4 h-4"></i>
          </button>
        </div>
      </div>

      <div className="mb-4">
        <div className="text-sm text-gray-500 mb-1">Contact</div>
        <div className="text-sm text-gray-900">{company.email}</div>
        <div className="text-sm text-gray-900">{company.phone}</div>
      </div>

      <div className="mb-4">
        <div className="text-sm text-gray-500 mb-1">Template</div>
        <div className="text-sm text-gray-900">
          {company.template ? company.template.name : 'Aucun template'}
        </div>
        <div className="text-xs text-gray-500">
          {company.template ? `${getTemplateType(company.template.type)} • ${getDesignerName(company.template.designer_id)}` : ''}
        </div>
      </div>

      <div className="mb-4">
        <div className="text-sm text-gray-500 mb-1">Note moyenne</div>
        <div className="flex items-center mb-1">
          {renderStars(company.average_rating)}
          <span className="ml-2 text-sm font-medium text-gray-900">({company.average_rating}/5)</span>
        </div>
        <div className="text-sm text-gray-500">{company.total_reviews} avis</div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <div className="text-sm text-gray-500">
          Créée le {formatDate(company.created_at)}
        </div>
        <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
          Voir les avis <i className="fas fa-arrow-right ml-1"></i>
        </button>
      </div>
    </div>
  );
};

// Modal de visualisation
const ViewCompanyModal = ({ 
  company, 
  onClose, 
  renderStars, 
  formatDate, 
  pageBuilderData,
  getDesignerName,
  getTemplateType,
  onCopyLink,
  onDownloadQR
}) => {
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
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
                  {company.website ? (
                    <a href={company.website} target="_blank" rel="noopener noreferrer">{company.website}</a>
                  ) : (
                    'Non renseigné'
                  )}
                </div>
              </div>
              
              <div className="mb-4">
                <div className="text-sm text-gray-500 mb-1">Date de création</div>
                <div className="text-sm font-medium text-gray-900">{formatDate(company.created_at)}</div>
              </div>

              <div className="mb-4">
                <div className="text-sm text-gray-500 mb-1">Statut</div>
                <div className="text-sm font-medium">
                  <span className={`px-2 py-1 rounded-full text-xs ${company.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                    {company.status === 'active' ? 'Actif' : 'Inactif'}
                  </span>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Statistiques</h3>
              
              <div className="mb-6">
                <div className="text-sm text-gray-500 mb-2">Note moyenne</div>
                <div className="flex items-center mb-2">
                  {renderStars(company.average_rating)}
                  <span className="ml-2 text-lg font-medium text-gray-900">({company.average_rating}/5)</span>
                </div>
                <div className="text-sm text-gray-500">{company.total_reviews} avis au total</div>
              </div>
              
              <div className="mb-6">
                <div className="text-sm text-gray-500 mb-2">Répartition des notes</div>
                <div className="space-y-2">
                  {[5, 4, 3, 2, 1].map((rating) => {
                    const count = company.reviews.filter(r => r.rating === rating).length;
                    const percentage = company.total_reviews > 0 ? (count / company.total_reviews) * 100 : 0;
                    
                    return (
                      <div key={rating} className="flex items-center">
                        <div className="w-8 text-sm text-gray-600">{rating} étoiles</div>
                        <div className="flex-1 ml-2">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-yellow-400 h-2 rounded-full"
                              style={{ width: `${percentage}%` }}
                            ></div>
                          </div>
                        </div>
                        <div className="w-8 text-sm text-gray-600 text-right">{count}</div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mb-4">
                <div className="text-sm text-gray-500 mb-2">Lien public</div>
                <div className="flex items-center">
                  <div className="text-sm text-blue-600 flex-1 truncate">
                    {window.location.origin}/company/{company.slug}
                  </div>
                  <button
                    onClick={() => onCopyLink(company.slug)}
                    className="ml-2 text-green-600 hover:text-green-800"
                    title="Copier le lien"
                  >
                    <i className="fas fa-copy"></i>
                  </button>
                </div>
              </div>

              <div className="mb-4">
                <div className="text-sm text-gray-500 mb-2">QR Code</div>
                <button
                  onClick={() => onDownloadQR(company)}
                  className="px-3 py-1 bg-purple-600 text-white rounded-lg text-sm hover:bg-purple-700 transition-colors"
                >
                  <i className="fas fa-download mr-1"></i>Télécharger
                </button>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Responsable principal</h3>
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="mb-2">
                  <div className="text-sm text-gray-500">Nom</div>
                  <div className="text-sm font-medium text-gray-900">{company.primary_responsible}</div>
                </div>
              </div>
            </div>
            
            {company.secondary_responsible && (
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Responsable secondaire</h3>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="mb-2">
                    <div className="text-sm text-gray-500">Nom</div>
                    <div className="text-sm font-medium text-gray-900">{company.secondary_responsible}</div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Adresse</h3>
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="text-sm text-gray-900">{company.address}</div>
            </div>
          </div>

          {company.template && (
            <div className="mb-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Template et design</h3>
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-gray-500">Template</div>
                    <div className="text-sm font-medium text-gray-900">{company.template.name}</div>
                    <div className="text-xs text-gray-500">{getTemplateType(company.template.type)}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Designer</div>
                    <div className="text-sm font-medium text-gray-900">
                      {getDesignerName(company.template.designer_id)}
                    </div>
                  </div>
                </div>
                {company.template.description && (
                  <div className="mt-4">
                    <div className="text-sm text-gray-500">Description</div>
                    <div className="text-sm text-gray-700 mt-1">{company.template.description}</div>
                  </div>
                )}
              </div>
            </div>
          )}

          {pageBuilderData && (
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Page publique</h3>
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="mb-4">
                  <div className="text-sm text-gray-500 mb-1">Statut de la page</div>
                  <div className="text-sm font-medium">
                    <span className={`px-2 py-1 rounded-full text-xs ${pageBuilderData.status === 'active' ? 'bg-green-100 text-green-800' : pageBuilderData.status === 'draft' ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-800'}`}>
                      {pageBuilderData.status === 'active' ? 'Active' : pageBuilderData.status === 'draft' ? 'Brouillon' : 'Archivée'}
                    </span>
                  </div>
                </div>
                
                {pageBuilderData.custom_content && pageBuilderData.custom_content.sections && (
                  <div className="mb-4">
                    <div className="text-sm text-gray-500 mb-2">Sections configurées</div>
                    <div className="flex flex-wrap gap-2">
                      {pageBuilderData.custom_content.sections.map((section, index) => (
                        <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                          {section.type}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                
                <div className="flex space-x-3">
                  <button className="px-3 py-1 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
                    <i className="fas fa-pencil-alt mr-1"></i>Modifier la page
                  </button>
                  <button className="px-3 py-1 bg-gray-200 text-gray-800 rounded-lg text-sm hover:bg-gray-300 transition-colors">
                    <i className="fas fa-external-link-alt mr-1"></i>Prévisualiser
                  </button>
                </div>
              </div>
            </div>
          )}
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

// Modal d'édition
const EditCompanyModal = ({ company, onSave, onClose, templates, onChange }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(company);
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
              <label className="block text-sm font-medium text-gray-700 mb-1">Nom de l'entreprise *</label>
              <input
                type="text"
                name="name"
                value={company.name}
                onChange={onChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Secteur d'activité *</label>
              <input
                type="text"
                name="sector"
                value={company.sector}
                onChange={onChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={company.email}
                  onChange={onChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone *</label>
                <input
                  type="tel"
                  name="phone"
                  value={company.phone}
                  onChange={onChange}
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
                value={company.website || ''}
                onChange={onChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="https://www.example.com"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Adresse *</label>
              <textarea
                name="address"
                value={company.address}
                onChange={onChange}
                rows={3}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Responsable principal *</label>
                <input
                  type="text"
                  name="primary_responsible"
                  value={company.primary_responsible}
                  onChange={onChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Responsable secondaire</label>
                <input
                  type="text"
                  name="secondary_responsible"
                  value={company.secondary_responsible || ''}
                  onChange={onChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Template</label>
              <select
                name="template_id"
                value={company.template_id || ''}
                onChange={onChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Aucun template</option>
                {templates.map(template => (
                  <option key={template.id} value={template.id}>
                    {template.name} ({template.type})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Statut</label>
              <select
                name="status"
                value={company.status}
                onChange={onChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="active">Actif</option>
                <option value="inactive">Inactif</option>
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

// Modal de création
const CreateCompanyModal = ({ company, onSave, onClose, onChange, templates }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSave();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-900">Nouvelle entreprise</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-500 p-1 rounded-full hover:bg-gray-100">
            <i className="fas fa-times"></i>
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nom de l'entreprise *</label>
              <input
                type="text"
                name="name"
                value={company.name}
                onChange={onChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Secteur d'activité *</label>
              <input
                type="text"
                name="sector"
                value={company.sector}
                onChange={onChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={company.email}
                  onChange={onChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone *</label>
                <input
                  type="tel"
                  name="phone"
                  value={company.phone}
                  onChange={onChange}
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
                value={company.website}
                onChange={onChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="https://www.example.com"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Adresse *</label>
              <textarea
                name="address"
                value={company.address}
                onChange={onChange}
                rows={3}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Responsable principal *</label>
                <input
                  type="text"
                  name="primary_responsible"
                  value={company.primary_responsible}
                  onChange={onChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Responsable secondaire</label>
                <input
                  type="text"
                  name="secondary_responsible"
                  value={company.secondary_responsible}
                  onChange={onChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Template</label>
              <select
                name="template_id"
                value={company.template_id}
                onChange={onChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Aucun template</option>
                {templates.map(template => (
                  <option key={template.id} value={template.id}>
                    {template.name} ({template.type})
                  </option>
                ))}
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
              Créer l'entreprise
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Modal de confirmation de suppression
const DeleteConfirmModal = ({ company, onConfirm, onCancel }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Confirmer la suppression</h2>
        </div>
        <div className="p-6">
          <p className="text-gray-700 mb-4">
            Êtes-vous sûr de vouloir supprimer l'entreprise <strong>{company.name}</strong> ? 
            Cette action est irréversible et supprimera également tous les avis associés.
          </p>
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <i className="fas fa-exclamation-triangle text-red-400"></i>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">Attention</h3>
                <div className="mt-2 text-sm text-red-700">
                  <p>La suppression de cette entreprise entraînera la perte de toutes ses données.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
          <button
            onClick={onCancel}
            className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
          >
            Annuler
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            Supprimer définitivement
          </button>
        </div>
      </div>
    </div>
  );
};

export default ClientCompanies;