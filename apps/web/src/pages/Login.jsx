import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../context/ThemeContext';

const Login = () => {
    const [nik, setNik] = useState('');
    const [password, setPassword] = useState('');
    const [selectedRole, setSelectedRole] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [currentSlide, setCurrentSlide] = useState(0);
    
    const navigate = useNavigate();
    const { login, isAuthenticated, loading } = useAuth();
    const { theme, toggleTheme } = useTheme();

    // Default carousel slides
    const defaultSlides = [
        {
            image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
            title: 'Pantau Supervisi Real-time',
            description: 'Lacak progress supervisi guru secara langsung dengan dashboard interaktif',
        },
        {
            image: 'https://images.unsplash.com/photo-1497633760531-fa6787ae03a7?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
            title: 'Kelola Dokumen Mudah',
            description: 'Upload dan kelola dokumen supervisi dengan sistem yang terorganisir',
        },
        {
            image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
            title: 'Laporan Komprehensif',
            description: 'Generate laporan supervisi dengan berbagai format dan visualisasi data',
        },
    ];

    // Load carousel from localStorage (synced with admin settings)
    const getCarouselSlides = () => {
        try {
            const saved = localStorage.getItem('esupervisi_carousel');
            if (saved) {
                const parsed = JSON.parse(saved);
                return parsed.map(item => ({
                    image: item.url,
                    title: item.title,
                    description: item.description || ''
                }));
            }
        } catch (e) {
            console.error('Error loading carousel:', e);
        }
        return defaultSlides;
    };

    const slides = getCarouselSlides();

    // Auto-slide carousel
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [slides.length]);

    // Redirect if already authenticated
    useEffect(() => {
        if (!loading && isAuthenticated) {
            navigate('/admin/dashboard');
        }
    }, [isAuthenticated, loading, navigate]);

    // Handle NIK input with max 16 digits
    const handleNikChange = (e) => {
        const value = e.target.value.replace(/\D/g, ''); // Only digits
        if (value.length <= 16) {
            setNik(value);
        }
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        
        // Validation
        if (!nik) {
            setError('NIK harus diisi');
            return;
        }
        if (!password) {
            setError('Password harus diisi');
            return;
        }
        if (!selectedRole) {
            setError('Pilih role terlebih dahulu');
            return;
        }
        
        setIsLoading(true);
        
        const result = await login(selectedRole, nik, password);
        
        if (result.success) {
            navigate('/admin/dashboard');
        } else {
            setError(result.error || 'Login gagal');
        }
        
        setIsLoading(false);
    };

    const roles = [
        { id: 'admin', label: 'Administrator', icon: 'admin_panel_settings' },
        { id: 'kepala_sekolah', label: 'Kepala Sekolah', icon: 'school' },
        { id: 'guru', label: 'Guru', icon: 'person' },
    ];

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
        <div className="min-h-screen bg-background-light dark:bg-background-dark font-display flex">
            {/* Left Section - Carousel (60%) */}
            <div className="hidden lg:block lg:w-[60%] relative overflow-hidden">
                {/* Full-screen Image Carousel */}
                <div className="absolute inset-0">
                    {slides.map((slide, index) => (
                        <div 
                            key={index}
                            className={`absolute inset-0 transition-opacity duration-700 ${
                                index === currentSlide ? 'opacity-100' : 'opacity-0'
                            }`}
                        >
                            {/* Background Image */}
                            <img 
                                src={slide.image} 
                                alt={slide.title}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                    e.target.src = `https://picsum.photos/seed/${index + 1}/1200/800`;
                                }}
                            />
                            {/* Shadow Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                        </div>
                    ))}
                </div>
                
                {/* Text Content Overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-12 z-10">
                    {slides.map((slide, index) => (
                        <div 
                            key={index}
                            className={`transition-all duration-500 ${
                                index === currentSlide 
                                    ? 'opacity-100 translate-y-0' 
                                    : 'opacity-0 translate-y-4 absolute'
                            }`}
                        >
                            {index === currentSlide && (
                                <>
                                    <h2 className="text-3xl font-bold text-white mb-3 drop-shadow-lg">{slide.title}</h2>
                                    <p className="text-white/90 text-lg leading-relaxed max-w-md drop-shadow">{slide.description}</p>
                                </>
                            )}
                        </div>
                    ))}
                    
                    {/* Dots */}
                    <div className="flex gap-2 mt-8">
                        {slides.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentSlide(index)}
                                className={`h-2 rounded-full transition-all ${
                                    index === currentSlide 
                                        ? 'bg-white w-8' 
                                        : 'bg-white/50 hover:bg-white/70 w-2'
                                }`}
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* Right Section - Login Form (40%) */}
            <div className="flex-1 flex flex-col p-6 lg:p-12">
                {/* Theme Toggle */}
                <div className="flex justify-end mb-4 lg:mb-0">
                    <button 
                        onClick={toggleTheme}
                        className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-700 dark:hover:text-white transition-colors"
                        title={theme === 'light' ? "Switch to Dark Mode" : "Switch to Light Mode"}
                    >
                        <span className="material-symbols-outlined text-[24px]">
                            {theme === 'light' ? 'dark_mode' : 'light_mode'}
                        </span>
                    </button>
                </div>
                
                <div className="flex-1 flex flex-col items-center justify-center">
                <div className="w-full max-w-md">
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 dark:bg-primary/20 rounded-xl mb-4">
                            <span className="material-symbols-outlined text-primary text-4xl">school</span>
                        </div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">E-Supervisi v2.0</h1>
                        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Sistem Manajemen Supervisi Terpadu</p>
                    </div>

                    {/* Welcome Text */}
                    <div className="mb-6">
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                            Selamat Datang! 👋
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400 text-sm">
                            Masuk ke akun Anda untuk melanjutkan
                        </p>
                    </div>

                    {/* Login Form */}
                    <form onSubmit={handleLogin} className="space-y-5">
                        {/* Error Message */}
                        {error && (
                            <div className="flex items-center gap-3 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl">
                                <span className="material-symbols-outlined text-red-500">error</span>
                                <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>
                            </div>
                        )}

                        {/* NIK Field */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-900 dark:text-white">
                                NIK <span className="text-gray-400 font-normal">(16 digit)</span>
                            </label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-gray-400 text-xl">badge</span>
                                <input
                                    type="text"
                                    inputMode="numeric"
                                    value={nik}
                                    onChange={handleNikChange}
                                    placeholder="Masukkan 16 digit NIK"
                                    maxLength={16}
                                    disabled={isLoading}
                                    className="w-full h-12 pl-12 pr-4 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                />
                                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-400">
                                    {nik.length}/16
                                </span>
                            </div>
                        </div>

                        {/* Password Field */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-900 dark:text-white">
                                Password
                            </label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-gray-400 text-xl">lock</span>
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Masukkan password"
                                    disabled={isLoading}
                                    className="w-full h-12 pl-12 pr-12 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-0 top-0 h-12 w-12 flex items-center justify-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                                >
                                    <span className="material-symbols-outlined text-xl">
                                        {showPassword ? 'visibility_off' : 'visibility'}
                                    </span>
                                </button>
                            </div>
                        </div>

                        {/* Role Selection */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-900 dark:text-white">
                                Login Sebagai
                            </label>
                            <div className="grid grid-cols-3 gap-3">
                                {roles.map((role) => (
                                    <button
                                        key={role.id}
                                        type="button"
                                        onClick={() => setSelectedRole(role.id)}
                                        disabled={isLoading}
                                        className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                                            selectedRole === role.id
                                                ? 'border-primary bg-primary/5 dark:bg-primary/10'
                                                : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                                        }`}
                                    >
                                        <span className={`material-symbols-outlined text-2xl ${
                                            selectedRole === role.id ? 'text-primary' : 'text-gray-400'
                                        }`}>
                                            {role.icon}
                                        </span>
                                        <span className={`text-xs font-medium text-center ${
                                            selectedRole === role.id 
                                                ? 'text-primary' 
                                                : 'text-gray-600 dark:text-gray-400'
                                        }`}>
                                            {role.label}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full h-12 flex items-center justify-center gap-2 rounded-xl bg-primary hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold transition-all shadow-lg shadow-primary/30"
                        >
                            {isLoading ? (
                                <>
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                    Memproses...
                                </>
                            ) : (
                                <>
                                    <span className="material-symbols-outlined">login</span>
                                    Masuk
                                </>
                            )}
                        </button>
                    </form>

                    {/* Admin Info */}
                    <div className="mt-8 p-4 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl">
                        <div className="flex items-start gap-3">
                            <span className="material-symbols-outlined text-primary">info</span>
                            <div className="text-sm">
                                <p className="font-medium text-gray-900 dark:text-white mb-1">Default Admin</p>
                                <p className="text-gray-500 dark:text-gray-400">
                                    NIK: <code className="bg-gray-200 dark:bg-gray-700 px-1.5 py-0.5 rounded text-xs">0000000000000001</code>
                                </p>
                                <p className="text-gray-500 dark:text-gray-400">
                                    Password: <code className="bg-gray-200 dark:bg-gray-700 px-1.5 py-0.5 rounded text-xs">admin123</code>
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <p className="text-center text-sm text-gray-400 dark:text-gray-500 mt-8">
                        © 2024 E-Supervisi. All rights reserved.
                    </p>
                </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
