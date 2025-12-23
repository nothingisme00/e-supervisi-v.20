import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { subjectApi, levelApi } from '../lib/api';

const MasterForm = () => {
    const navigate = useNavigate();
    const { type, id } = useParams(); // type: 'subject' or 'level'
    
    const isEditMode = !!id;
    const isSubject = type === 'subject';
    const titleType = isSubject ? 'Mata Pelajaran' : 'Tingkat Kelas';

    // Form State
    const [formData, setFormData] = useState({
        name: '',
        code: '', // For subject (auto-generated)
        level: 'SD', // For subject (SD/SMP/SMA)
        order: '', // For level
        category: 'Kelas X', // For level
        status: 'Aktif'
    });

    const [isLoading, setIsLoading] = useState(false);
    const [fetchLoading, setFetchLoading] = useState(false);
    const [error, setError] = useState('');

    // Auto-generate code based on name and level
    const generateCode = (name, level) => {
        if (!name || !level) return '';
        
        // Split by spaces and take first letter of each word (uppercase)
        const words = name.trim().split(/\s+/);
        let shortCode;
        
        if (words.length >= 2) {
            // Multiple words: take first letter of each word (e.g., "Pendidikan Agama Islam" -> "PAI")
            shortCode = words.map(word => word.charAt(0).toUpperCase()).join('');
        } else {
            // Single word: take first 3 consonants, or first 3 chars if not enough
            const cleanName = name.replace(/[aeiou\s]/gi, '').toUpperCase();
            shortCode = cleanName.slice(0, 3) || name.slice(0, 3).toUpperCase();
        }
        
        return `${level}-${shortCode}`;
    };

    useEffect(() => {
        const fetchData = async () => {
            if (!isEditMode) return;
            
            setFetchLoading(true);
            try {
                if (isSubject) {
                    const response = await subjectApi.getById(id);
                    const data = response.data;
                    setFormData({
                        name: data.name,
                        code: data.code,
                        level: data.level || 'SD',
                        status: data.status === 'aktif' ? 'Aktif' : 'Inaktif',
                        order: '',
                        category: 'Kelas X'
                    });
                } else {
                    const response = await levelApi.getById(id);
                    const data = response.data;
                    setFormData({
                        name: data.name,
                        category: data.category,
                        order: data.order?.toString() || '',
                        status: data.status === 'aktif' ? 'Aktif' : 'Inaktif',
                        code: '',
                        level: 'SD'
                    });
                }
            } catch (err) {
                console.error('Error fetching data:', err);
                setError('Gagal memuat data');
            }
            setFetchLoading(false);
        };
        
        fetchData();
    }, [isEditMode, isSubject, id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => {
            const updated = { ...prev, [name]: value };
            // Auto-generate code when name or level changes for subjects
            if (isSubject && (name === 'name' || name === 'level')) {
                const newName = name === 'name' ? value : prev.name;
                const newLevel = name === 'level' ? value : prev.level;
                updated.code = generateCode(newName, newLevel);
            }
            return updated;
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        try {
            if (isSubject) {
                const payload = {
                    name: formData.name,
                    code: formData.code,
                    level: formData.level,
                    status: formData.status === 'Aktif' ? 'aktif' : 'inaktif'
                };
                
                if (isEditMode) {
                    await subjectApi.update(id, payload);
                } else {
                    await subjectApi.create(payload);
                }
            } else {
                const payload = {
                    name: formData.name,
                    category: formData.category,
                    order: parseInt(formData.order, 10) || 0,
                    status: formData.status === 'Aktif' ? 'aktif' : 'inaktif'
                };
                
                if (isEditMode) {
                    await levelApi.update(id, payload);
                } else {
                    await levelApi.create(payload);
                }
            }
            
            navigate('/admin/master');
        } catch (err) {
            console.error('Error saving:', err);
            setError(typeof err === 'string' ? err : 'Gagal menyimpan data');
        }
        setIsLoading(false);
    };

    return (
        <div className="flex-1 overflow-y-auto bg-background-light dark:bg-background-dark p-6">
            <div className="max-w-3xl mx-auto flex flex-col gap-6">
                
                {/* Header & Back */}
                <div className="flex flex-col gap-4">
                    <button 
                        onClick={() => navigate('/admin/master')}
                        className="inline-flex items-center gap-2 text-[#656487] dark:text-gray-400 hover:text-primary dark:hover:text-primary font-medium text-sm transition-colors w-fit"
                    >
                        <span className="material-symbols-outlined text-lg">arrow_back</span>
                        Kembali
                    </button>
                    <div>
                        <h1 className="text-2xl font-bold text-text-main dark:text-white">
                            {isEditMode ? 'Edit' : 'Tambah'} {titleType}
                        </h1>
                        <p className="text-text-secondary dark:text-gray-400 text-sm mt-1">
                            {isEditMode ? 'Perbarui informasi' : 'Tambahkan data baru ke'} database master.
                        </p>
                    </div>
                </div>

                {/* Form Card */}
                <div className="bg-white dark:bg-[#1e1e1e] rounded-xl border border-[#e5e7eb] dark:border-gray-800 shadow-sm p-6 lg:p-8">
                    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                        
                        {/* Level Selection for Subject */}
                        {isSubject && (
                            <div className="flex flex-col gap-1.5">
                                <label className="text-sm font-bold text-text-main dark:text-white">
                                    Tingkat <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <select
                                        name="level"
                                        value={formData.level}
                                        onChange={handleChange}
                                        className="px-4 h-11 bg-[#f8f8fa] dark:bg-gray-800 rounded-lg border-none focus:ring-2 focus:ring-primary/20 text-sm w-full appearance-none cursor-pointer text-text-main dark:text-white"
                                    >
                                        <option value="SD">SD</option>
                                        <option value="SMP">SMP</option>
                                        <option value="SMA">SMA</option>
                                    </select>
                                    <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-text-secondary dark:text-gray-400">
                                        <span className="material-symbols-outlined text-[20px]">expand_more</span>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Conditional Fields for Level (Tingkat Kelas) */}
                        {!isSubject && (
                            <div className="flex flex-col gap-1.5">
                                <label className="text-sm font-bold text-text-main dark:text-white">
                                    Kategori Tingkat
                                </label>
                                <div className="relative">
                                    <select
                                        name="category"
                                        value={formData.category}
                                        onChange={handleChange}
                                        className="px-4 h-11 bg-[#f8f8fa] dark:bg-gray-800 rounded-lg border-none focus:ring-2 focus:ring-primary/20 text-sm w-full appearance-none cursor-pointer text-text-main dark:text-white"
                                    >
                                        <option value="Kelas X">Kelas X</option>
                                        <option value="Kelas XI">Kelas XI</option>
                                        <option value="Kelas XII">Kelas XII</option>
                                    </select>
                                    <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-text-secondary dark:text-gray-400">
                                        <span className="material-symbols-outlined text-[20px]">expand_more</span>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Name Field */}
                        <div className="flex flex-col gap-1.5">
                            <label className="text-sm font-bold text-text-main dark:text-white">
                                {isSubject ? 'Nama Mata Pelajaran' : 'Nama Kelas'} <span className="text-red-500">*</span>
                            </label>
                            <input 
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder={isSubject ? 'Contoh: Matematika' : 'Contoh: MIPA 1'}
                                className="px-4 h-11 bg-[#f8f8fa] dark:bg-gray-800 rounded-lg border-none focus:ring-2 focus:ring-primary/20 text-sm w-full placeholder-gray-400 dark:placeholder-gray-500 text-text-main dark:text-white"
                                required
                            />
                        </div>

                        {/* Code (Subject) or Order (Level) */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="flex flex-col gap-1.5">
                                <label className="text-sm font-bold text-text-main dark:text-white">
                                    {isSubject ? 'Kode Mapel (Otomatis)' : 'Nomor Urut'} <span className="text-red-500">*</span>
                                </label>
                                <input 
                                    type={isSubject ? 'text' : 'number'}
                                    name={isSubject ? 'code' : 'order'}
                                    value={isSubject ? formData.code : formData.order}
                                    onChange={handleChange}
                                    placeholder={isSubject ? 'Otomatis dari nama & tingkat' : 'Contoh: 1'}
                                    className={`px-4 h-11 rounded-lg border-none focus:ring-2 focus:ring-primary/20 text-sm w-full text-text-main dark:text-white ${
                                        isSubject 
                                            ? 'bg-gray-200 dark:bg-gray-700 cursor-not-allowed font-mono' 
                                            : 'bg-[#f8f8fa] dark:bg-gray-800 placeholder-gray-400 dark:placeholder-gray-500'
                                    }`}
                                    readOnly={isSubject}
                                    required
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label className="text-sm font-bold text-text-main dark:text-white">Status</label>
                                <div className="flex gap-4 mt-2">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input 
                                            type="radio" 
                                            name="status"
                                            value="Aktif"
                                            checked={formData.status === 'Aktif'}
                                            onChange={handleChange}
                                            className="w-4 h-4 text-primary focus:ring-primary border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800"
                                        />
                                        <span className="text-sm text-text-main dark:text-white">Aktif</span>
                                    </label>
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input 
                                            type="radio" 
                                            name="status"
                                            value="Inaktif"
                                            checked={formData.status === 'Inaktif'}
                                            onChange={handleChange}
                                            className="w-4 h-4 text-primary focus:ring-primary border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800"
                                        />
                                        <span className="text-sm text-text-main dark:text-white">Inaktif</span>
                                    </label>
                                </div>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center justify-end gap-3 mt-4 pt-4 border-t border-[#f1f0f4] dark:border-gray-800">
                            <button 
                                type="button" 
                                onClick={() => navigate('/admin/master')}
                                className="px-6 h-11 rounded-lg text-sm font-bold text-text-secondary dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                            >
                                Batal
                            </button>
                            <button 
                                type="submit" 
                                disabled={isLoading}
                                className="flex items-center gap-2 px-6 h-11 rounded-lg text-sm font-bold text-white bg-primary hover:bg-primary-hover transition-colors shadow-lg shadow-primary/30 disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {isLoading ? (
                                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                                ) : (
                                    <span className="material-symbols-outlined text-[20px]">save</span>
                                )}
                                {isEditMode ? 'Simpan Perubahan' : 'Simpan Data'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default MasterForm;
