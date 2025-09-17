import { useState, useRef, useEffect } from "react";
import { useTranslation } from "../hooks/useTranslation";

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);
  const [activeTab, setActiveTab] = useState("messages");
  const [messages, setMessages] = useState([
    { from: "bot", text: "👋 Bonjour ! Je suis l'assistant ReviewSaaS Insight. Comment puis-je vous aider ?" },
  ]);
  const [input, setInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const messagesEndRef = useRef(null);
  const {t} = useTranslation()

  // Options de démarrage (boutons)
  const startOptions = [
    { text: "📋 Présentation de ReviewSaaS", keyword: "présentation" },
    { text: "💼 Fonctionnalités principales", keyword: "fonctionnalités" },
    { text: "🎯 Public cible", keyword: "public" },
    { text: "💰 Abonnements et tarifs", keyword: "abonnements" },
    { text: "🖥️ Dashboard entreprise", keyword: "dashboard" },
    { text: "👨‍💼 Super admin dashboard", keyword: "admin" },
  ];

  // Articles d'aide
  const articles = [
    { title: "📋 Présentation de ReviewSaaS", content: "Plateforme SaaS de gestion des avis clients permettant aux entreprises d'améliorer leur e-réputation et de renforcer leur relation client." },
    { title: "💼 Fonctionnalités principales", content: "Gestion de profil public, centralisation des avis clients, dashboard analytique, système d'abonnement et super admin dashboard." },
    { title: "🎯 Public cible", content: "Restaurants, snacks, cafés, hôtels, services de livraison, boutiques et services locaux." },
    { title: "💰 Abonnements et tarifs", content: "Différents plans d'abonnement adaptés à la taille de votre entreprise et à vos besoins spécifiques." },
    { title: "🖥️ Dashboard entreprise", content: "Visualisez vos statistiques, gérez et répondez aux avis clients depuis un interface unique et intuitif." },
    { title: "👨‍💼 Super admin dashboard", content: "Contrôlez et supervisez l'ensemble de la plateforme et des entreprises inscrites." },
  ];

  // Articles filtrés
  const filteredArticles = articles.filter(
    (a) =>
      a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Réponses auto
  const autoResponses = {
    "présentation": "ReviewSaaS Insight est une plateforme SaaS complète qui aide les entreprises à gérer leur e-réputation en centralisant et analysant les avis clients. Notre solution permet de créer une page publique personnalisée pour collecter les avis, et offre un dashboard complet pour suivre et améliorer votre réputation en ligne.",
    "fonctionnalités": "Nos principales fonctionnalités :\n• Page publique personnalisée pour collecter les avis\n• Centralisation des avis clients\n• Dashboard analytique avec statistiques détaillées\n• Système de réponse aux avis\n• Super admin dashboard pour la gestion de la plateforme\n• Système d'abonnement avec différents plans",
    "public": "ReviewSaaS Insight s'adresse à :\n• Restaurants, snacks et cafés\n• Hôtels et hébergements\n• Services de livraison\n• Boutiques et commerces locaux\n• Toute entreprise souhaitant améliorer sa gestion des avis clients",
    "abonnements": "Nous proposons différents plans d'abonnement adaptés à la taille de votre entreprise :\n• Starter : pour les petites entreprises\n• Business : pour les PME\n• Enterprise : pour les grandes structures\nChaque plan offre des fonctionnalités spécifiques et un nombre variable de reviews mensuels.",
    "dashboard": "Le dashboard entreprise vous permet de :\n• Visualiser vos statistiques d'avis\n• Suivre votre score moyen et évolution\n• Répondre aux avis clients\n• Exporter vos données\n• Personnaliser votre page publique",
    "admin": "Le super admin dashboard permet aux administrateurs de :\n• Gérer toutes les entreprises inscrites\n• Superviser l'activité globale de la plateforme\n• Modérer les contenus si nécessaire\n• Générer des rapports système\n• Configurer les paramètres de la plateforme",
    "bonjour": "Bonjour ! Comment puis-je vous aider aujourd'hui ?",
    "salut": "Salut ! Je suis là pour répondre à toutes vos questions sur ReviewSaaS Insight.",
    "aide": "Je peux vous aider à découvrir ReviewSaaS Insight. Posez-moi une question ou choisissez une option dans les boutons ci-dessous.",
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
    setShowTooltip(false);
  };

  const getBotResponse = (userInput) => {
    const inputLower = userInput.toLowerCase();
    for (const [keyword, response] of Object.entries(autoResponses)) {
      if (inputLower.includes(keyword)) {
        return response;
      }
    }
    return "Je n'ai pas compris votre demande. Pour plus d'aide, vous pouvez :\n1. Consulter nos articles dans l'onglet Aide\n2. Choisir une option dans les boutons\n3. Poser votre question différemment\n4. Contacter notre support technique";
  };

  const handleSend = () => {
    if (!input.trim()) return;

    setMessages((prev) => [...prev, { from: "user", text: input }]);
    setInput("");

    setTimeout(() => {
      const botResponse = getBotResponse(input);
      setMessages((prev) => [...prev, { from: "bot", text: botResponse }]);
    }, 800);
  };

  const handleOptionClick = (option) => {
    setMessages((prev) => [...prev, { from: "user", text: option.text }]);
    
    setTimeout(() => {
      const botResponse = getBotResponse(option.keyword);
      setMessages((prev) => [...prev, { from: "bot", text: botResponse }]);
    }, 500);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Bouton flottant */}
      {!isOpen && (
        <div className="relative">
          <button
            onClick={toggleChat}
            className="bg-gradient-to-r from-sky-500 to-blue-600 dark:bg-gradient-to-r from-sky-500 to-blue-600  p-4 rounded-full shadow-xl hover:scale-105 transition-transform duration-300"
          >
            <i size={28} className="fa-solid fa-message text-center text-white" ></i>
          </button>

          {/* Tooltip notification */}
{showTooltip && (
  <div className="absolute -top-12 right-0 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-sm px-3 py-2 rounded-xl shadow-md animate-bounce whitespace-nowrap break-words">
    {t('support_review_saas.help_needed')}
    <div className="absolute bottom-[-6px] right-3 w-3 h-3 bg-white dark:bg-gray-800 rotate-45 shadow-md"></div>
  </div>
)}
        </div>
      )}

      {/* Fenêtre du chatbot */}
      {isOpen && (
        <div className="w-96 h-[560px] bg-white dark:bg-gray-900 rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-gray-200 dark:border-gray-700 animate-fadeIn">
          {/* Header */}
          <div className="flex flex-col items-center justify-center bg-[#3758F9] dark:bg-gray-800 text-white py-6 relative">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-full border-2 border-white shadow-md bg-white dark:bg-gray-700 flex items-center justify-center">
                <i className="fa-solid fa-star text-[#3758F9] dark:text-indigo-400"></i>
              </div>
            </div>
            <p className="mt-3 text-base font-semibold">Assistant ReviewSaaS Insight</p>
            <p className="text-xs text-gray-200 dark:text-gray-400">En ligne</p>

            <button
              onClick={toggleChat}
              className="absolute top-3 right-3 hover:bg-white/20 dark:hover:bg-gray-700 p-1 rounded-full transition text-white"
            >
              <i className="fa-solid fa-x" size={20}></i>
            </button>
          </div>

          {/* Onglets */}
          <div className="flex items-center justify-center gap-4 bg-gray-100 dark:bg-gray-800 border-b dark:border-gray-700 px-4 py-2">
            <button
              onClick={() => setActiveTab("messages")}
              className={`flex items-center gap-1 px-3 py-1 rounded-lg transition text-sm ${
                activeTab === "messages"
                  ? "bg-[#3758F9] dark:bg-blue-600 text-white"
                  : "bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 border dark:border-gray-600"
              }`}
            >
              <i className="fa-regular fa-message" size={16}></i>
              <span>Messages</span>
            </button>
            <button
              onClick={() => setActiveTab("help")}
              className={`flex items-center gap-1 px-3 py-1 rounded-lg transition text-sm ${
                activeTab === "help"
                  ? "bg-[#3758F9] dark:bg-blue-600 text-white"
                  : "bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 border dark:border-gray-600"
              }`}
            >
              <i className="fa-solid fa-book-open" size={16}></i>
              <span>Aide</span>
            </button>
          </div>

          {/* Contenu */}
          <div className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-800">
            {activeTab === "messages" && (
              <div className="flex flex-col h-full">
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {messages.map((msg, index) => (
                    <div
                      key={index}
                      className={`max-w-[75%] px-4 py-2 rounded-2xl text-sm shadow-md ${
                        msg.from === "user"
                          ? "ml-auto bg-[#3758F9] dark:bg-blue-600 text-white"
                          : "bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 whitespace-pre-line"
                      }`}
                    >
                      {msg.text}
                    </div>
                  ))}
                  
                  {/* Boutons d'options (affichés seulement après le message de bienvenue) */}
                  {messages.length === 1 && (
                    <div className="grid grid-cols-2 gap-2 mt-4">
                      {startOptions.map((option, index) => (
                        <button
                          key={index}
                          onClick={() => handleOptionClick(option)}
                          className="bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl p-2 text-xs text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors text-left"
                        >
                          {option.text}
                        </button>
                      ))}
                    </div>
                  )}
                  
                  <div ref={messagesEndRef} />
                </div>
                <div className="p-3 border-t dark:border-gray-700 flex gap-2 bg-white dark:bg-gray-800">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                    placeholder="Posez votre question sur ReviewSaaS Insight..."
                    className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#3758F9] dark:focus:ring-indigo-500 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                  />
                  <button
                    onClick={handleSend}
                    className="bg-[#3758F9] dark:bg-blue-600 text-white px-4 py-2 rounded-2xl shadow-lg hover:scale-105 transition-transform flex items-center gap-1"
                  >
                    <i className="fa-solid fa-paper-plane" size={16}></i>
                  </button>
                </div>
              </div>
            )}

            {activeTab === "help" && (
              <div className="flex flex-col h-full">
                <div className="p-4 space-y-4">
                  {filteredArticles.length > 0 ? (
                    filteredArticles.map((article, i) => (
                      <div
                        key={i}
                        className="p-3 bg-white dark:bg-gray-700 rounded-xl shadow-sm border dark:border-gray-600 hover:shadow-md dark:hover:bg-gray-600 cursor-pointer transition"
                        onClick={() => {
                          setActiveTab("messages");
                          setMessages((prev) => [
                            ...prev,
                            { from: "user", text: article.title },
                            { from: "bot", text: article.content },
                          ]);
                        }}
                      >
                        <h3 className="font-semibold text-sm text-[#3758F9] dark:text-indigo-400">
                          {article.title}
                        </h3>
                        <p className="text-xs text-gray-600 dark:text-gray-300 mt-1 line-clamp-2">
                          {article.content}
                        </p>
                      </div>
                    ))
                  ) : (
                    <p className="text-center text-sm text-gray-500 dark:text-gray-400">Aucun article trouvé</p>
                  )}
                </div>
                <div className="p-3 border-t dark:border-gray-700 bg-white dark:bg-gray-800">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="🔍 Rechercher dans les articles d'aide..."
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#3758F9] dark:focus:ring-indigo-500 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}