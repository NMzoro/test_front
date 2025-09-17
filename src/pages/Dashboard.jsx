import React, { useState, useEffect, useMemo ,memo } from 'react';
import HeaderAdmin from '../components/admin/HeaderAdmin';
import SideBarAdmin from '../components/admin/SideBarAdmin';
import '../assets/css/global.css';
import {
  LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell
} from 'recharts';

// Données statiques hors du composant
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

const activityData = [
  { type: 'company', message: 'Nouvelle entreprise inscrite: TechCorp Solutions', time: '2h', icon: 'building', color: 'blue' },
  { type: 'review', message: 'Avis 5★ reçu de Restaurant Le Gourmet', time: '4h', icon: 'star', color: 'yellow' },
  { type: 'user', message: '12 nouveaux utilisateurs ont rejoint', time: '6h', icon: 'user-plus', color: 'green' },
  { type: 'revenue', message: 'Paiement de €1,250 reçu', time: '8h', icon: 'credit-card', color: 'purple' },
];

const objectivesData = [
  { label: 'Nouvelles entreprises', current: 14, target: 20, unit: '', color: 'blue' },
  { label: 'Revenus mensuels', current: 24800, target: 30000, unit: '€', color: 'green' },
  { label: 'Note moyenne avis', current: 4.8, target: 4.5, unit: '/5', color: 'yellow' },
  { label: 'Utilisateurs actifs', current: 850, target: 1000, unit: '', color: 'purple' },
];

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
const CompanyChart = memo(() => (
  <ResponsiveContainer width="100%" height={300}>
    <LineChart data={companyData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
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

const TrafficChart = memo(() => (
  <>
    <ResponsiveContainer width="100%" height={200}>
      <PieChart>
        <Pie
          data={trafficData}
          cx="50%"
          cy="50%"
          innerRadius={40}
          outerRadius={80}
          paddingAngle={5}
          dataKey="value"
        >
          {trafficData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
      </PieChart>
    </ResponsiveContainer>
    <div className="mt-4 space-y-2">
      {trafficData.map((item, index) => (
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

const ReviewsChart = memo(() => (
  <ResponsiveContainer width="100%" height={280}>
    <BarChart data={reviewsData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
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

const RevenueChart = memo(() => (
  <ResponsiveContainer width="100%" height={280}>
    <LineChart data={revenueData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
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

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (mobile) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  // Statistiques calculées avec useMemo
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

  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen antialiased overflow-x-hidden">
      <HeaderAdmin toggleSidebar={toggleSidebar} />
      <SideBarAdmin isOpen={sidebarOpen} isMobile={isMobile} />
      
      <main 
        id="mainContent" 
        className="sidebar-transition pt-16 transition-all duration-300 ease-in-out" 
        style={{ marginLeft: isMobile ? 0 : (sidebarOpen ? 300 : 80) }}
      >
        <div className="p-4 lg:p-8 main-content-container">
          <div className="max-w-8xl mx-auto">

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
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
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
                  <p className="text-sm text-gray-500 mb-1">Entreprises inscrites</p>
                  <h2 className="text-3xl font-bold text-gray-900">120</h2>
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
                  <p className="text-sm text-gray-500 mb-1">Utilisateurs actifs</p>
                  <h2 className="text-3xl font-bold text-gray-900">850</h2>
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
                      4.8/5 ★
                    </span>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Avis cette semaine</p>
                  <h2 className="text-3xl font-bold text-gray-900">65</h2>
                  <p className="text-xs text-gray-400 mt-1">+8 vs sem. dernière</p>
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
                  <h2 className="text-3xl font-bold text-gray-900">€24.8K</h2>
                  <p className="text-xs text-gray-400 mt-1">€{(totalProfit/1000).toFixed(1)}K profit</p>
                </div>
              </div>
            </div>

            {/* === Résumé Exécutif === */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-700 rounded-2xl p-6 mb-8 text-white">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Performance Globale</h3>
                  <p className="text-blue-100 text-sm">Croissance mensuelle moyenne</p>
                  <p className="text-2xl font-bold">+{avgMonthlyGrowth.toFixed(1)}%</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Chiffre d'Affaires</h3>
                  <p className="text-blue-100 text-sm">Total sur 6 mois</p>
                  <p className="text-2xl font-bold">€{(totalRevenue/1000).toFixed(0)}K</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Taux de Conversion</h3>
                  <p className="text-blue-100 text-sm">Entreprises → Utilisateurs</p>
                  <p className="text-2xl font-bold">{((850/120)*100).toFixed(0)}%</p>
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
                <CompanyChart />
              </div>

              {/* Répartition du trafic */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-gray-900">Sources de Trafic</h3>
                  <p className="text-sm text-gray-500">Répartition des visites</p>
                </div>
                <TrafficChart />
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
                <ReviewsChart />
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
                <RevenueChart />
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
                    {activityData.map((activity, index) => (
                      <div key={index} className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                        <div className={`p-2 rounded-lg bg-${activity.color}-50`}>
                          <i className={`fas fa-${activity.icon} text-${activity.color}-600 text-sm`}></i>
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-gray-900 font-medium">{activity.message}</p>
                          <p className="text-xs text-gray-500">Il y a {activity.time}</p>
                        </div>
                      </div>
                    ))}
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
        </div>
      </main>
    </div>
  );
};

export default Dashboard;