import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    
    const navigate = useNavigate();
    const { register, isAuthenticated, loading } = useAuth();

    // Redirect if already authenticated
    useEffect(() => {
        if (!loading && isAuthenticated) {
            navigate('/admin/dashboard');
        }
    }, [isAuthenticated, loading, navigate]);

    const handleRegister = async (e) => {
        e.preventDefault();
        setError('');
        
        // Validation
        if (!name || !email || !password) {
            setError('Semua field harus diisi');
            return;
        }
        
        if (password.length < 8) {
            setError('Password minimal 8 karakter');
            return;
        }
        
        if (password !== confirmPassword) {
            setError('Password tidak cocok');
            return;
        }
        
        setIsLoading(true);
        
        try {
            const result = await register(email, password, name);
            
            if (result.success) {
                navigate('/admin/dashboard');
            } else {
                setError(result.error || 'Registrasi gagal. Silakan coba lagi.');
            }
        } catch (err) {
            setError('Terjadi kesalahan. Silakan coba lagi.');
        } finally {
            setIsLoading(false);
        }
    };

    // Show loading while checking session
    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-background-light dark:bg-background-dark">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-gray-500 dark:text-gray-400">Memuat...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-1 w-full min-h-screen bg-background-light dark:bg-background-dark font-display">
            {/* Left Section */}
            <div className="hidden lg:flex lg:w-[60%] relative bg-gray-100 dark:bg-gray-900 overflow-hidden items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/5 dark:from-primary/20 dark:to-[#0f0e1b]"></div>
                <div className="relative z-10 flex flex-col items-center justify-center text-center p-12 max-w-lg">
                    <div className="w-24 h-24 bg-white dark:bg-gray-800 rounded-2xl shadow-xl flex items-center justify-center mb-8 text-primary ring-1 ring-gray-100 dark:ring-gray-700">
                        <span className="material-symbols-outlined text-5xl">person_add</span>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                        Daftar Akun Baru
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400 text-lg leading-relaxed">
                        Buat akun untuk mengakses sistem E-Supervisi dan mengelola kegiatan supervisi pembelajaran.
                    </p>
                </div>
            </div>

            {/* Register Form Section */}
            <div className="flex flex-col items-center justify-center w-full lg:w-[40%] min-h-screen bg-background-light dark:bg-background-dark p-8 lg:p-12 z-10">
                <div className="w-full max-w-[480px] flex flex-col gap-6">
                    <div className="flex flex-col items-center text-center space-y-2">
                        <div className="h-16 w-16 bg-primary/10 rounded-xl flex items-center justify-center mb-2">
                            <span className="material-symbols-outlined text-primary text-4xl">how_to_reg</span>
                        </div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Registrasi</h1>
                        <p className="text-gray-500 dark:text-gray-400 text-base">Buat akun E-Supervisi baru</p>
                    </div>
                    
                    <div className="bg-white dark:bg-[#1e1e1e] rounded-xl shadow-[0_4px_24px_rgba(0,0,0,0.04)] dark:shadow-none border border-gray-100 dark:border-gray-800 overflow-hidden">
                        <form onSubmit={handleRegister} className="p-8 flex flex-col gap-5">
                            {/* Error Message */}
                            {error && (
                                <div className="flex items-center gap-3 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                                    <span className="material-symbols-outlined text-red-500">error</span>
                                    <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>
                                </div>
                            )}
                            
                            {/* Name Field */}
                            <div className="flex flex-col gap-2">
                                <label className="text-gray-900 dark:text-white text-sm font-medium">
                                    Nama Lengkap
                                </label>
                                <input 
                                    className="form-input flex w-full rounded-lg text-gray-900 dark:text-white bg-white dark:bg-gray-800 border border-[#dcdce5] dark:border-gray-700 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none h-12 px-4 placeholder:text-gray-400 dark:placeholder:text-gray-500 text-base transition-all" 
                                    placeholder="John Doe" 
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    disabled={isLoading}
                                    autoComplete="name"
                                />
                            </div>
                            
                            {/* Email Field */}
                            <div className="flex flex-col gap-2">
                                <label className="text-gray-900 dark:text-white text-sm font-medium">
                                    Email Address
                                </label>
                                <input 
                                    className="form-input flex w-full rounded-lg text-gray-900 dark:text-white bg-white dark:bg-gray-800 border border-[#dcdce5] dark:border-gray-700 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none h-12 px-4 placeholder:text-gray-400 dark:placeholder:text-gray-500 text-base transition-all" 
                                    placeholder="admin@esupervisi.com" 
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    disabled={isLoading}
                                    autoComplete="email"
                                />
                            </div>
                            
                            {/* Password Field */}
                            <div className="flex flex-col gap-2">
                                <label className="text-gray-900 dark:text-white text-sm font-medium">
                                    Password
                                </label>
                                <div className="flex w-full items-stretch rounded-lg group relative">
                                    <input 
                                        className="form-input flex w-full flex-1 rounded-l-lg rounded-r-none text-gray-900 dark:text-white bg-white dark:bg-gray-800 border border-[#dcdce5] dark:border-gray-700 border-r-0 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none h-12 px-4 placeholder:text-gray-400 dark:placeholder:text-gray-500 text-base transition-all z-10" 
                                        placeholder="Minimal 8 karakter" 
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        disabled={isLoading}
                                        autoComplete="new-password"
                                    />
                                    <div 
                                        className="flex items-center justify-center px-4 bg-white dark:bg-gray-800 border border-[#dcdce5] dark:border-gray-700 border-l-0 rounded-r-lg text-gray-400 cursor-pointer transition-all hover:text-gray-600"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        <span className="material-symbols-outlined text-[20px]">{showPassword ? 'visibility_off' : 'visibility'}</span>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Confirm Password Field */}
                            <div className="flex flex-col gap-2">
                                <label className="text-gray-900 dark:text-white text-sm font-medium">
                                    Konfirmasi Password
                                </label>
                                <input 
                                    className="form-input flex w-full rounded-lg text-gray-900 dark:text-white bg-white dark:bg-gray-800 border border-[#dcdce5] dark:border-gray-700 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none h-12 px-4 placeholder:text-gray-400 dark:placeholder:text-gray-500 text-base transition-all" 
                                    placeholder="Ulangi password" 
                                    type={showPassword ? "text" : "password"}
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    disabled={isLoading}
                                    autoComplete="new-password"
                                />
                            </div>
                            
                            <button 
                                type="submit"
                                disabled={isLoading}
                                className="flex w-full items-center justify-center rounded-lg bg-primary hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed h-12 px-5 text-white text-base font-semibold shadow-sm transition-all active:scale-[0.98] mt-2"
                            >
                                {isLoading ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                                        Mendaftar...
                                    </>
                                ) : (
                                    'Daftar Sekarang'
                                )}
                            </button>
                        </form>
                    </div>
                    
                    {/* Login Link */}
                    <div className="text-center">
                        <p className="text-gray-500 dark:text-gray-400 text-sm">
                            Sudah punya akun?{' '}
                            <Link to="/" className="text-primary hover:text-primary/80 font-medium transition-colors">
                                Masuk disini
                            </Link>
                        </p>
                    </div>
                    
                    <div className="flex flex-col items-center gap-4">
                        <p className="text-[#656487] dark:text-gray-500 text-sm font-normal text-center">
                            © 2024 E-Supervisi. All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
