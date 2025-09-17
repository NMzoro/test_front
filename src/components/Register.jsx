import { useState} from "react";
import { register } from "../services/auth";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const[error,setError] = useState(null)
  const navigate = useNavigate('')

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const clear = ()=>{
    setFormData({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    password_confirmation: "",
    })
  }

  const handleSubmit = async(e) => {
    e.preventDefault();
    try {
      const response = await register(formData)
      if(response.status === 201){
        toast.success(response.data.message)
        setTimeout(()=>{
            navigate('/auth/login')
        },2000)
      }
    } catch (error) {
      const errorMessage = 
        error.response.data?.message 
      setError(errorMessage) 
    }
    clear()
  };

  return (
    <div className="flex min-h-screen">
            <Toaster
        position="top-center"
        reverseOrder={false}
      />
      {/* Partie gauche */}
           <div className="hidden lg:flex flex-1 bg-gradient-to-r from-sky-500 to-blue-600  items-center justify-center text-white px-12">
        <div className="text-center max-w-md">
          <div className="mb-8">
            <i className="fas fa-rocket text-5xl mb-4 text-white opacity-90"></i>
            <h1 className="text-4xl font-bold mb-4 drop-shadow-lg">
              Bienvenue sur notre plateforme
            </h1>
          </div>
          
          <h2 className="text-xl font-semibold mb-6 opacity-90">
            Accélérez votre croissance
          </h2>
          
          <p className="text-base opacity-85 leading-relaxed mb-8">
            Rejoignez des milliers d'entreprises qui nous font confiance pour transformer leurs opérations.
          </p>

          <div className="mt-8 space-y-4">
            <div className="flex items-center justify-center gap-3 bg-white bg-opacity-10 p-3 rounded-lg">
              <i className="fas fa-shield-alt text-blue-300 text-xl"></i>
              <span>Sécurisé & Fiable</span>
            </div>
            <div className="flex items-center justify-center gap-3 bg-white bg-opacity-10 p-3 rounded-lg">
              <i className="fas fa-headset text-blue-300 text-xl"></i>
              <span>Support 24/7</span>
            </div>
            <div className="flex items-center justify-center gap-3 bg-white bg-opacity-10 p-3 rounded-lg">
              <i className="fas fa-bolt text-blue-300 text-xl"></i>
              <span>Intégration facile</span>
            </div>
          </div>
        </div>
      </div>


      {/* Partie droite - Design amélioré */}
      <div className="flex flex-1 flex-col justify-center items-center px-8 lg:px-16 bg-gray-50">
        <div className="w-full max-w-sm">
          {/* Logo */}
          <a href="/">
            <img src="https://png.pngtree.com/png-clipart/20230818/original/pngtree-5-star-rating-white-illustration-picture-image_8025270.png" alt="Logo" className="h-16 mx-auto mb-6" />
          </a>

          {/* Titre */}
          <h2 className="text-3xl font-bold text-gray-900 text-center">
            Créer un compte
          </h2>
          <p className="mt-2 text-gray-600 text-center text-sm">
            Avez-vous déjà un compte ?{" "}
            <a href="/auth/login" className="font-semibold bg-gradient-to-r from-sky-500 to-blue-600 bg-clip-text text-transparent hover:underline">
              Se connecter
            </a>
          </p>
          {/* Formulaire */}
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            {/* Prénom et Nom */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700">
                  Prénom
                </label>
                <div className="relative mt-2">
                  <input
                    type="text"
                    name="first_name"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    placeholder="Votre prénom"
                    className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-400 outline-none pl-10"
                  />
                  <i className="fas fa-user absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                </div>
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700">
                  Nom
                </label>
                <div className="relative mt-2">
                  <input
                    type="text"
                    name="last_name"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    placeholder="Votre nom"
                    className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-400 outline-none pl-10"
                  />
                  <i className="fas fa-user absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                </div>
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Adresse e-mail
              </label>
              <div className="relative mt-2">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="exemple@domaine.com"
                  className={`block w-full rounded-lg border px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 pl-10 ${
                    error ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {/* Icône de l'email */}
                <i className="fas fa-envelope absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
              </div>
              {/* Message d'erreur */}
              {error && (
                <p className="mt-1 text-sm text-red-500">
                  <i className="fas fa-exclamation-circle mr-1"></i>
                  {error}
                </p>
              )}
            </div>


            {/* Mot de passe et Confirmer */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700">
                  Mot de passe
                </label>
                <div className="relative mt-2">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    placeholder="Entrez votre mot de passe"
                    className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-400 outline-none pl-10 pr-10"
                  />
                  <i className="fas fa-lock absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                  <span
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? (
                      <i className="fas fa-eye-slash text-sm"></i>
                    ) : (
                      <i className="fas fa-eye text-sm"></i>
                    )}
                  </span>
                </div>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Confirmer le mot de passe
              </label>
              <div className="relative mt-2">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="password_confirmation"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  placeholder="Confirmez votre mot de passe"
                  className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-400 outline-none pl-10 pr-10"
                />
                <i className="fas fa-lock absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                <span
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-400 hover:text-gray-600"
                >
                  {showConfirmPassword ? (
                    <i className="fas fa-eye-slash text-sm"></i>
                  ) : (
                    <i className="fas fa-eye text-sm"></i>
                  )}
                </span>
              </div>
            </div>

            {/* Bouton */}
            <button
              type="submit"
              className="w-full rounded-lg btn-primary px-4 py-2 text-sm font-semibold text-white shadow-md hover:bg-blue-700 transition flex items-center justify-center gap-2"
            >
              <i className="fas fa-user-plus"></i>
              Créer le compte
            </button>
            
            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-gray-50 px-2 text-gray-500">
                  Ou continuez avec
                </span>
              </div>
            </div>

            {/* Boutons sociaux */}
            <div className="flex gap-3">
              <button className="btn-google flex w-1/2 items-center justify-center gap-2 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50">
                <img
                  src="https://www.svgrepo.com/show/355037/google.svg"
                  alt="Google"
                  className="w-5 h-5"
                />
                Google
              </button>
              <button className="btn-facebook flex w-1/2 items-center justify-center gap-2 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/2021_Facebook_icon.svg/2048px-2021_Facebook_icon.svg.png"
                  alt="Facebook"
                  className="w-5 h-5 rounded-full bg-white"
                />
                Facebook
              </button>
            </div>
          </form>

          {/* Footer */}
          <footer className="mt-12 text-center text-sm text-gray-500">
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold bg-gradient-to-r from-sky-500 to-blue-600 bg-clip-text text-transparent">Review Saas</span>. Tous droits réservés.
          </footer>
        </div>
      </div>
    </div>
  );
};

export default Register;