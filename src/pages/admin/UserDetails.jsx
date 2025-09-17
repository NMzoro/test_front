import React from 'react';
import { jsPDF } from 'jspdf';

const UserDetails = () => {
  const user = {
    id: 1,
    first_name: 'Admin',
    last_name: 'User',
    email: 'med@gmail.com',
    role: 'admin',
    status: 'active',
    email_verified_at: null,
    last_login: '2025-09-01 19:56:33',
    created_at: null,
    profile: {
      avatar: 'https://via.placeholder.com/150', // URL de l'image de profil (remplacer par une vraie URL)
      phone: '0600000000',
      language: 'fr',
      timezone: 'Europe/Paris',
      notifications: {
        email: true,
        sms: false,
        push: true,
      },
    },
  };

  // Fonction pour générer le PDF avec un design propre
  const generatePDF = () => {
    const doc = new jsPDF();

    // Fond de page gris clair
    doc.setFillColor(245, 245, 245);
    doc.rect(0, 0, doc.internal.pageSize.width, doc.internal.pageSize.height, 'F');

    // Ajouter l'image de profil
    doc.addImage(user.profile.avatar, 'JPEG', 15, 15, 40, 40);

    // Ajouter le nom et le rôle de l'utilisateur
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.text(`${user.first_name} ${user.last_name}`, 70, 35);

    doc.setFontSize(16);
    doc.setFont('helvetica', 'normal');
    doc.text(`Rôle: ${user.role}`, 70, 45);

    // Ajouter le statut avec une couleur
    doc.setFontSize(14);
    doc.setFont('helvetica', 'normal');
    doc.text(`Statut: ${user.status}`, 70, 55);

    // Ajouter un séparateur
    doc.setDrawColor(200);
    doc.line(15, 60, doc.internal.pageSize.width - 15, 60);

    // Informations générales
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('Informations Générales', 15, 75);

    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.text(`ID: ${user.id}`, 15, 85);
    doc.text(`Email: ${user.email}`, 15, 95);
    doc.text(`Téléphone: ${user.profile.phone}`, 15, 105);
    doc.text(`Langue: ${user.profile.language}`, 15, 115);
    doc.text(`Fuseau Horaire: ${user.profile.timezone}`, 15, 125);

    // Ajouter les préférences de notification sous forme de liste
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('Préférences de Notifications', 15, 140);

    const notifications = [
      `Email: ${user.profile.notifications.email ? 'Activé' : 'Désactivé'}`,
      `SMS: ${user.profile.notifications.sms ? 'Activé' : 'Désactivé'}`,
      `Push: ${user.profile.notifications.push ? 'Activé' : 'Désactivé'}`,
    ];

    let yPosition = 150;
    notifications.forEach((notification) => {
      doc.setFontSize(12);
      doc.setFont('helvetica', 'normal');
      doc.text(notification, 15, yPosition);
      yPosition += 10;
    });

    // Dernière connexion
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('Dernière Connexion', 15, yPosition + 10);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.text(`${user.last_login}`, 15, yPosition + 20);

    // Ajouter un pied de page (optionnel)
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('Exporté par votre application', 15, doc.internal.pageSize.height - 10);

    // Sauvegarder le fichier PDF
    doc.save('user_data.pdf');
  };

  return (
    <div className="max-w-4xl mx-auto p-8 bg-white border-2 border-gray-200 rounded-lg shadow-xl space-y-6">
      {/* En-tête avec image de profil */}
      <div className="flex items-center space-x-6">
        <img
          src={user.profile.avatar}
          alt="Avatar"
          className="w-32 h-32 rounded-full border-4 border-gray-300 shadow-lg"
        />
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-gray-800">{user.first_name} {user.last_name}</h1>
          <p className="text-lg text-gray-600">{user.role}</p>
          <div className={`px-4 py-1 inline-block rounded-full text-white font-semibold ${user.status === "active" ? "bg-green-500" : "bg-red-500"}`}>
            {user.status}
          </div>
        </div>
      </div>

      {/* Informations générales */}
      <div className="space-y-4">
        <div className="border-t-2 border-gray-300 pt-6">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">Informations Générales</h2>
          <table className="w-full text-gray-700">
            <tbody>
              <tr className="border-b">
                <th className="text-left py-3 px-6 font-semibold">ID</th>
                <td className="py-3 px-6">{user.id}</td>
              </tr>
              <tr className="border-b">
                <th className="text-left py-3 px-6 font-semibold">Email</th>
                <td className="py-3 px-6">{user.email}</td>
              </tr>
              <tr className="border-b">
                <th className="text-left py-3 px-6 font-semibold">Téléphone</th>
                <td className="py-3 px-6">{user.profile.phone}</td>
              </tr>
              <tr className="border-b">
                <th className="text-left py-3 px-6 font-semibold">Langue</th>
                <td className="py-3 px-6">{user.profile.language}</td>
              </tr>
              <tr className="border-b">
                <th className="text-left py-3 px-6 font-semibold">Fuseau Horaire</th>
                <td className="py-3 px-6">{user.profile.timezone}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Notifications */}
        <div className="border-t-2 border-gray-300 pt-6">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">Préférences de Notifications</h2>
          <ul className="space-y-2 text-gray-600">
            <li>Email: <span className={`${user.profile.notifications.email ? "text-green-500" : "text-red-500"}`}>{user.profile.notifications.email ? 'Activé' : 'Désactivé'}</span></li>
            <li>SMS: <span className={`${user.profile.notifications.sms ? "text-green-500" : "text-red-500"}`}>{user.profile.notifications.sms ? 'Activé' : 'Désactivé'}</span></li>
            <li>Push: <span className={`${user.profile.notifications.push ? "text-green-500" : "text-red-500"}`}>{user.profile.notifications.push ? 'Activé' : 'Désactivé'}</span></li>
          </ul>
        </div>

        {/* Dernière Connexion */}
        <div className="border-t-2 border-gray-300 pt-6">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">Dernière Connexion</h2>
          <p className="text-gray-600">{user.last_login}</p>
        </div>
      </div>

      {/* Le bouton pour exporter les données */}
      <button
        onClick={generatePDF}
        className="w-full text-left p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
      >
        <div className="text-sm font-medium text-gray-900">Exporter mes données</div>
        <div className="text-sm text-gray-500">Télécharger une copie de vos données personnelles</div>
      </button>
    </div>
  );
};

export default UserDetails;
