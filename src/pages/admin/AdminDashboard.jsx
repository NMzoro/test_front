import React, { useState, useEffect, useMemo, memo } from 'react';
import {
  LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell
} from 'recharts';
import { fetching } from '../../services/fetching';

// Tooltip personnalisé
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-4 border border-gray-200 rounded-xl shadow-lg">
        <p className="text-sm font-semibold text-gray-900 mb-2">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} className="text-sm flex justify-between gap-4" style={{ color: entry.color }}>
            <span>{entry.name}:</span>
            <span className="font-medium">
              {typeof entry.value === 'number' ? entry.value.toLocaleString() : entry.value}
              {(entry.dataKey === 'revenu' || entry.dataKey === 'profit' || entry.dataKey === 'charges') ? ' €' : ''}
            </span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

// Composants de graphiques séparés pour éviter les re-renders inutiles
const CompanyChart = memo(({ data }) => (
  <ResponsiveContainer width="100%" height={300}>
    <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
      <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
      <YAxis stroke="#64748b" fontSize={12} />
      <Tooltip content={<CustomTooltip />} />
      <Line 
        type="monotone" 
        dataKey="value" 
        stroke="#3b82f6" 
        strokeWidth={3} 
        dot={{ fill: '#3b82f6', strokeWidth: 2, r: 6 }}
        activeDot={{ r: 8, stroke: '#3b82f6', strokeWidth: 2, fill: '#fff' }}
      />
      <Line 
        type="monotone" 
        dataKey="target" 
        stroke="#94a3b8" 
        strokeWidth={2} 
        strokeDasharray="5 5"
        dot={false}
      />
    </LineChart>
  </ResponsiveContainer>
));

CompanyChart.displayName = 'CompanyChart';

const TrafficChart = memo(({ data }) => (
  <>
    <ResponsiveContainer width="100%" height={200}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={40}
          outerRadius={80}
          paddingAngle={5}
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
      </PieChart>
    </ResponsiveContainer>
    <div className="mt-4 space-y-2">
      {data.map((item, index) => (
        <div key={index} className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: item.color }}
            ></div>
            <span className="text-sm text-gray-600">{item.name}</span>
          </div>
          <span className="text-sm font-medium text-gray-900">{item.value}%</span>
        </div>
      ))}
    </div>
  </>
));

TrafficChart.displayName = 'TrafficChart';

const ReviewsChart = memo(({ data }) => (
  <ResponsiveContainer width="100%" height={280}>
    <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
      <XAxis dataKey="day" stroke="#64748b" fontSize={12} />
      <YAxis stroke="#64748b" fontSize={12} />
      <Tooltip content={<CustomTooltip />} />
      <Bar dataKey="positive" stackId="a" fill="#10b981" radius={[0, 0, 0, 0]} />
      <Bar dataKey="neutral" stackId="a" fill="#f59e0b" radius={[0, 0, 0, 0]} />
      <Bar dataKey="negative" stackId="a" fill="#ef4444" radius={[4, 4, 0, 0]} />
    </BarChart>
  </ResponsiveContainer>
));

ReviewsChart.displayName = 'ReviewsChart';

const RevenueChart = memo(({ data }) => (
  <ResponsiveContainer width="100%" height={280}>
    <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
      <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
      <YAxis stroke="#64748b" fontSize={12} />
      <Tooltip content={<CustomTooltip />} />
      <Line 
        type="monotone" 
        dataKey="revenu" 
        stroke="#3b82f6" 
        strokeWidth={3}
        dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
      />
      <Line 
        type="monotone" 
        dataKey="charges" 
        stroke="#ef4444" 
        strokeWidth={2}
        dot={{ fill: '#ef4444', strokeWidth: 2, r: 4 }}
      />
      <Line 
        type="monotone" 
        dataKey="profit" 
        stroke="#10b981" 
        strokeWidth={3}
        dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
      />
    </LineChart>
  </ResponsiveContainer>
));

RevenueChart.displayName = 'RevenueChart';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalCompanies: 0,
    totalReviews: 0,
    approvedReviews: 0,
    pendingReviews: 0,
    rejectedReviews: 0,
    averageRating: 0,
    totalSubscriptions: 0,
    activeSubscriptions: 0,
    expiredSubscriptions: 0,
    canceledSubscriptions: 0,
    totalPayments: 0,
    successfulPayments: 0,
    failedPayments: 0,
    pendingPayments: 0,
    totalActivities: 0,
    totalRevenue: 0
  });

  const [recentActivities, setRecentActivities] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fonction pour récupérer les statistiques depuis l'API
  const fetchStatistics = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      const response = await fetching.fetchStatistics();
      
      if (response.data) {
        const apiData = response.data.data;
        
        // Mapper les données de l'API vers notre état local
        setStats({
          totalUsers: apiData.total_users || 0,
          totalCompanies: apiData.total_companies || 0,
          totalReviews: apiData.total_reviews || 0,
          approvedReviews: apiData.approved_reviews || 0,
          pendingReviews: apiData.pending_reviews || 0,
          rejectedReviews: apiData.rejected_reviews || 0,
          averageRating: apiData.average_rating || 0,
          totalSubscriptions: apiData.total_subscriptions || 0,
          activeSubscriptions: apiData.active_subscriptions || 0,
          expiredSubscriptions: apiData.expired_subscriptions || 0,
          canceledSubscriptions: apiData.canceled_subscriptions || 0,
          totalPayments: apiData.total_payments || 0,
          successfulPayments: apiData.successful_payments || 0,
          failedPayments: apiData.failed_payments || 0,
          pendingPayments: apiData.pending_payments || 0,
          totalActivities: apiData.total_activities || 0,
          totalRevenue: parseFloat(apiData.total_revenue) || 0
        });
      }
    } catch (err) {
      console.error('Erreur lors de la récupération des statistiques:', err);
      setError('Impossible de charger les données. Veuillez réessayer.');
    } finally {
      setIsLoading(false);
    }
  };

  // Fonction pour récupérer les activités récentes
  const fetchRecentActivities = async () => {
    try {
      // Simulation d'activités récentes (à remplacer par un appel API réel si disponible)
      setRecentActivities([
        { id: 1, action: 'Nouvelle entreprise inscrite: TechCorp Solutions', time: '2h', type: 'company' },
        { id: 2, action: 'Avis 5★ reçu de Restaurant Le Gourmet', time: '4h', type: 'review' },
        { id: 3, action: '12 nouveaux utilisateurs ont rejoint', time: '6h', type: 'user' },
        { id: 4, action: 'Paiement de €1,250 reçu', time: '8h', type: 'payment' },
        { id: 5, action: 'Abonnement Enterprise activé pour Société ABC', time: '10h', type: 'subscription' }
      ]);
    } catch (err) {
      console.error('Erreur lors de la récupération des activités:', err);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      await Promise.all([
        fetchStatistics(),
        fetchRecentActivities()
      ]);
    };

    fetchData();
  }, []);

  // Données pour les graphiques (statiques ou dérivées des stats)
  const companyData = [
    { month: 'Jan', value: 28, target: 30 },
    { month: 'Fév', value: 42, target: 40 },
    { month: 'Mar', value: 58, target: 55 },
    { month: 'Avr', value: 76, target: 70 },
    { month: 'Mai', value: 92, target: 85 },
    { month: 'Juin', value: 108, target: 100 },
  ];

  const reviewsData = [
    { day: 'Lun', positive: 18, negative: 2, neutral: 3 },
    { day: 'Mar', positive: 22, negative: 1, neutral: 4 },
    { day: 'Mer', positive: 15, negative: 3, neutral: 2 },
    { day: 'Jeu', positive: 28, negative: 2, neutral: 5 },
    { day: 'Ven', positive: 20, negative: 1, neutral: 3 },
    { day: 'Sam', positive: 35, negative: 3, neutral: 6 },
    { day: 'Dim', positive: 12, negative: 1, neutral: 2 },
  ];

  const revenueData = [
    { month: 'Jan', revenu: 12450, charges: 8200, profit: 4250 },
    { month: 'Fév', revenu: 18750, charges: 11300, profit: 7450 },
    { month: 'Mar', revenu: 15890, charges: 9800, profit: 6090 },
    { month: 'Avr', revenu: 22100, charges: 13500, profit: 8600 },
    { month: 'Mai', revenu: 28300, charges: 16200, profit: 12100 },
    { month: 'Juin', revenu: 24800, charges: 14900, profit: 9900 },
  ];

  const trafficData = [
    { name: 'Desktop', value: 58, color: '#3b82f6' },
    { name: 'Mobile', value: 35, color: '#10b981' },
    { name: 'Tablette', value: 7, color: '#f59e0b' },
  ];

  const objectivesData = [
    { label: 'Nouvelles entreprises', current: 14, target: 20, unit: '', color: 'blue' },
    { label: 'Revenus mensuels', current: 24800, target: 30000, unit: '€', color: 'green' },
    { label: 'Note moyenne avis', current: 4.8, target: 4.5, unit: '/5', color: 'yellow' },
    { label: 'Utilisateurs actifs', current: 850, target: 1000, unit: '', color: 'purple' },
  ];

  // Calcul des totaux pour l'affichage
  const { totalRevenue, totalProfit, avgMonthlyGrowth } = useMemo(() => {
    const totalRev = revenueData.reduce((acc, item) => acc + item.revenu, 0);
    const totalProf = revenueData.reduce((acc, item) => acc + item.profit, 0);
    const avgGrowth = ((revenueData[revenueData.length - 1]?.revenu || 0) / (revenueData[0]?.revenu || 1) - 1) * 100;
    
    return {
      totalRevenue: totalRev,
      totalProfit: totalProf,
      avgMonthlyGrowth: avgGrowth
    };
  }, []);

  // Fonction pour obtenir l'icône et la couleur selon le type d'activité
  const getActivityIcon = (type) => {
    switch(type) {
      case 'company': return { icon: 'building', color: 'blue' };
      case 'review': return { icon: 'star', color: 'yellow' };
      case 'user': return { icon: 'user-plus', color: 'green' };
      case 'payment': return { icon: 'credit-card', color: 'purple' };
      case 'subscription': return { icon: 'sync', color: 'indigo' };
      default: return { icon: 'bell', color: 'gray' };
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement des données...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="fas fa-exclamation-triangle text-red-600 text-2xl"></i>
          </div>
          <p className="text-red-600 font-medium mb-4">{error}</p>
          <button 
            onClick={fetchStatistics}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <i className="fas fa-sync-alt mr-2"></i>Réessayer
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* === Header Amélioré === */}
      <div className="mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Tableau de Bord</h1>
            <p className="text-gray-600 flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              Mise à jour en temps réel • {new Date().toLocaleDateString('fr-FR')}
            </p>
          </div>
          <div className="mt-4 lg:mt-0 flex gap-3">
            <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
              <i className="fas fa-download mr-2"></i>Exporter
            </button>
            <button 
              onClick={fetchStatistics}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
            >
              <i className="fas fa-sync-alt mr-2"></i>Actualiser
            </button>
          </div>
        </div>
      </div>

      {/* === KPI Cards Améliorées === */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        
        {/* Entreprises */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 group">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-50 rounded-xl">
              <i className="fas fa-building text-blue-600 text-2xl"></i>
            </div>
            <div className="text-right">
              <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full font-medium">
                +12% ↗
              </span>
            </div>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">Total des entreprises</p>
            <h2 className="text-3xl font-bold text-gray-900">{stats.totalCompanies}</h2>
            <p className="text-xs text-gray-400 mt-1">+14 ce mois</p>
          </div>
        </div>

        {/* Utilisateurs */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 group">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-emerald-50 rounded-xl">
              <i className="fas fa-users text-emerald-600 text-2xl"></i>
            </div>
            <div className="text-right">
              <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full font-medium">
                +8% ↗
              </span>
            </div>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">Total des utilisateurs</p>
            <h2 className="text-3xl font-bold text-gray-900">{stats.totalUsers}</h2>
            <p className="text-xs text-gray-400 mt-1">+67 cette semaine</p>
          </div>
        </div>

        {/* Avis */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 group">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-amber-50 rounded-xl">
              <i className="fas fa-star text-amber-600 text-2xl"></i>
            </div>
            <div className="text-right">
              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full font-medium">
                {stats.averageRating}/5 ★
              </span>
            </div>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">Total des avis</p>
            <h2 className="text-3xl font-bold text-gray-900">{stats.totalReviews}</h2>
            <div className="flex justify-between mt-1 text-xs text-gray-500">
              <span>✓ {stats.approvedReviews} approuvés</span>
              <span>⏳ {stats.pendingReviews} en attente</span>
              <span>✗ {stats.rejectedReviews} rejetés</span>
            </div>
          </div>
        </div>

        {/* Revenus */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 group">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-purple-50 rounded-xl">
              <i className="fas fa-chart-line text-purple-600 text-2xl"></i>
            </div>
            <div className="text-right">
              <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full font-medium">
                +15% ↗
              </span>
            </div>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">Revenu ce mois</p>
            <h2 className="text-3xl font-bold text-gray-900">€{stats.totalRevenue.toLocaleString()}</h2>
            <div className="flex justify-between mt-1 text-xs text-gray-500">
              <span>✓ {stats.successfulPayments} réussis</span>
              <span>⏳ {stats.pendingPayments} en attente</span>
              <span>✗ {stats.failedPayments} échoués</span>
            </div>
          </div>
        </div>
      </div>

      {/* === Résumé Exécutif === */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-700 rounded-2xl p-6 mb-8 text-white">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h3 className="text-lg font-semibold mb-2">Abonnements</h3>
            <p className="text-blue-100 text-sm">Répartition des statuts</p>
            <div className="flex gap-4 mt-2">
              <div>
                <p className="text-xl font-bold">{stats.activeSubscriptions}</p>
                <p className="text-xs text-blue-200">Actifs</p>
              </div>
              <div>
                <p className="text-xl font-bold">{stats.expiredSubscriptions}</p>
                <p className="text-xs text-blue-200">Expirés</p>
              </div>
              <div>
                <p className="text-xl font-bold">{stats.canceledSubscriptions}</p>
                <p className="text-xs text-blue-200">Annulés</p>
              </div>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-2">Chiffre d'Affaires</h3>
            <p className="text-blue-100 text-sm">Total sur 6 mois</p>
            <p className="text-2xl font-bold">€{(totalRevenue/1000).toFixed(0)}K</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-2">Taux de Conversion</h3>
            <p className="text-blue-100 text-sm">Entreprises → Utilisateurs</p>
            <p className="text-2xl font-bold">{((stats.totalUsers/stats.totalCompanies)*100).toFixed(0)}%</p>
          </div>
        </div>
      </div>

      {/* === Graphiques Principaux === */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
        
        {/* Inscriptions d'entreprises */}
        <div className="xl:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Inscriptions d'Entreprises</h3>
              <p className="text-sm text-gray-500">Évolution vs objectifs</p>
            </div>
            <div className="flex gap-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-xs text-gray-600">Réel</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                <span className="text-xs text-gray-600">Objectif</span>
              </div>
            </div>
          </div>
          <CompanyChart data={companyData} />
        </div>

        {/* Répartition du trafic */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-900">Sources de Trafic</h3>
            <p className="text-sm text-gray-500">Répartition des visites</p>
          </div>
          <TrafficChart data={trafficData} />
        </div>
      </div>

      {/* === Graphiques Secondaires === */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        
        {/* Avis détaillés */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Analyse des Avis</h3>
              <p className="text-sm text-gray-500">Répartition par sentiment (7 derniers jours)</p>
            </div>
            <div className="flex gap-1">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-xs text-gray-600">Positif</span>
              </div>
              <div className="flex items-center gap-1 ml-3">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <span className="text-xs text-gray-600">Neutre</span>
              </div>
              <div className="flex items-center gap-1 ml-3">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="text-xs text-gray-600">Négatif</span>
              </div>
            </div>
          </div>
          <ReviewsChart data={reviewsData} />
        </div>

        {/* Analyse financière */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Performance Financière</h3>
              <p className="text-sm text-gray-500">Revenus, charges et profits (6 mois)</p>
            </div>
            <div className="flex gap-1">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-xs text-gray-600">Revenus</span>
              </div>
              <div className="flex items-center gap-1 ml-3">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="text-xs text-gray-600">Charges</span>
              </div>
              <div className="flex items-center gap-1 ml-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-xs text-gray-600">Profit</span>
              </div>
            </div>
          </div>
          <RevenueChart data={revenueData} />
        </div>
      </div>

      {/* === Tableaux de données récentes === */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-6">
        
        {/* Activité récente */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900">Activité Récente</h3>
            <p className="text-sm text-gray-500">Dernières actions importantes</p>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentActivities.map((activity) => {
                const { icon, color } = getActivityIcon(activity.type);
                return (
                  <div key={activity.id} className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className={`p-2 rounded-lg bg-${color}-50`}>
                      <i className={`fas fa-${icon} text-${color}-600 text-sm`}></i>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-900 font-medium">{activity.action}</p>
                      <p className="text-xs text-gray-500">Il y a {activity.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Objectifs et KPIs */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900">Objectifs du Mois</h3>
            <p className="text-sm text-gray-500">Suivi des performances clés</p>
          </div>
          <div className="p-6">
            <div className="space-y-6">
              {objectivesData.map((objective, index) => {
                const progress = (objective.current / objective.target) * 100;
                const isOverTarget = progress >= 100;
                
                return (
                  <div key={index}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-900">{objective.label}</span>
                      <span className="text-sm text-gray-600">
                        {objective.unit === '€' ? `${objective.unit}${objective.current.toLocaleString()}` : `${objective.current}${objective.unit}`} / 
                        {objective.unit === '€' ? ` ${objective.unit}${objective.target.toLocaleString()}` : ` ${objective.target}${objective.unit}`}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full transition-all duration-500 ${
                          isOverTarget 
                            ? 'bg-gradient-to-r from-green-400 to-green-600' 
                            : `bg-gradient-to-r from-${objective.color}-400 to-${objective.color}-600`
                        }`}
                        style={{ width: `${Math.min(progress, 100)}%` }}
                      ></div>
                    </div>
                    <div className="mt-1 text-right">
                      <span className={`text-xs font-medium ${
                        isOverTarget ? 'text-green-600' : 'text-gray-600'
                      }`}>
                        {progress.toFixed(1)}% {isOverTarget ? '✓' : ''}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;