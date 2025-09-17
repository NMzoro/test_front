import { useContext, useState } from "react";
import { AuthContext } from "../contexts/AuthContext";
const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const{loginUser,user}=useContext(AuthContext)
  const[formData,setFormData] = useState({email:'',password:''})
  const[error,setError] = useState('')
  const handleSubmit = async(e)=>{
    e.preventDefault()
    try {
      const response = await loginUser(formData)
      const userRole = response.data.role
      if(userRole === 'admin'){
        Navigate('/admin/dashboard')
      }else if(userRole === 'client'){
        Navigate('/client/dashboard')
      }else{
        setError('Unknow user role')
      }
    } catch (error) {
      const errorMessage = 
        error.response.data?.error ||
        error.response?.data?.message ||
        error.response?.data?.errors?.email?.[0] ||
        'Login Failed. Please try again'
      setError(errorMessage)
    }
  }
  
  return (
    <div className="flex min-h-screen">
      {/* Partie gauche */}
      <div className="flex flex-1 flex-col justify-center items-center px-8 lg:px-16 bg-gray-50">
        <div className="w-full max-w-sm">
          {/* Logo */}
          <a href="/">
            <img
              src="https://png.pngtree.com/png-clipart/20230818/original/pngtree-5-star-rating-white-illustration-picture-image_8025270.png"
              alt="Logo"
              className="h-16 mx-auto mb-6"
            />
          </a>

          {/* Titre */}
          <h2 className="text-3xl font-bold text-gray-900 text-center">
            Bienvenue !
          </h2>
          <p className="mt-2 text-gray-600 text-center text-sm">
            Vous n'avez pas de compte ?{" "}
          <a
            href="/auth/register"
            className="font-semibold bg-gradient-to-r from-sky-500 to-blue-600 bg-clip-text text-transparent hover:underline"
          >
            S'inscrire
          </a>

          </p>

          {/* Formulaire */}
          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
                Adresse e-mail
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="exemple@domaine.com"
                className={`mt-2 block w-full rounded-lg border px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                  error ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              
              {/* Message d'erreur */}
              {error && (
                <p className="mt-1 text-sm text-red-500">
                  <i className="fas fa-exclamation-circle mr-1"></i>
                  {error}
                </p>
              )}
            </div>


            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700"
              >
                Mot de passe
              </label>
              <div className="relative mt-2">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={formData.password}
                  onChange={(e)=>setFormData({...formData,password:e.target.value})}
                  placeholder="Entrez votre mot de passe"
                  className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-400 outline-none pr-10"
                />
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

            {/* Bouton Connexion */}
            <button
              type="submit"
              className="w-full rounded-lg btn-primary px-4 py-2 text-sm font-semibold text-white shadow-md hover:bg-blue-700 transition"
            >
              Se connecter
            </button>

            {/* Options */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center text-gray-600">
                <input
                  type="checkbox"
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-2">Se souvenir de moi</span>
              </label>
              <a href="/auth/forgot-password" className="bg-gradient-to-r from-sky-500 to-blue-600 bg-clip-text text-transparent hover:underline">
                Mot de passe oublié ?
              </a>
            </div>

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
            © {new Date().getFullYear()} <span className="font-semibold bg-gradient-to-r from-sky-500 to-blue-600 bg-clip-text text-transparent">Review Saas</span>. Tous droits réservés.
          </footer>
        </div>
      </div>

      {/* Partie droite - Design amélioré */}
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
    </div>
  );
};

export default Login;