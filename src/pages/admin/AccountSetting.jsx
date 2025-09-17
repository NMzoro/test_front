import { useState, useEffect, useContext, useCallback } from 'react';
import { AuthContext } from '../../contexts/AuthContext';
import { connectedDevices, deleteAccount, updatePasswordProfile, updateUserProfile } from '../../services/auth';
import toast from 'react-hot-toast';

const AccountSettings = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const { user: userLogin } = useContext(AuthContext);

  // Formater la date (mémoïsée pour éviter les recréations inutiles)
  const formatDate = useCallback((dateString) => {
    if (!dateString) return 'Jamais';
    
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  }, []);

  // Récupération des données utilisateur
  useEffect(() => {
    const fetchUserData = async () => {
      setLoading(true);
      try {
        // Utiliser les données réelles si disponibles, sinon les données mock
        const userData = userLogin || {
          id: '1',
          first_name: 'Prénom',
          last_name: 'Nom',
          email: 'email@exemple.com',
          role: 'user',
          status: 'active',
          email_verified_at: null,
          last_login: new Date().toISOString(),
          created_at: new Date().toISOString(),
          phone: '',
          profile: {
            avatar: null,
            phone: '',
            language: 'fr',
            timezone: 'Europe/Paris',
            notifications: {
              email: true,
              sms: false,
              push: true
            }
          }
        };
        
        setUser(userData);
      } catch (error) {
        console.error('Erreur lors du chargement des données:', error);
        setMessage({ type: 'error', text: 'Erreur lors du chargement des données' });
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [userLogin]);

  // Effacer automatiquement les messages après 5 secondes
  useEffect(() => {
    if (message.text) {
      const timer = setTimeout(() => {
        setMessage({ type: '', text: '' });
      }, 5000);
      
      return () => clearTimeout(timer);
    }
  }, [message]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement des paramètres...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* En-tête */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Paramètres du Compte</h1>
        <p className="text-gray-600">Gérez vos préférences et paramètres personnels</p>
      </div>

      {/* Navigation par onglets */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6 overflow-hidden">
        <div className="flex overflow-x-auto">
          {['profile', 'security', 'notifications', 'preferences'].map((tab) => (
            <button
              key={tab}
              className={`px-6 py-4 font-medium text-sm ${activeTab === tab ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
              onClick={() => setActiveTab(tab)}
            >
              <i className={`fas fa-${tab === 'profile' ? 'user' : tab === 'security' ? 'shield-alt' : tab === 'notifications' ? 'bell' : 'cog'} mr-2`}></i>
              {tab === 'profile' ? 'Profil' : tab === 'security' ? 'Sécurité' : tab === 'notifications' ? 'Notifications' : 'Préférences'}
            </button>
          ))}
        </div>
      </div>

      {/* Message de statut */}
      {message.text && (
        <div className={`mb-6 p-4 rounded-lg ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          {message.text}
        </div>
      )}

      {/* Contenu des onglets */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        {activeTab === 'profile' && (
          <ProfileTab user={user} setUser={setUser} setMessage={setMessage} setSaving={setSaving} saving={saving} />
        )}

        {activeTab === 'security' && (
          <SecurityTab user={user} setMessage={setMessage} setSaving={setSaving} saving={saving} />
        )}

        {activeTab === 'notifications' && (
          <NotificationsTab user={user} setUser={setUser} setMessage={setMessage} setSaving={setSaving} saving={saving} />
        )}

        {activeTab === 'preferences' && (
          <PreferencesTab user={user} setUser={setUser} setMessage={setMessage} setSaving={setSaving} saving={saving} />
        )}
      </div>

      {/* Informations de compte */}
      {user && (
        <div className="mt-6 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Informations du Compte</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="text-sm text-gray-500 mb-1">Rôle</div>
              <div className="text-sm font-medium text-gray-900 capitalize">
                {user.role === 'admin' ? 'Administrateur' : 'Utilisateur'}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-500 mb-1">Statut</div>
              <div className="text-sm font-medium text-gray-900 capitalize">{user.status}</div>
            </div>
            <div>
              <div className="text-sm text-gray-500 mb-1">Email vérifié</div>
              <div className="text-sm font-medium text-gray-900">
                {user.email_verified_at ? 'Oui' : 'Non'}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-500 mb-1">Dernière connexion</div>
              <div className="text-sm font-medium text-gray-900">{formatDate(user.last_login)}</div>
            </div>
            <div>
              <div className="text-sm text-gray-500 mb-1">Membre depuis</div>
              <div className="text-sm font-medium text-gray-900">{formatDate(user?.created_at)}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Composant pour l'onglet Profil
const ProfileTab = ({ user, setUser, setMessage, setSaving, saving }) => {
  const [formData, setFormData] = useState({
    first_name: user?.first_name || '',
    last_name: user?.last_name || '',
    email: user?.email || '',
    phone: user?.phone || ''
  });

  useEffect(() => {
    if (user) {
      setFormData({
        first_name: user.first_name || '',
        last_name: user.last_name || '',
        email: user.email || '',
        phone: user?.phone || ''
      });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    
    try {
      // Appel API pour mettre à jour le profil
      const response = await updateUserProfile(formData);
      
      setUser(prev => ({
        ...prev,
        first_name: formData.first_name,
        last_name: formData.last_name,
        email: formData.email,
        profile: {
          ...prev.profile,
          phone: formData.phone
        }
      }));
      if(response.status === 200){
        toast.success(response.data.message)
      }  
    } catch (error) {
      console.error('Erreur lors de la mise à jour du profil:', error);
      setMessage({ type: 'error', text: 'Erreur lors de la mise à jour du profil' });
    } finally {
      setSaving(false);
    }
  };

  if (!user) return null;

  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Informations Personnelles</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Nom</label>
            <input
              type="text"
              name="last_name"
              value={formData.last_name}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Prénom</label>
            <input
              type="text"
              name="first_name"
              value={formData.first_name}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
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
            <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving ? 'Enregistrement...' : 'Enregistrer les modifications'}
          </button>
        </div>
      </form>
    </div>
  );
};

// Composant pour l'onglet Sécurité
const SecurityTab = ({ user, setMessage, setSaving, saving }) => {
  const [devices, setDevices] = useState([]);
  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  // Fonction pour formater la date
  const formatDeviceDate = useCallback((dateString) => {
    if (!dateString) return 'Inconnue';
    
    const date = new Date(dateString);
    const days = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
    const months = ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"];
    
    const dayOfWeek = days[date.getDay()];
    const day = date.getDate();
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    
    return `${dayOfWeek} ${day} ${month} ${year} ${hours}:${minutes}:${seconds}`;
  }, []);

  useEffect(() => {
    const fetchDeviceConnected = async () => {
      try {
        const { data } = await connectedDevices();
        setDevices(data.devices || []);
      } catch (error) {
        console.error('Erreur lors du chargement des appareils:', error);
        setMessage({ type: 'error', text: 'Erreur lors du chargement des appareils' });
      }
    };
    
    fetchDeviceConnected();
  }, [setMessage]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.newPassword !== formData.confirmPassword) {
      setMessage({ type: 'error', text: 'Les mots de passe ne correspondent pas' });
      return;
    }

    if (formData.newPassword.length < 8) {
      setMessage({ type: 'error', text: 'Le mot de passe doit contenir au moins 8 caractères' });
      return;
    }

    setSaving(true);
    
    try {
      const response = await updatePasswordProfile({
        current_password: formData.currentPassword,
        new_password: formData.newPassword,
        new_password_confirmation: formData.confirmPassword
      });
      
      setFormData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
      if(response.status === 200){
        toast.success(response.data.message)
      }
    } catch (error) {
      console.error('Erreur lors du changement de mot de passe:', error);
      setMessage({ type: 'error', text: error.response?.data?.message || 'Erreur lors du changement de mot de passe' });
    } finally {
      setSaving(false);
    }
  };

  const handleLogoutAllDevices = async () => {
    if (!window.confirm("Êtes-vous sûr de vouloir vous déconnecter de tous les appareils ?")) {
      return;
    }
    
    try {
      // Appel API pour déconnecter tous les appareils
      // await logoutAllDevices();
      setMessage({ type: 'success', text: 'Déconnexion de tous les appareils réussie' });
      setDevices(devices.filter(device => device.is_current_device));
    } catch (error) {
      console.error('Erreur lors de la déconnexion des appareils:', error);
      setMessage({ type: 'error', text: 'Erreur lors de la déconnexion des appareils' });
    }
  };

  const handleLogoutDevice = async (deviceId) => {
    try {
      // Appel API pour déconnecter un appareil spécifique
      // await logoutDevice(deviceId);
      setMessage({ type: 'success', text: 'Appareil déconnecté avec succès' });
      setDevices(devices.filter(device => device.id !== deviceId));
    } catch (error) {
      console.error('Erreur lors de la déconnexion de l\'appareil:', error);
      setMessage({ type: 'error', text: 'Erreur lors de la déconnexion de l\'appareil' });
    }
  };

  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Sécurité du Compte</h2>
      
      <div className="mb-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <div className="flex">
          <div className="flex-shrink-0">
            <i className="fas fa-exclamation-triangle text-yellow-400"></i>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-yellow-800">Sécurité du compte</h3>
            <div className="mt-2 text-sm text-yellow-700">
              <p>Veuillez choisir un mot de passe fort et unique pour protéger votre compte.</p>
            </div>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Mot de passe actuel</label>
          <input
            type="password"
            name="currentPassword"
            value={formData.currentPassword}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Nouveau mot de passe</label>
            <input
              type="password"
              name="newPassword"
              value={formData.newPassword}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
              minLength="8"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Confirmer le mot de passe</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
              minLength="8"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving ? 'Enregistrement...' : 'Changer le mot de passe'}
          </button>
        </div>
      </form>

      <div className="mt-8 pt-8 border-t border-gray-200">
        <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
          <i className="fas fa-shield-alt text-green-600"></i>
          Sessions actives
        </h3>

        <div className="bg-gray-50 p-6 rounded-2xl shadow-md">
          <div className="space-y-4">
            {/* Header */}
            <div className="flex justify-between items-center border-b pb-3">
              <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                <i className="fas fa-laptop text-green-600"></i>
                Appareils connectés
              </h2>
              <button 
                onClick={handleLogoutAllDevices}
                className="text-sm text-red-600 hover:text-red-800 flex items-center gap-2"
              >
                <i className="fas fa-sign-out-alt"></i>
                Se déconnecter de tous les appareils
              </button>
            </div>
            
            {/* Liste des devices */}
            <div className="overflow-auto max-h-96">
              {devices.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-2">
                  {devices.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 border border-gray-200 rounded-xl shadow-sm bg-white hover:shadow-lg transition"
                    >
                      {/* En-tête session */}
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-900 flex items-center gap-2">
                          <i className="fas fa-desktop text-blue-500"></i>
                          Session #{item.id}
                        </span>
                        {item.is_current_device ? (
                          <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700 flex items-center gap-1">
                            <i className="fas fa-check-circle"></i>
                            Actuelle
                          </span>
                        ) : (
                          <span className="text-xs px-2 py-1 rounded-full bg-red-100 text-red-700 flex items-center gap-1">
                            <i className="fas fa-times-circle"></i>
                            Déconnectée
                          </span>
                        )}
                      </div>

                      {/* Infos device */}
                      <div className="space-y-1 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <i className="fas fa-network-wired text-gray-500"></i>
                          Adresse IP : {item.ip_address || "Non disponible"}
                        </div>
                        <div className="flex items-center gap-2">
                          {item.is_desktop ? (
                            <i className="fas fa-desktop text-gray-500"></i>
                          ) : (
                            <i className="fas fa-mobile-alt text-gray-500"></i>
                          )}
                          Appareil : {item.is_desktop ? "Desktop" : "Mobile"}
                        </div>
                        <div className="flex items-center gap-2">
                          <i className="fas fa-cogs text-gray-500"></i>
                          Plateforme : {item.platform || "Inconnue"}
                        </div>
                        <div className="flex items-center gap-2">
                          <i className="fas fa-globe text-gray-500"></i>
                          Navigateur : {item.browser || "Inconnu"}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-500 mt-2">
                          <i className="fas fa-clock"></i>
                          Dernière activité : {formatDeviceDate(item.last_used_at)}
                        </div>
                      </div>

                      {/* Button to disconnect the device */}
                      {!item.is_current_device && (
                        <button
                          onClick={() => handleLogoutDevice(item.id)}
                          className="mt-3 text-sm text-red-600 hover:text-red-800 flex items-center gap-1"
                        >
                          <i className="fas fa-sign-out-alt"></i>
                          Se déconnecter de cet appareil
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-500 flex items-center gap-2">
                  <i className="fas fa-info-circle"></i>
                  Aucune session active trouvée.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Composant pour l'onglet Notifications
const NotificationsTab = ({ user, setUser, setMessage, setSaving, saving }) => {
  const [formData, setFormData] = useState({
    email: user?.profile?.notifications?.email || false,
    sms: user?.profile?.notifications?.sms || false,
    push: user?.profile?.notifications?.push || false
  });

  useEffect(() => {
    if (user) {
      setFormData({
        email: user.profile?.notifications?.email || false,
        sms: user.profile?.notifications?.sms || false,
        push: user.profile?.notifications?.push || false
      });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: checked }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    
    try {
      await updateNotifications(formData);
      
      setUser(prev => ({
        ...prev,
        profile: {
          ...prev.profile,
          notifications: formData
        }
      }));
      
      setMessage({ type: 'success', text: 'Préférences de notifications mises à jour' });
    } catch (error) {
      console.error('Erreur lors de la mise à jour des notifications:', error);
      setMessage({ type: 'error', text: 'Erreur lors de la mise à jour des notifications' });
    } finally {
      setSaving(false);
    }
  };

  if (!user) return null;

  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Préférences de Notifications</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div>
              <div className="text-sm font-medium text-gray-900">Notifications par email</div>
              <div className="text-sm text-gray-500">Recevoir des emails pour les activités importantes</div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                name="email"
                checked={formData.email}
                onChange={handleChange}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div>
              <div className="text-sm font-medium text-gray-900">Notifications SMS</div>
              <div className="text-sm text-gray-500">Recevoir des SMS pour les alertes urgentes</div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                name="sms"
                checked={formData.sms}
                onChange={handleChange}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div>
              <div className="text-sm font-medium text-gray-900">Notifications push</div>
              <div className="text-sm text-gray-500">Recevoir des notifications sur votre appareil</div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                name="push"
                checked={formData.push}
                onChange={handleChange}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving ? 'Enregistrement...' : 'Enregistrer les préférences'}
          </button>
        </div>
      </form>
    </div>
  );
};

// Composant pour l'onglet Préférences
const PreferencesTab = ({ user, setUser, setMessage, setSaving, saving }) => {
  const [formData, setFormData] = useState({
    language: user?.profile?.language || 'fr',
    timezone: user?.profile?.timezone || 'Europe/Paris'
  });

  useEffect(() => {
    if (user) {
      setFormData({
        language: user.profile?.language || 'fr',
        timezone: user.profile?.timezone || 'Europe/Paris'
      });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    
    try {
      await updatePreferences(formData);
      
      setUser(prev => ({
        ...prev,
        profile: {
          ...prev.profile,
          language: formData.language,
          timezone: formData.timezone
        }
      }));
      
      setMessage({ type: 'success', text: 'Préférences mises à jour' });
    } catch (error) {
      console.error('Erreur lors de la mise à jour des préférences:', error);
      setMessage({ type: 'error', text: 'Erreur lors de la mise à jour des préférences' });
    } finally {
      setSaving(false);
    }
  };

  const handleExportData = async () => {
    try {
      // Appel API pour exporter les données
      // await exportUserData();
      setMessage({ type: 'success', text: 'Demande d\'exportation envoyée. Vous recevrez un email avec vos données.' });
    } catch (error) {
      console.error('Erreur lors de l\'exportation des données:', error);
      setMessage({ type: 'error', text: 'Erreur lors de l\'exportation des données' });
    }
  };

  const handleDeleteAccount = async () => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer votre compte ? Cette action est irréversible.")) {
      return;
    }
    
    try {
      // Appel API pour supprimer le compte
      await deleteAccount();
      setMessage({ type: 'success', text: 'Votre compte a été supprimé avec succès' });
      // Redirection vers la page d'accueil ou de connexion
    } catch (error) {
      console.error('Erreur lors de la suppression du compte:', error);
      setMessage({ type: 'error', text: 'Erreur lors de la suppression du compte' });
    }
  };

  if (!user) return null;

  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Préférences Générales</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Langue</label>
          <select
            name="language"
            value={formData.language}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="fr">Français</option>
            <option value="en">English</option>
            <option value="es">Español</option>
            <option value="de">Deutsch</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Fuseau horaire</label>
          <select
            name="timezone"
            value={formData.timezone}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="Europe/Paris">Europe/Paris (UTC+1)</option>
            <option value="Europe/London">Europe/London (UTC+0)</option>
            <option value="America/New_York">America/New_York (UTC-5)</option>
            <option value="Asia/Tokyo">Asia/Tokyo (UTC+9)</option>
          </select>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving ? 'Enregistrement...' : 'Enregistrer les préférences'}
          </button>
        </div>
      </form>

      <div className="mt-8 pt-8 border-t border-gray-200">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Actions du compte</h3>
        <div className="space-y-3">
          <button 
            onClick={handleExportData}
            className="w-full text-left p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="text-sm font-medium text-gray-900">Exporter mes données</div>
            <div className="text-sm text-gray-500">Télécharger une copie de vos données personnelles</div>
          </button>
          {user?.role === 'client'?(
                        <button 
            onClick={handleDeleteAccount}
            className="w-full text-left p-4 border border-red-200 rounded-lg hover:bg-red-50 transition-colors text-red-600"
          >
            <div className="text-sm font-medium">Supprimer mon compte</div>
            <div className="text-sm">Cette action est irréversible</div>
          </button>
          ):''}

        </div>
      </div>
    </div>
  );
};

export default AccountSettings;