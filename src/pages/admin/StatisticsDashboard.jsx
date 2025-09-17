import React, { useState, useEffect } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, AreaChart, Area
} from 'recharts';

const StatisticsDashboard = () => {
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('month'); // 'week', 'month', 'quarter', 'year'
  const [activeTab, setActiveTab] = useState('overview'); // 'overview', 'users', 'reviews', 'subscriptions', 'payments'

  // Couleurs pour les graphiques
  const COLORS = ['#3b82f6', '#10b981', '#ef4444', '#f59e0b', '#8b5cf6'];
  const SENTIMENT_COLORS = {
    positive: '#10b981',
    neutral: '#f59e0b',
    negative: '#ef4444'
  };

  // Simuler la récupération des données depuis l'API
  useEffect(() => {
    const fetchStatistics = async () => {
      setLoading(true);
      
      // Simulation de données basées sur le schéma fourni
      setTimeout(() => {
        const mockStats = {
          // Totaux
          total_users: 850,
          active_users: 720,
          suspended_users: 30,
          pending_users: 100,
          total_companies: 120,
          total_reviews: 650,
          approved_reviews: 520,
          pending_reviews: 75,
          rejected_reviews: 55,
          average_rating: 4.8,
          total_subscriptions: 320,
          active_subscriptions: 210,
          expired_subscriptions: 65,
          canceled_subscriptions: 45,
          total_payments: 280,
          total_revenue: 24800,
          successful_payments: 245,
          failed_payments: 15,
          pending_payments: 20,
          total_activities: 1250,

          // Données temporelles pour les graphiques
          userGrowth: [
            { month: 'Jan', users: 450, companies: 60 },
            { month: 'Fév', users: 520, companies: 72 },
            { month: 'Mar', users: 580, companies: 80 },
            { month: 'Avr', users: 630, companies: 85 },
            { month: 'Mai', users: 690, companies: 92 },
            { month: 'Juin', users: 730, companies: 98 },
            { month: 'Juil', users: 780, companies: 105 },
            { month: 'Août', users: 810, companies: 110 },
            { month: 'Sep', users: 830, companies: 115 },
            { month: 'Oct', users: 850, companies: 120 }
          ],

          reviewStats: [
            { month: 'Jan', positive: 45, neutral: 15, negative: 8, total: 68 },
            { month: 'Fév', positive: 52, neutral: 18, negative: 6, total: 76 },
            { month: 'Mar', positive: 48, neutral: 20, negative: 10, total: 78 },
            { month: 'Avr', positive: 60, neutral: 22, negative: 7, total: 89 },
            { month: 'Mai', positive: 65, neutral: 25, negative: 9, total: 99 },
            { month: 'Juin', positive: 70, neutral: 28, negative: 12, total: 110 },
            { month: 'Juil', positive: 75, neutral: 30, negative: 10, total: 115 },
            { month: 'Août', positive: 80, neutral: 32, negative: 11, total: 123 },
            { month: 'Sep', positive: 85, neutral: 35, negative: 13, total: 133 },
            { month: 'Oct', positive: 90, neutral: 38, negative: 15, total: 143 }
          ],

          revenueData: [
            { month: 'Jan', revenue: 12450, subscriptions: 45 },
            { month: 'Fév', revenue: 18750, subscriptions: 52 },
            { month: 'Mar', revenue: 15890, subscriptions: 48 },
            { month: 'Avr', revenue: 22100, subscriptions: 60 },
            { month: 'Mai', revenue: 28300, subscriptions: 65 },
            { month: 'Juin', revenue: 24800, subscriptions: 70 },
            { month: 'Juil', revenue: 26300, subscriptions: 75 },
            { month: 'Août', revenue: 29100, subscriptions: 80 },
            { month: 'Sep', revenue: 31200, subscriptions: 85 },
            { month: 'Oct', revenue: 33500, subscriptions: 90 }
          ],

          subscriptionDistribution: [
            { name: 'Gratuit', value: 110, color: '#9ca3af' },
            { name: 'Pro', value: 145, color: '#3b82f6' },
            { name: 'Enterprise', value: 65, color: '#8b5cf6' }
          ],

          reviewDistribution: [
            { name: 'Approuvés', value: 520, color: '#10b981' },
            { name: 'En attente', value: 75, color: '#f59e0b' },
            { name: 'Rejetés', value: 55, color: '#ef4444' }
          ],

          sentimentDistribution: [
            { name: 'Positif', value: 420, color: '#10b981' },
            { name: 'Neutre', value: 150, color: '#f59e0b' },
            { name: 'Négatif', value: 80, color: '#ef4444' }
          ],

          recentActivities: [
            { id: 1, action: 'Nouvelle entreprise inscrite: TechCorp Solutions', time: '2h', type: 'company' },
            { id: 2, action: 'Avis 5★ reçu de Restaurant Le Gourmet', time: '4h', type: 'review' },
            { id: 3, action: '12 nouveaux utilisateurs ont rejoint', time: '6h', type: 'user' },
            { id: 4, action: 'Paiement de €1,250 reçu', time: '8h', type: 'payment' },
            { id: 5, action: 'Abonnement Enterprise activé pour Société ABC', time: '10h', type: 'subscription' }
          ],

          topCompanies: [
            { name: 'TechCorp Solutions', reviews: 45, rating: 4.9 },
            { name: 'Restaurant Le Gourmet', reviews: 38, rating: 4.8 },
            { name: 'Design Studio', reviews: 32, rating: 4.7 },
            { name: 'Marketing Pro', reviews: 28, rating: 4.6 },
            { name: 'Tech Solutions', reviews: 25, rating: 4.5 }
          ]
        };
        
        setStats(mockStats);
        setLoading(false);
      }, 1000);
    };

    fetchStatistics();
  }, []);

  // Custom Tooltip pour les graphiques
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-semibold text-gray-800">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {typeof entry.value === 'number' ? entry.value.toLocaleString() : entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement des statistiques...</p>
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
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Tableau de Bord des Statistiques</h1>
            <p className="text-gray-600">Analyse complète des performances de votre plateforme</p>
          </div>
          <div className="mt-4 lg:mt-0 flex gap-2">
            <select
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
            >
              <option value="week">Cette semaine</option>
              <option value="month">Ce mois</option>
              <option value="quarter">Ce trimestre</option>
              <option value="year">Cette année</option>
            </select>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <i className="fas fa-download mr-2"></i>Exporter
            </button>
          </div>
        </div>
      </div>

      {/* Navigation par onglets */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6 overflow-hidden">
        <div className="flex overflow-x-auto">
          <button
            className={`px-6 py-4 font-medium text-sm ${activeTab === 'overview' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('overview')}
          >
            <i className="fas fa-chart-pie mr-2"></i>Vue d'ensemble
          </button>
          <button
            className={`px-6 py-4 font-medium text-sm ${activeTab === 'users' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('users')}
          >
            <i className="fas fa-users mr-2"></i>Utilisateurs
          </button>
          <button
            className={`px-6 py-4 font-medium text-sm ${activeTab === 'reviews' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('reviews')}
          >
            <i className="fas fa-star mr-2"></i>Avis
          </button>
          <button
            className={`px-6 py-4 font-medium text-sm ${activeTab === 'subscriptions' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('subscriptions')}
          >
            <i className="fas fa-certificate mr-2"></i>Abonnements
          </button>
          <button
            className={`px-6 py-4 font-medium text-sm ${activeTab === 'payments' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('payments')}
          >
            <i className="fas fa-credit-card mr-2"></i>Paiements
          </button>
        </div>
      </div>

      {/* Vue d'ensemble */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="text-3xl font-bold text-gray-900">{stats.total_users}</div>
              <div className="text-sm text-gray-500 mt-1">Utilisateurs total</div>
              <div className="mt-2 text-xs text-green-600">
                <i className="fas fa-arrow-up mr-1"></i>+12% ce mois
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="text-3xl font-bold text-gray-900">{stats.total_companies}</div>
              <div className="text-sm text-gray-500 mt-1">Entreprises</div>
              <div className="mt-2 text-xs text-green-600">
                <i className="fas fa-arrow-up mr-1"></i>+8% ce mois
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="text-3xl font-bold text-gray-900">{stats.total_reviews}</div>
              <div className="text-sm text-gray-500 mt-1">Avis total</div>
              <div className="mt-2 text-xs text-green-600">
                <i className="fas fa-arrow-up mr-1"></i>+15% ce mois
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="text-3xl font-bold text-gray-900">€{stats.total_revenue?.toLocaleString()}</div>
              <div className="text-sm text-gray-500 mt-1">Revenu total</div>
              <div className="mt-2 text-xs text-green-600">
                <i className="fas fa-arrow-up mr-1"></i>+18% ce mois
              </div>
            </div>
          </div>

          {/* Graphiques principaux */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Croissance utilisateurs et entreprises */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Croissance des Utilisateurs et Entreprises</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={stats.userGrowth}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="month" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="users" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} name="Utilisateurs" />
                    <Area type="monotone" dataKey="companies" stroke="#10b981" fill="#10b981" fillOpacity={0.2} name="Entreprises" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Répartition des abonnements */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Répartition des Abonnements</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={stats.subscriptionDistribution}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {stats.subscriptionDistribution?.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Graphiques secondaires */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Revenus mensuels */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenus Mensuels</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stats.revenueData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="month" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                    <Bar dataKey="revenue" name="Revenu (€)" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Évolution des avis */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Évolution des Avis</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={stats.reviewStats}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="month" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                    <Line type="monotone" dataKey="total" name="Total avis" stroke="#3b82f6" strokeWidth={2} />
                    <Line type="monotone" dataKey="positive" name="Positifs" stroke="#10b981" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Activité récente et Top entreprises */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Activité récente */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Activité Récente</h3>
              <div className="space-y-3">
                {stats.recentActivities?.map((activity) => (
                  <div key={activity.id} className="flex items-start p-3 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className={`p-2 rounded-lg ${
                      activity.type === 'user' ? 'bg-blue-100 text-blue-600' :
                      activity.type === 'company' ? 'bg-green-100 text-green-600' :
                      activity.type === 'review' ? 'bg-yellow-100 text-yellow-600' :
                      activity.type === 'payment' ? 'bg-purple-100 text-purple-600' :
                      'bg-gray-100 text-gray-600'
                    }`}>
                      <i className={`fas ${
                        activity.type === 'user' ? 'fa-user' :
                        activity.type === 'company' ? 'fa-building' :
                        activity.type === 'review' ? 'fa-star' :
                        activity.type === 'payment' ? 'fa-credit-card' :
                        'fa-bell'
                      }`}></i>
                    </div>
                    <div className="ml-4 flex-1">
                      <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                      <p className="text-xs text-gray-500">Il y a {activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top entreprises */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Top 5 des Entreprises</h3>
              <div className="space-y-4">
                {stats.topCompanies?.map((company, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-center">
                      <div className="text-sm font-medium text-gray-900">{company.name}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-900">{company.reviews} avis</div>
                      <div className="flex items-center text-xs text-yellow-400">
                        {Array.from({ length: 5 }, (_, i) => (
                          <i key={i} className={`fas fa-star ${i < Math.floor(company.rating) ? 'text-yellow-400' : 'text-gray-300'}`}></i>
                        ))}
                        <span className="ml-1 text-gray-600">({company.rating})</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Statistiques Utilisateurs */}
      {activeTab === 'users' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="text-3xl font-bold text-gray-900">{stats.total_users}</div>
              <div className="text-sm text-gray-500 mt-1">Utilisateurs total</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="text-3xl font-bold text-gray-900">{stats.active_users}</div>
              <div className="text-sm text-gray-500 mt-1">Utilisateurs actifs</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="text-3xl font-bold text-gray-900">{stats.suspended_users}</div>
              <div className="text-sm text-gray-500 mt-1">Utilisateurs suspendus</div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Croissance des Utilisateurs</h3>
            <div className="h-96">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={stats.userGrowth}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="users" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} name="Utilisateurs" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* Statistiques Avis */}
      {activeTab === 'reviews' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="text-3xl font-bold text-gray-900">{stats.total_reviews}</div>
              <div className="text-sm text-gray-500 mt-1">Avis total</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="text-3xl font-bold text-gray-900">{stats.approved_reviews}</div>
              <div className="text-sm text-gray-500 mt-1">Avis approuvés</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="text-3xl font-bold text-gray-900">{stats.pending_reviews}</div>
              <div className="text-sm text-gray-500 mt-1">Avis en attente</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="text-3xl font-bold text-gray-900">{stats.average_rating?.toFixed(1)}/5</div>
              <div className="text-sm text-gray-500 mt-1">Note moyenne</div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Répartition des Avis</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={stats.reviewDistribution}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {stats.reviewDistribution?.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Sentiment des Avis</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={stats.sentimentDistribution}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {stats.sentimentDistribution?.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Évolution des Avis</h3>
            <div className="h-96">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.reviewStats}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  <Bar dataKey="positive" name="Positifs" fill="#10b981" />
                  <Bar dataKey="neutral" name="Neutres" fill="#f59e0b" />
                  <Bar dataKey="negative" name="Négatifs" fill="#ef4444" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* Statistiques Abonnements */}
      {activeTab === 'subscriptions' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="text-3xl font-bold text-gray-900">{stats.total_subscriptions}</div>
              <div className="text-sm text-gray-500 mt-1">Abonnements total</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="text-3xl font-bold text-gray-900">{stats.active_subscriptions}</div>
              <div className="text-sm text-gray-500 mt-1">Abonnements actifs</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="text-3xl font-bold text-gray-900">{stats.expired_subscriptions}</div>
              <div className="text-sm text-gray-500 mt-1">Abonnements expirés</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="text-3xl font-bold text-gray-900">{stats.canceled_subscriptions}</div>
              <div className="text-sm text-gray-500 mt-1">Abonnements annulés</div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Répartition des Abonnements</h3>
            <div className="h-96">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stats.subscriptionDistribution}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {stats.subscriptionDistribution?.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* Statistiques Paiements */}
      {activeTab === 'payments' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="text-3xl font-bold text-gray-900">{stats.total_payments}</div>
              <div className="text-sm text-gray-500 mt-1">Paiements total</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="text-3xl font-bold text-gray-900">€{stats.total_revenue?.toLocaleString()}</div>
              <div className="text-sm text-gray-500 mt-1">Revenu total</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="text-3xl font-bold text-gray-900">{stats.successful_payments}</div>
              <div className="text-sm text-gray-500 mt-1">Paiements réussis</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="text-3xl font-bold text-gray-900">{stats.failed_payments}</div>
              <div className="text-sm text-gray-500 mt-1">Paiements échoués</div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenus Mensuels</h3>
            <div className="h-96">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  <Bar dataKey="revenue" name="Revenu (€)" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Évolution des Abonnements</h3>
            <div className="h-96">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={stats.revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  <Line type="monotone" dataKey="subscriptions" name="Abonnements" stroke="#10b981" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StatisticsDashboard;