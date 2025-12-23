import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { userApi, subjectApi, levelApi } from '../lib/api';

const UserForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditMode = !!id;

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        role: '',
        status: 'active',
        nik: '',
        levelId: '',
        subjectId: ''
    });
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [generatedPassword, setGeneratedPassword] = useState(null);
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [fetchLoading, setFetchLoading] = useState(false);
    
    // Master data for dropdowns
    const [subjects, setSubjects] = useState([]);
    const [levels, setLevels] = useState([]);

    // Generate random 8 character password
    const generatePassword = () => {
        const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
        let password = '';
        for (let i = 0; i < 8; i++) {
            password += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return password;
    };

    // Fetch master data for dropdowns
    useEffect(() => {
        const fetchMasterData = async () => {
            try {
                const [subjectsRes, levelsRes] = await Promise.all([
                    subjectApi.getAll(),
                    levelApi.getAll()
                ]);
                setSubjects(subjectsRes?.data || subjectsRes || []);
                setLevels(levelsRes?.data || levelsRes || []);
            } catch (error) {
                console.error('Error fetching master data:', error);
            }
        };
        fetchMasterData();
    }, []);

    useEffect(() => {
        if (isEditMode && id) {
            const fetchUser = async () => {
                setFetchLoading(true);
                try {
                    const response = await userApi.getById(id);
                    const user = response?.data || response;
                    if (user) {
                        setFormData({
                            name: user.name || '',
                            email: user.email || '',
                            role: user.role || '',
                            status: user.status || 'active',
                            nik: user.nik || '',
                            levelId: user.levelId || '',
                            subjectId: user.subjectId || ''
                        });
                    }
                } catch (error) {
                    console.error('Error fetching user:', error);
                    setErrors({ submit: 'Gagal memuat data pengguna' });
                }
                setFetchLoading(false);
            };
            fetchUser();
        }
    }, [isEditMode, id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear error for the field being changed
        setErrors(prev => ({
            ...prev,
            [name]: undefined
        }));
    };

    // Handle NIK input with max 16 digits only
    const handleNikChange = (e) => {
        const value = e.target.value.replace(/\D/g, ''); // Only digits
        if (value.length <= 16) {
            setFormData(prev => ({ ...prev, nik: value }));
            setErrors(prev => ({ ...prev, nik: undefined }));
        }
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.name) newErrors.name = 'Nama wajib diisi';
        if (!formData.nik) {
            newErrors.nik = 'NIK wajib diisi';
        } else if (formData.nik.length !== 16) {
            newErrors.nik = 'NIK harus 16 digit';
        }
        if (!formData.role) newErrors.role = 'Role wajib dipilih';
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validate()) return;
        
        setIsSubmitting(true);
        
        // Auto-generate password for new users
        const newPassword = !isEditMode ? generatePassword() : null;
        
        const userData = {
            name: formData.name,
            email: formData.email,
            nik: formData.nik,
            role: formData.role,
            status: formData.status,
            levelId: formData.levelId || null,
            subjectId: formData.subjectId || null,
        };
        
        if (newPassword) {
            userData.password = newPassword;
        }
        
        try {
            if (isEditMode) {
                await userApi.update(id, userData);
                navigate('/admin/users');
            } else {
                await userApi.create(userData);
                // Show success modal with generated password
                setGeneratedPassword(newPassword);
                setShowSuccessModal(true);
            }
        } catch (error) {
            console.error('Error submitting:', error);
            setErrors({ submit: typeof error === 'string' ? error : 'Gagal menyimpan pengguna' });
        }
        setIsSubmitting(false);
    };

    const handleCloseSuccessModal = () => {
        setShowSuccessModal(false);
        navigate('/admin/users');
    };

    return (
        <div className="mx-auto max-w-[800px] flex flex-col gap-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex flex-col gap-1">
                    <h2 className="text-3xl font-bold tracking-tight text-text-main dark:text-white">
                        {isEditMode ? 'Edit User' : 'Tambah User Baru'}
                    </h2>
                    <p className="text-text-secondary dark:text-gray-400">
                        {isEditMode ? 'Update informasi pengguna.' : 'Buat akun pengguna baru.'}
                    </p>
                </div>
                <button 
                    onClick={() => navigate('/admin/users')}
                    className="flex items-center gap-2 text-text-secondary dark:text-gray-400 hover:text-text-main dark:hover:text-white transition-colors"
                >
                    <span className="material-symbols-outlined">arrow_back</span>
                    Kembali
                </button>
            </div>
            
            {/* Form Card */}
            <div className="bg-white dark:bg-[#1e1e1e] rounded-xl border border-[#e5e7eb] dark:border-gray-800 shadow-sm overflow-hidden">
                <form onSubmit={handleSubmit} className="p-6 md:p-8 flex flex-col gap-8">
                    
                    {/* Submit Error */}
                    {errors.submit && (
                        <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                            <p className="text-red-600 dark:text-red-400 text-sm">{errors.submit}</p>
                        </div>
                    )}
                    
                    {/* Section: Personal Information */}
                    <div className="flex flex-col gap-6">
                        <h3 className="text-lg font-bold text-text-main dark:text-white border-b border-[#f1f0f4] dark:border-gray-800 pb-2">
                            Informasi Personal
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="col-span-1 md:col-span-2 flex flex-col gap-1.5">
                                <label className="text-sm font-bold text-text-main dark:text-white">Nama Lengkap <span className="text-red-500">*</span></label>
                                <input 
                                    type="text" 
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="contoh: Ahmad Santoso"
                                    className={`px-4 h-11 bg-[#f8f8fa] dark:bg-gray-800 rounded-lg border-none focus:ring-2 focus:ring-primary/20 text-sm w-full text-text-main dark:text-white placeholder-text-secondary dark:placeholder-gray-500 transition-all ${errors.name ? 'ring-2 ring-red-500/20 bg-red-50 dark:bg-red-900/10' : ''}`}
                                />
                                {errors.name && <span className="text-xs text-red-500 font-medium">{errors.name}</span>}
                            </div>
                            <div className="flex flex-col gap-1.5">
                                <label className="text-sm font-bold text-text-main dark:text-white">NIK <span className="text-red-500">*</span></label>
                                <input 
                                    type="text" 
                                    name="nik"
                                    value={formData.nik}
                                    onChange={handleNikChange}
                                    maxLength={16}
                                    inputMode="numeric"
                                    className={`px-4 h-11 bg-[#f8f8fa] dark:bg-gray-800 rounded-lg border-none focus:ring-2 focus:ring-primary/20 text-sm w-full text-text-main dark:text-white placeholder-text-secondary dark:placeholder-gray-500 transition-all ${errors.nik ? 'ring-2 ring-red-500/20 bg-red-50 dark:bg-red-900/10' : ''}`}
                                    placeholder="16 digit NIK"
                                />
                                <span className="text-xs text-text-secondary dark:text-gray-400">{formData.nik.length}/16 digit</span>
                                {errors.nik && <span className="text-xs text-red-500 font-medium">{errors.nik}</span>}
                            </div>
                            <div className="flex flex-col gap-1.5">
                                <label className="text-sm font-bold text-text-main dark:text-white">Email</label>
                                <input 
                                    type="email" 
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="contoh: ahmad@example.com"
                                    className="px-4 h-11 bg-[#f8f8fa] dark:bg-gray-800 rounded-lg border-none focus:ring-2 focus:ring-primary/20 text-sm w-full text-text-main dark:text-white placeholder-text-secondary dark:placeholder-gray-500 transition-all"
                                />
                            </div>
                            <div className="col-span-1 flex flex-col gap-1.5">
                                <label className="text-sm font-bold text-text-main dark:text-white">
                                    Role <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <select 
                                        name="role"
                                        value={formData.role}
                                        onChange={handleChange}
                                        className={`w-full rounded-lg border-none bg-[#f8f8fa] dark:bg-gray-800 focus:bg-white dark:focus:bg-gray-700 focus:ring-2 focus:ring-primary/20 text-text-main dark:text-white text-sm h-11 px-4 appearance-none pr-10 cursor-pointer transition-all ${errors.role ? 'ring-2 ring-red-500/20 bg-red-50 dark:bg-red-900/10' : ''}`}
                                    >
                                        <option value="" disabled>Pilih Role</option>
                                        <option value="admin">Administrator</option>
                                        <option value="kepala_sekolah">Kepala Sekolah</option>
                                        <option value="guru">Guru</option>
                                    </select>
                                    <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-text-secondary dark:text-gray-400">
                                        <span className="material-symbols-outlined text-[20px]">expand_more</span>
                                    </div>
                                </div>
                                {errors.role && <span className="text-xs text-red-500 font-medium">{errors.role}</span>}
                            </div>
                            <div className="col-span-1 flex flex-col gap-1.5">
                                <label className="text-sm font-bold text-text-main dark:text-white">
                                    Status
                                </label>
                                <div className="flex items-center gap-6 h-11">
                                    <label className="inline-flex items-center cursor-pointer group">
                                        <input 
                                            type="radio" 
                                            name="status" 
                                            value="active"
                                            checked={formData.status === 'active'}
                                            onChange={handleChange}
                                            className="w-4 h-4 text-primary border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 focus:ring-primary focus:ring-offset-0 transition-colors cursor-pointer"
                                        />
                                        <span className="ml-2 text-sm text-text-main dark:text-white font-medium group-hover:text-primary transition-colors">Aktif</span>
                                    </label>
                                    <label className="inline-flex items-center cursor-pointer group">
                                        <input 
                                            type="radio" 
                                            name="status" 
                                            value="inactive"
                                            checked={formData.status === 'inactive'}
                                            onChange={handleChange}
                                            className="w-4 h-4 text-primary border-gray-300 focus:ring-primary focus:ring-offset-0 transition-colors cursor-pointer"
                                        />
                                        <span className="ml-2 text-sm text-text-main dark:text-white font-medium group-hover:text-primary transition-colors">Nonaktif</span>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Khusus Guru Divider */}
                    {formData.role === 'guru' && (
                        <>
                            <div className="relative flex items-center py-2">
                                <div className="flex-grow border-t border-dashed border-gray-300 dark:border-gray-700"></div>
                                <div className="flex-shrink-0 mx-4 flex items-center gap-1 text-xs font-bold text-primary bg-primary/10 px-3 py-1.5 rounded-full uppercase tracking-wide">
                                    <span className="material-symbols-outlined text-[14px]">school</span>
                                    Khusus Guru
                                </div>
                                <div className="flex-grow border-t border-dashed border-gray-300 dark:border-gray-700"></div>
                            </div>

                            <div className="flex flex-col gap-6">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div className="col-span-1">
                                        <label className="block text-sm font-bold text-text-main dark:text-white mb-2">
                                            Tingkat
                                        </label>
                                        <div className="relative">
                                            <select 
                                                name="level"
                                                value={formData.level}
                                                onChange={(e) => {
                                                    handleChange(e);
                                                    // Reset kelas when level changes
                                                    setFormData(prev => ({ ...prev, kelas: '' }));
                                                }}
                                                className="w-full rounded-lg border-gray-200 border-none bg-[#f8f8fa] dark:bg-gray-800 focus:bg-white dark:focus:bg-gray-700 focus:ring-primary/20 text-text-main dark:text-white text-sm h-11 px-4 appearance-none pr-10 cursor-pointer transition-all"
                                            >
                                                <option value="">Pilih Tingkat</option>
                                                <option value="SD">SD</option>
                                                <option value="SMP">SMP</option>
                                                <option value="SMA">SMA</option>
                                            </select>
                                            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-text-secondary dark:text-gray-400">
                                                <span className="material-symbols-outlined text-[20px]">expand_more</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-span-1">
                                        <label className="block text-sm font-bold text-text-main dark:text-white mb-2">
                                            Kelas
                                        </label>
                                        <div className="relative">
                                            <select 
                                                name="kelas"
                                                value={formData.kelas}
                                                onChange={handleChange}
                                                disabled={!formData.level}
                                                className="w-full rounded-lg border-gray-200 border-none bg-[#f8f8fa] dark:bg-gray-800 focus:bg-white dark:focus:bg-gray-700 focus:ring-primary/20 text-text-main dark:text-white text-sm h-11 px-4 appearance-none pr-10 cursor-pointer transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                            >
                                                <option value="">Pilih Kelas</option>
                                                {formData.level === 'SD' && (
                                                    <>
                                                        <option value="1">Kelas 1</option>
                                                        <option value="2">Kelas 2</option>
                                                        <option value="3">Kelas 3</option>
                                                        <option value="4">Kelas 4</option>
                                                        <option value="5">Kelas 5</option>
                                                        <option value="6">Kelas 6</option>
                                                    </>
                                                )}
                                                {formData.level === 'SMP' && (
                                                    <>
                                                        <option value="7">Kelas 7</option>
                                                        <option value="8">Kelas 8</option>
                                                        <option value="9">Kelas 9</option>
                                                    </>
                                                )}
                                                {formData.level === 'SMA' && (
                                                    <>
                                                        <option value="10">Kelas 10</option>
                                                        <option value="11">Kelas 11</option>
                                                        <option value="12">Kelas 12</option>
                                                    </>
                                                )}
                                            </select>
                                            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-text-secondary dark:text-gray-400">
                                                <span className="material-symbols-outlined text-[20px]">expand_more</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-span-1">
                                        <label className="block text-sm font-bold text-text-main dark:text-white mb-2">
                                            Mata Pelajaran
                                        </label>
                                        <div className="relative">
                                            <select 
                                                name="subject"
                                                value={formData.subject}
                                                onChange={handleChange}
                                                className="w-full rounded-lg border-gray-200 border-none bg-[#f8f8fa] dark:bg-gray-800 focus:bg-white dark:focus:bg-gray-700 focus:ring-primary/20 text-text-main dark:text-white text-sm h-11 px-4 appearance-none pr-10 cursor-pointer transition-all"
                                            >
                                                <option value="">Pilih Mata Pelajaran</option>
                                                <option value="mtk">Matematika</option>
                                                <option value="fis">Fisika</option>
                                                <option value="kim">Kimia</option>
                                                <option value="bio">Biologi</option>
                                                <option value="ind">Bahasa Indonesia</option>
                                                <option value="ing">Bahasa Inggris</option>
                                                <option value="ipa">IPA</option>
                                                <option value="ips">IPS</option>
                                                <option value="pkn">PKN</option>
                                                <option value="agama">Agama</option>
                                                <option value="pjok">PJOK</option>
                                                <option value="seni">Seni Budaya</option>
                                            </select>
                                            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-text-secondary dark:text-gray-400">
                                                <span className="material-symbols-outlined text-[20px]">expand_more</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}

                    {/* Khusus Kepala Sekolah Divider */}
                    {formData.role === 'kepala_sekolah' && (
                        <>
                            <div className="relative flex items-center py-2">
                                <div className="flex-grow border-t border-dashed border-gray-300 dark:border-gray-700"></div>
                                <div className="flex-shrink-0 mx-4 flex items-center gap-1 text-xs font-bold text-orange-600 bg-orange-100 dark:bg-orange-900/20 px-3 py-1.5 rounded-full uppercase tracking-wide">
                                    <span className="material-symbols-outlined text-[14px]">supervisor_account</span>
                                    Khusus Kepala Sekolah
                                </div>
                                <div className="flex-grow border-t border-dashed border-gray-300 dark:border-gray-700"></div>
                            </div>

                            <div className="flex flex-col gap-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="col-span-1">
                                        <label className="block text-sm font-bold text-text-main dark:text-white mb-2">
                                            Tingkat Sekolah <span className="text-red-500">*</span>
                                        </label>
                                        <div className="relative">
                                            <select 
                                                name="level"
                                                value={formData.level}
                                                onChange={handleChange}
                                                className="w-full rounded-lg border-gray-200 border-none bg-[#f8f8fa] dark:bg-gray-800 focus:bg-white dark:focus:bg-gray-700 focus:ring-primary/20 text-text-main dark:text-white text-sm h-11 px-4 appearance-none pr-10 cursor-pointer transition-all"
                                            >
                                                <option value="">Pilih Tingkat</option>
                                                <option value="SD">SD</option>
                                                <option value="SMP">SMP</option>
                                            </select>
                                            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-text-secondary dark:text-gray-400">
                                                <span className="material-symbols-outlined text-[20px]">expand_more</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}

                    {/* Actions */}
                    <div className="px-6 py-4 bg-gray-50 dark:bg-[#121117] border-t border-[#e5e7eb] dark:border-gray-800 flex items-center justify-end gap-3 -mx-6 -mb-6 md:-mx-8 md:-mb-8 mt-2">
                        <button 
                            type="button"
                            onClick={() => navigate('/admin/users')}
                            className="px-5 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-text-main dark:text-white text-sm font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-red-600 dark:hover:text-red-400 hover:border-red-200 transition-all focus:ring-2 focus:ring-offset-1 focus:ring-gray-200"
                        >
                            Batal
                        </button>
                        <button 
                            type="submit"
                            disabled={isSubmitting}
                            className="px-5 py-2.5 rounded-lg bg-primary text-white text-sm font-bold hover:bg-primary-hover disabled:opacity-50 shadow-lg shadow-primary/30 transition-all flex items-center gap-2 focus:ring-2 focus:ring-offset-1 focus:ring-primary"
                        >
                            {isSubmitting ? (
                                <>
                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                    Menyimpan...
                                </>
                            ) : (
                                <>
                                    <span className="material-symbols-outlined text-[20px]">save</span>
                                    {isEditMode ? 'Simpan Perubahan' : 'Simpan User'}
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>

            {/* Success Modal with Generated Password */}
            {showSuccessModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-[#1e1e1e] rounded-2xl max-w-md w-full p-6 shadow-2xl">
                        <div className="text-center mb-6">
                            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="material-symbols-outlined text-green-600 dark:text-green-400 text-3xl">check_circle</span>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">User Berhasil Dibuat!</h3>
                            <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">Simpan password ini karena tidak akan ditampilkan lagi</p>
                        </div>
                        
                        <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 mb-6">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm text-gray-500 dark:text-gray-400">Password:</span>
                                <button
                                    onClick={() => navigator.clipboard.writeText(generatedPassword)}
                                    className="text-primary hover:text-primary/80 text-sm font-medium flex items-center gap-1"
                                >
                                    <span className="material-symbols-outlined text-[16px]">content_copy</span>
                                    Salin
                                </button>
                            </div>
                            <div className="font-mono text-2xl font-bold text-gray-900 dark:text-white text-center tracking-widest">
                                {generatedPassword}
                            </div>
                        </div>
                        
                        <button
                            onClick={handleCloseSuccessModal}
                            className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-semibold rounded-xl transition-colors"
                        >
                            Selesai
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UserForm;
