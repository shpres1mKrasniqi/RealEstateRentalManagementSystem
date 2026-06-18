import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { authFetch } from "../api/authFetch";
import { useNavigate } from "react-router-dom";
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";

export default function RegisterClient(){
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [profession, setProfession] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [passwordShown, setPasswordShown] = useState(false);
  
    const togglePasswordVisiblity = () => setPasswordShown((cur) => !cur);

    const handleRegister = async (e) => {
        e.preventDefault();

        if (!name || !profession || !email || !password) {
            toast.error("Ju lutem plotësoni të gjitha fushat!");
            return;
        }

        if (password.length < 8) {
            toast.error("Fjalëkalimi shumë i shkurtër");
            return;
        }

        if (!/[a-zA-Z]/.test(password)) {
            toast.error("Duhet të përmbajë shkronja");
            return;
        }

        setLoading(true);

        try{
            const response = await authFetch("/auth/register/client", {
                method: "POST",
                body: JSON.stringify({
                    name,
                    profession,
                    email,
                    password,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                toast.error(data.error || "Regjistrimi dështoi");
                return;
            }

            toast.success("Klienti u regjistrua me sukses!");
            setTimeout( () => navigate("/"), 1000);

        }
        catch(err){
            toast.error("Diçka dështoi gjatë regjistrimit!");
        }
        finally{
            setLoading(false);
        }
    };

    return (
        <>
            <ToastContainer theme="colored" position="top-center" />
            <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl shadow-xl border border-gray-200">
                    <div className="text-center">
                        <div className="mx-auto h-12 w-12 bg-green-600 rounded-full flex items-center justify-center mb-4">
                            <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                        </div>
                        <h2 className="mt-2 text-3xl font-bold text-gray-900">
                            Regjistrohu si Klient
                        </h2>
                        <p className="mt-2 text-sm text-gray-600">
                            Krijo llogarinë tënde të re të klientit
                        </p>
                    </div>
                    
                    <form className="mt-8 space-y-6" onSubmit={handleRegister}>
                      
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                                Emri i Plotë
                            </label>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                required
                                className="relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 focus:z-10 transition-colors duration-200"
                                placeholder="Shkruani emrin tuaj të plotë"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>

                     
                        <div>
                            <label htmlFor="profession" className="block text-sm font-medium text-gray-700 mb-2">
                                Profesioni
                            </label>
                            <input
                                id="profession"
                                name="profession"
                                type="text"
                                required
                                className="relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 focus:z-10 transition-colors duration-200"
                                placeholder="Shkruani profesionin tuaj"
                                value={profession}
                                onChange={(e) => setProfession(e.target.value)}
                            />
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                Email
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                className="relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 focus:z-10 transition-colors duration-200"
                                placeholder="Shkruani email-in tuaj"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                  
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                                Fjalëkalimi
                            </label>
                            <div className="relative">
                                <input
                                    id="password"
                                    name="password"
                                    type={passwordShown ? "text" : "password"}
                                    autoComplete="new-password"
                                    required
                                    className="relative block w-full px-3 py-3 pr-10 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 focus:z-10 transition-colors duration-200"
                                    placeholder="Krijoni një fjalëkalim"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                                <button
                                    type="button"
                                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors duration-200"
                                    onClick={togglePasswordVisiblity}
                                >
                                    {passwordShown ? (
                                        <EyeSlashIcon className="h-5 w-5" />
                                    ) : (
                                        <EyeIcon className="h-5 w-5" />
                                    )}
                                </button>
                            </div>
                        </div>

                  
                        <div>
                            <button
                                type="submit"
                                disabled={loading}
                                className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 shadow-sm"
                            >
                                {loading ? (
                                    <div className="flex items-center">
                                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Duke procesuar...
                                    </div>
                                ) : (
                                    "Regjistrohu si Klient"
                                )}
                            </button>
                        </div>

                     
                        <div className="text-center">
                            <p className="text-sm text-gray-600">
                                Keni tashmë një llogari?{" "}
                                <span
                                    onClick={() => navigate("/")}
                                    className="font-medium text-green-600 hover:text-green-500 cursor-pointer transition-colors duration-200"
                                >
                                    Kyçu
                                </span>
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}