import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { resetPassword, verifyOTP, changePassword } from "../services/auth";

const ResetPassword = () => {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [newPassword, setNewPassword] = useState("");
  const [step, setStep] = useState("email"); // email | otp | password
  const [loading, setLoading] = useState(false);

  const handleSubmitEmail = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await resetPassword({ email });
      if (response.status === 200) {
        toast.success(response.data.message);
        setStep("otp");
      } else {
        toast.error(response.data.error || "Une erreur s'est produite.");
      }
    } catch(error) {
      toast.error(error.response.data.error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitOTP = async (e) => {
    e.preventDefault();
    const otpCode = otp.join("");
    if (otpCode.length !== 6) {
      toast.error("Le code OTP doit contenir exactement 6 chiffres.");
      return;
    }

    setLoading(true);
    try {
      const response = await verifyOTP({ email, otp: otpCode });
      if (response.status === 200) {
        toast.success("Code validé !");
        setStep("password");
      } else {
        toast.error("Code OTP incorrect.");
      }
    } catch {
      toast.error("Impossible de vérifier le code.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitNewPassword = async (e) => {
    e.preventDefault();
    const otpCode = otp.join("");

    setLoading(true);
    try {
      const response = await changePassword({
        email,
        otp: otpCode,
        new_password: newPassword,
        new_password_confirmation: newPassword,
      });

      if (response.status === 200) {
        toast.success("Mot de passe réinitialisé !");
        setTimeout(() => (window.location.href = "/auth/login"), 1500);
      } else {
        toast.error(response.data.error || "Une erreur s'est produite.");
      }
    } catch {
      toast.error("Impossible de mettre à jour le mot de passe.");
    } finally {
      setLoading(false);
    }
  };

const handleOtpChange = (e, index) => {
  const value = e.target.value.slice(0, 1); // garder seulement le 1er caractère (lettre ou chiffre)
  const newOtp = [...otp];
  newOtp[index] = value;
  setOtp(newOtp);

  if (value && index < 5) {
    document.getElementById(`otp-${index + 1}`).focus();
  }
};


  return (
    <div className="flex min-h-screen">
      <Toaster />
      <div className="flex flex-1 flex-col justify-center items-center px-8 lg:px-16 bg-gray-50">
        <div className="w-full max-w-sm">
          <a href="/">
            <img
              src="https://png.pngtree.com/png-clipart/20230818/original/pngtree-5-star-rating-white-illustration-picture-image_8025270.png"
              alt="Logo"
              className="h-16 mx-auto mb-6"
            />
          </a>

          {step === "email" && (
            <>
              <h2 className="text-3xl font-bold text-gray-900 text-center">
                Réinitialiser votre mot de passe
              </h2>
              <form onSubmit={handleSubmitEmail} className="mt-8 space-y-5">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                    Adresse e-mail
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-2 block w-full rounded-lg border px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-md hover:bg-blue-700 transition disabled:opacity-50"
                >
                  {loading ? "Envoi..." : "Envoyer les instructions"}
                </button>
              </form>
            </>
          )}

          {step === "otp" && (
            <>
              <h2 className="text-3xl font-bold text-gray-900 text-center">Vérification OTP</h2>
              <form onSubmit={handleSubmitOTP} className="mt-8 space-y-5">
                <label className="block text-sm font-medium text-gray-700">
                  Entrez le code OTP (6 chiffres)
                </label>
                <div className="flex justify-between mt-2">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      id={`otp-${index}`}
                      type="text"
                      maxLength="1"
                      value={digit}
                      onChange={(e) => handleOtpChange(e, index)}
                      className="w-12 h-12 text-center text-lg font-semibold border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                  ))}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-md hover:bg-blue-700 transition disabled:opacity-50"
                >
                  {loading ? "Vérification..." : "Vérifier le code"}
                </button>
              </form>
            </>
          )}

          {step === "password" && (
            <>
              <h2 className="text-3xl font-bold text-gray-900 text-center">
                Nouveau mot de passe
              </h2>
              <form onSubmit={handleSubmitNewPassword} className="mt-8 space-y-5">
                <div>
                  <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700">
                    Nouveau mot de passe
                  </label>
                  <input
                    id="newPassword"
                    type="password"
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="mt-2 block w-full rounded-lg border px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-md hover:bg-blue-700 transition disabled:opacity-50"
                >
                  {loading ? "Réinitialisation..." : "Réinitialiser"}
                </button>
              </form>
            </>
          )}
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

export default ResetPassword;
