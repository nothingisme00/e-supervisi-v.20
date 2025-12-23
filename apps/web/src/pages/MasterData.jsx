import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ConfirmationModal from '../components/ConfirmationModal';
import { subjectApi, levelApi } from '../lib/api';

const MasterData = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('subjects');
    const [levelFilter, setLevelFilter] = useState('All');
    const [subjectLevelFilter, setSubjectLevelFilter] = useState('All');
    
    // Modal State
    const [confirmation, setConfirmation] = useState({
        isOpen: false,
        type: 'danger',
        title: '',
        message: '',
        data: null, 
    });
    const [isLoading, setIsLoading] = useState(false);
    const [dataLoading, setDataLoading] = useState(true);
    const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

    // Data from API
    const [subjects, setSubjects] = useState([]);
    const [levels, setLevels] = useState([]);

    // Show toast
    const showToast = (message, type = 'success') => {
        setToast({ show: true, message, type });
        setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 2500);
    };

    // Fetch subjects from API
    const fetchSubjects = async () => {
        try {
            const params = {};
            if (subjectLevelFilter !== 'All') {
                params.level = subjectLevelFilter;
            }
            const response = await subjectApi.getAll(params);
            // response is already unwrapped by axios interceptor (response.data from API)
            // API returns { success, data: [...], ... }
            const items = response?.data || response || [];
            const mappedSubjects = (Array.isArray(items) ? items : []).map(s => ({
                id: s.id,
                name: s.name,
                code: s.code,
                level: s.level || 'SD',
                status: s.status === 'aktif' ? 'Aktif' : 'Inaktif'
            }));
            setSubjects(mappedSubjects);
        } catch (error) {
            console.error('Error fetching subjects:', error);
            // Don't show error toast if it's a login redirect
            if (error !== 'Unauthorized') {
                showToast('Gagal memuat data mata pelajaran', 'error');
            }
        }
    };

    // Fetch levels from API
    const fetchLevels = async () => {
        try {
            const params = {};
            if (levelFilter !== 'All') {
                params.category = levelFilter;
            }
            const response = await levelApi.getAll(params);
            // response is already unwrapped by axios interceptor
            const items = response?.data || response || [];
            const mappedLevels = (Array.isArray(items) ? items : []).map(l => ({
                id: l.id,
                category: l.category,
                name: l.name,
                order: l.order,
                status: l.status === 'aktif' ? 'Aktif' : 'Inaktif'
            }));
            setLevels(mappedLevels);
        } catch (error) {
            console.error('Error fetching levels:', error);
            if (error !== 'Unauthorized') {
                showToast('Gagal memuat data tingkat', 'error');
            }
        }
    };

    // Initial data fetch
    useEffect(() => {
        const loadData = async () => {
            setDataLoading(true);
            await Promise.all([fetchSubjects(), fetchLevels()]);
            setDataLoading(false);
        };
        loadData();
    }, []);

    // Refetch when filter changes
    useEffect(() => {
        if (activeTab === 'subjects') {
            fetchSubjects();
        }
    }, [subjectLevelFilter]);

    useEffect(() => {
        if (activeTab === 'levels') {
            fetchLevels();
        }
    }, [levelFilter]);

    const handleAdd = () => {
        const type = activeTab === 'subjects' ? 'subject' : 'level';
        navigate(`/admin/master/${type}/add`);
    };

    const handleEdit = (id) => {
        const type = activeTab === 'subjects' ? 'subject' : 'level';
        navigate(`/admin/master/${type}/edit/${id}`);
    };

    const handleDelete = (item) => {
        setConfirmation({
            isOpen: true,
            type: 'danger',
            title: `Hapus ${activeTab === 'subjects' ? 'Mata Pelajaran' : 'Tingkat'}?`,
            message: `Apakah Anda yakin ingin menghapus "${item.name}"? Data yang dihapus tidak dapat dikembalikan.`,
            data: item.id
        });
    };

    const handleConfirmDelete = async () => {
        setIsLoading(true);
        try {
            if (activeTab === 'subjects') {
                await subjectApi.delete(confirmation.data);
                setSubjects(subjects.filter(s => s.id !== confirmation.data));
                showToast('Mata pelajaran berhasil dihapus');
            } else {
                await levelApi.delete(confirmation.data);
                setLevels(levels.filter(l => l.id !== confirmation.data));
                showToast('Tingkat berhasil dihapus');
            }
        } catch (error) {
            console.error('Error deleting:', error);
            showToast('Gagal menghapus data', 'error');
        }
        setIsLoading(false);
        setConfirmation({ ...confirmation, isOpen: false });
    };

    const filteredSubjects = subjects;
    const filteredLevels = levels;

    return (
        <div className="flex-1 overflow-y-auto bg-background-light dark:bg-background-dark p-6">
            <div className="max-w-6xl mx-auto flex flex-col gap-6">
                
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-text-main dark:text-white">MasterData</h1>
                        <p className="text-text-secondary dark:text-gray-400 text-sm mt-1">Kelola data referensi Mata Pelajaran dan Tingkat Kelas.</p>
                    </div>
                </div>

                {/* Tabs */}
                <div className="border-b border-gray-200 dark:border-gray-800">
                    <nav className="-mb-px flex space-x-8">
                        <button
                            onClick={() => setActiveTab('subjects')}
                            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                                activeTab === 'subjects'
                                    ? 'border-primary text-primary'
                                    : 'border-transparent text-text-secondary dark:text-gray-400 hover:text-text-main dark:hover:text-white hover:border-gray-300 dark:hover:border-gray-700'
                            }`}
                        >
                            Daftar Mata Pelajaran
                        </button>
                        <button
                            onClick={() => setActiveTab('levels')}
                            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                                activeTab === 'levels'
                                    ? 'border-primary text-primary'
                                    : 'border-transparent text-text-secondary dark:text-gray-400 hover:text-text-main dark:hover:text-white hover:border-gray-300 dark:hover:border-gray-700'
                            }`}
                        >
                            Daftar Tingkat / Kelas
                        </button>
                    </nav>
                </div>

                {/* Content */}
                <div className="bg-white dark:bg-[#1e1e1e] rounded-xl border border-[#e5e7eb] dark:border-gray-800 shadow-sm flex flex-col">
                    {/* Toolbar */}
                    <div className="px-6 py-4 border-b border-[#f1f0f4] dark:border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="flex items-center gap-4">
                            <h3 className="font-bold text-text-main dark:text-white">
                                {activeTab === 'subjects' ? 'Semua Mata Pelajaran' : 'Semua Tingkat Kelas'}
                            </h3>
                            {activeTab === 'subjects' && (
                                <div className="relative">
                                    <select 
                                        className="h-9 px-3 rounded-lg border border-gray-200 dark:border-gray-700 text-xs text-text-main dark:text-white focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none bg-white dark:bg-gray-800 cursor-pointer appearance-none pr-8"
                                        value={subjectLevelFilter}
                                        onChange={(e) => setSubjectLevelFilter(e.target.value)}
                                    >
                                        <option value="All">Semua Tingkat</option>
                                        <option value="SD">SD</option>
                                        <option value="SMP">SMP</option>
                                        <option value="SMA">SMA</option>
                                    </select>
                                    <div className="absolute inset-y-0 right-2 flex items-center pointer-events-none text-text-secondary dark:text-text-secondary-dark">
                                        <span className="material-symbols-outlined text-[18px]">expand_more</span>
                                    </div>
                                </div>
                            )}
                            {activeTab === 'levels' && (
                                <div className="relative">
                                    <select 
                                        className="h-9 px-3 rounded-lg border border-gray-200 dark:border-gray-700 text-xs text-text-main dark:text-white focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none bg-white dark:bg-gray-800 cursor-pointer appearance-none pr-8"
                                        value={levelFilter}
                                        onChange={(e) => setLevelFilter(e.target.value)}
                                    >
                                        <option value="All">Semua Kategori</option>
                                        <option value="Kelas X">Kelas X</option>
                                        <option value="Kelas XI">Kelas XI</option>
                                        <option value="Kelas XII">Kelas XII</option>
                                    </select>
                                    <div className="absolute inset-y-0 right-2 flex items-center pointer-events-none text-text-secondary dark:text-text-secondary-dark">
                                        <span className="material-symbols-outlined text-[18px]">expand_more</span>
                                    </div>
                                </div>
                            )}
                        </div>
                        <button 
                            onClick={handleAdd}
                            className="flex items-center gap-2 px-4 py-2 bg-primary text-white hover:bg-primary-hover rounded-lg text-sm font-semibold transition-all shadow-sm"
                        >
                            <span className="material-symbols-outlined text-[20px]">add</span>
                             {activeTab === 'subjects' ? 'Tambah Mapel' : 'Tambah Tingkat'}
                        </button>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-[#f8f8fa] dark:bg-gray-900 border-b border-[#e5e7eb] dark:border-gray-800">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-text-secondary dark:text-gray-400 uppercase w-16">No</th>
                                    {activeTab === 'subjects' && <th className="px-6 py-3 text-left text-xs font-semibold text-text-secondary dark:text-gray-400 uppercase">Tingkat</th>}
                                    {activeTab === 'levels' && <th className="px-6 py-3 text-left text-xs font-semibold text-text-secondary dark:text-gray-400 uppercase">Kategori</th>}
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-text-secondary dark:text-gray-400 uppercase">
                                        {activeTab === 'subjects' ? 'Nama Mata Pelajaran' : 'Nama Kelas'}
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-text-secondary dark:text-gray-400 uppercase">
                                        {activeTab === 'subjects' ? 'Kode Mapel' : 'Urutan'}
                                    </th>
                                    <th className="px-6 py-3 text-center text-xs font-semibold text-text-secondary dark:text-gray-400 uppercase">Status</th>
                                    <th className="px-6 py-3 text-right text-xs font-semibold text-text-secondary dark:text-gray-400 uppercase">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#f1f0f4] dark:divide-gray-800 bg-white dark:bg-[#1e1e1e]">
                                {(activeTab === 'subjects' ? filteredSubjects : filteredLevels).map((item, index) => (
                                    <tr key={item.id} className="hover:bg-[#fcfcfd] dark:hover:bg-gray-800/50 transition-colors">
                                        <td className="px-6 py-3 text-sm text-text-secondary dark:text-gray-400">{index + 1}</td>
                                        {activeTab === 'subjects' && (
                                            <td className="px-6 py-3">
                                                <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold ${
                                                    item.level === 'SD' ? 'bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400' :
                                                    item.level === 'SMP' ? 'bg-purple-100 dark:bg-purple-900/20 text-purple-700 dark:text-purple-400' :
                                                    'bg-orange-100 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400'
                                                }`}>
                                                    {item.level}
                                                </span>
                                            </td>
                                        )}
                                        {activeTab === 'levels' && (
                                            <td className="px-6 py-3 text-sm font-medium text-text-main dark:text-white">{item.category}</td>
                                        )}
                                        <td className="px-6 py-3 text-sm font-medium text-text-main dark:text-white">{item.name}</td>
                                        <td className="px-6 py-3 text-sm text-text-secondary dark:text-gray-400">
                                            {activeTab === 'subjects' ? (
                                                <span className="font-mono bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded text-xs">{item.code}</span>
                                            ) : (
                                                item.order
                                            )}
                                        </td>
                                        <td className="px-6 py-3 text-center">
                                            <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                                                item.status === 'Aktif' 
                                                    ? 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400' 
                                                    : 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400'
                                            }`}>
                                                {item.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-3 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button 
                                                    onClick={() => handleEdit(item.id)}
                                                    className="p-1 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded transition-colors"
                                                >
                                                    <span className="material-symbols-outlined text-[18px]">edit</span>
                                                </button>
                                                <button 
                                                    onClick={() => handleDelete(item)}
                                                    className="p-1 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors"
                                                >
                                                    <span className="material-symbols-outlined text-[18px]">delete</span>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <ConfirmationModal 
                isOpen={confirmation.isOpen}
                onClose={() => setConfirmation({ ...confirmation, isOpen: false })}
                onConfirm={handleConfirmDelete}
                title={confirmation.title}
                message={confirmation.message}
                type={confirmation.type}
                isLoading={isLoading}
            />

            {/* Toast Notification */}
            {toast.show && (
                <div className="fixed bottom-8 right-8 z-50">
                    <div className={`px-6 py-4 rounded-xl shadow-2xl border flex items-center gap-3 ${
                        toast.type === 'error' 
                            ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800' 
                            : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700'
                    }`}>
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            toast.type === 'error' 
                                ? 'bg-red-100 dark:bg-red-900/30' 
                                : 'bg-green-100 dark:bg-green-900/30'
                        }`}>
                            <span className={`material-symbols-outlined text-[24px] ${
                                toast.type === 'error' 
                                    ? 'text-red-600 dark:text-red-400' 
                                    : 'text-green-600 dark:text-green-400'
                            }`}>
                                {toast.type === 'error' ? 'error' : 'check_circle'}
                            </span>
                        </div>
                        <span className={`text-base font-medium ${
                            toast.type === 'error' 
                                ? 'text-red-700 dark:text-red-300' 
                                : 'text-text-main dark:text-white'
                        }`}>{toast.message}</span>
                    </div>
                </div>
            )}

            {/* Loading Overlay */}
            {dataLoading && (
                <div className="fixed inset-0 bg-black/20 z-40 flex items-center justify-center">
                    <div className="bg-white dark:bg-gray-800 rounded-xl px-6 py-4 flex items-center gap-3 shadow-xl">
                        <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                        <span className="text-text-main dark:text-white">Memuat data...</span>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MasterData;
