import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ConfirmationModal from '../components/ConfirmationModal';
import { userApi } from '../lib/api';

const UserManagement = () => {
    const navigate = useNavigate();
    
    const [searchTerm, setSearchTerm] = useState('');
    const [roleFilter, setRoleFilter] = useState('All');
    
    // API state
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // Modal State
    const [confirmation, setConfirmation] = useState({
        isOpen: false,
        type: 'danger',
        title: '',
        message: '',
        data: null, 
        action: null
    });
    const [isLoading, setIsLoading] = useState(false);
    const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

    const showToast = (message, type = 'success') => {
        setToast({ show: true, message, type });
        setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 2500);
    };

    // Fetch users from API
    const fetchUsers = async () => {
        setLoading(true);
        try {
            const response = await userApi.getAll();
            const items = response?.data || response || [];
            setUsers(Array.isArray(items) ? items : []);
        } catch (error) {
            console.error('Error fetching users:', error);
            showToast('Gagal memuat data pengguna', 'error');
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const getRoleLabel = (role) => {
        switch (role) {
            case 'admin': return 'Admin';
            case 'kepala_sekolah': return 'Kepala Sekolah';
            case 'guru': return 'Guru';
            default: return role;
        }
    };

    const openDeleteModal = (user) => {
        setConfirmation({
            isOpen: true,
            type: 'danger',
            title: 'Hapus Pengguna',
            message: `Apakah Anda yakin ingin menghapus pengguna "${user.name}"? Tindakan ini tidak dapat dibatalkan.`,
            data: user.id,
            action: 'delete',
            confirmText: 'Ya, Hapus'
        });
    };

    const openResetModal = (user) => {
        setConfirmation({
            isOpen: true,
            type: 'warning',
            title: 'Reset Password',
            message: `Password untuk "${user.name}" akan direset. Lanjutkan?`,
            data: user.id,
            action: 'reset',
            confirmText: 'Ya, Reset Password'
        });
    };

    const handleConfirm = async () => {
        setIsLoading(true);
        try {
            if (confirmation.action === 'delete') {
                await userApi.delete(confirmation.data);
                setUsers(users.filter(u => u.id !== confirmation.data));
                showToast('Pengguna berhasil dihapus');
            } else if (confirmation.action === 'reset') {
                const response = await userApi.resetPassword(confirmation.data);
                const newPassword = response?.data?.newPassword || response?.newPassword;
                if (newPassword) {
                    navigator.clipboard.writeText(newPassword);
                    showToast(`Password baru: ${newPassword} (sudah disalin)`);
                } else {
                    showToast('Password berhasil direset');
                }
            }
        } catch (error) {
            console.error('Error:', error);
            showToast(typeof error === 'string' ? error : 'Operasi gagal', 'error');
        }
        setIsLoading(false);
        setConfirmation({ ...confirmation, isOpen: false });
    };

    const filteredUsers = users.filter(user => {
        const matchesSearch = user.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                              user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                              user.nik?.includes(searchTerm);
        const matchesRole = roleFilter === 'All' || user.role === roleFilter;
        return matchesSearch && matchesRole;
    });

    return (
        <div className="mx-auto max-w-[1200px] flex flex-col gap-8">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="flex flex-col gap-1">
                    <h2 className="text-3xl font-bold tracking-tight text-text-main dark:text-white">User Management</h2>
                    <p className="text-text-secondary dark:text-gray-400">Kelola akses dan informasi pengguna.</p>
                </div>
                <button 
                    onClick={() => navigate('/admin/users/add')}
                    className="flex items-center justify-center gap-2 px-4 h-10 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-hover transition-colors shadow-sm shadow-primary/30"
                >
                    <span className="material-symbols-outlined text-[18px]">person_add</span>
                    Tambah User
                </button>
            </div>

            {/* Filters */}
            <div className="bg-white dark:bg-[#1e1e1e] rounded-xl border border-[#e5e7eb] dark:border-gray-800 shadow-sm p-4 flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex flex-1 w-full gap-4">
                    <div className="relative flex-1">
                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-secondary">
                            <span className="material-symbols-outlined text-[20px]">search</span>
                        </span>
                        <input
                            type="text"
                            className="block w-full pl-10 pr-3 py-2 border border-[#e5e7eb] dark:border-gray-700 rounded-lg leading-5 bg-white dark:bg-gray-800 text-text-main dark:text-white placeholder-text-secondary dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary sm:text-sm h-10 transition-all"
                            placeholder="Cari berdasarkan nama, email, atau NIK..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="relative">
                        <select 
                            className="block w-40 pl-3 pr-10 py-2 border border-[#e5e7eb] dark:border-gray-700 rounded-lg leading-5 bg-white dark:bg-gray-800 text-text-main dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary sm:text-sm h-10 transition-all cursor-pointer appearance-none"
                            value={roleFilter}
                            onChange={(e) => setRoleFilter(e.target.value)}
                        >
                            <option value="All">Semua Role</option>
                            <option value="guru">Guru</option>
                            <option value="kepala_sekolah">Kepala Sekolah</option>
                            <option value="admin">Admin</option>
                        </select>
                        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-text-secondary">
                            <span className="material-symbols-outlined text-[20px]">expand_more</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Users Table */}
            <div className="bg-white dark:bg-[#1e1e1e] rounded-xl border border-[#e5e7eb] dark:border-gray-800 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-[#f1f0f4] dark:divide-gray-800">
                        <thead className="bg-[#f8f8fa] dark:bg-gray-900">
                            <tr>
                                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider">User</th>
                                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider">NIK</th>
                                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider">Role</th>
                                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider">Tingkat</th>
                                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider">Kelas</th>
                                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider">Password</th>
                                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider">Status</th>
                                <th scope="col" className="px-6 py-4 text-center text-xs font-semibold text-text-secondary uppercase tracking-wider">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white dark:bg-[#1e1e1e] divide-y divide-[#f1f0f4] dark:divide-gray-800">
                            {filteredUsers.length === 0 ? (
                                <tr>
                                    <td colSpan="8" className="px-6 py-12 text-center text-text-secondary dark:text-gray-400">
                                        <span className="material-symbols-outlined text-4xl mb-2 block">person_off</span>
                                        Tidak ada user ditemukan
                                    </td>
                                </tr>
                            ) : (
                                filteredUsers.map((user) => (
                                    <tr key={user.id} className="hover:bg-[#f8f8fa] dark:hover:bg-gray-800/50 transition-colors group">
                                        {/* User */}
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="h-10 w-10 flex-shrink-0 rounded-full bg-primary flex items-center justify-center text-white font-semibold">
                                                    {user.name?.charAt(0) || 'U'}
                                                </div>
                                                <div className="ml-4">
                                                    <div className="text-sm font-semibold text-text-main dark:text-white">{user.name}</div>
                                                    <div className="text-sm text-text-secondary dark:text-gray-400">{user.email || '-'}</div>
                                                </div>
                                            </div>
                                        </td>
                                        {/* NIK */}
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-text-main dark:text-white font-mono">{user.nik}</div>
                                        </td>
                                        {/* Role */}
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-text-main dark:text-white font-medium">{getRoleLabel(user.role)}</div>
                                        </td>
                                        {/* Tingkat */}
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-text-main dark:text-white">
                                                {user.level || <span className="text-text-secondary dark:text-gray-500">-</span>}
                                            </div>
                                        </td>
                                        {/* Kelas */}
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-text-main dark:text-white">
                                                {user.kelas ? `Kelas ${user.kelas}` : <span className="text-text-secondary dark:text-gray-500">-</span>}
                                            </div>
                                        </td>
                                        {/* Password - Click to Copy */}
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {user.password ? (
                                                <button
                                                    onClick={() => {
                                                        navigator.clipboard.writeText(user.password);
                                                        showToast('Password berhasil disalin!');
                                                    }}
                                                    className="text-sm bg-gray-100 dark:bg-gray-800 px-3 py-1.5 rounded font-mono text-text-main dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors cursor-pointer"
                                                    title="Klik untuk menyalin password"
                                                >
                                                    ••••••••
                                                </button>
                                            ) : (
                                                <span className="text-sm text-text-secondary dark:text-gray-500">-</span>
                                            )}
                                        </td>
                                        {/* Status */}
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                                user.status === 'active' ? 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400' : 
                                                user.status === 'pending' ? 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-400' : 
                                                'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-400'
                                            }`}>
                                                {user.status === 'active' ? 'Aktif' : user.status === 'pending' ? 'Pending' : 'Nonaktif'}
                                            </span>
                                        </td>
                                        {/* Actions */}
                                        <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                                            <button 
                                                onClick={() => navigate(`/admin/users/edit/${user.id}`)}
                                                className="text-text-secondary dark:text-gray-400 hover:text-primary transition-colors p-2 rounded-lg hover:bg-primary/5"
                                                title="Edit"
                                            >
                                                <span className="material-symbols-outlined text-[20px]">edit</span>
                                            </button>
                                             <button 
                                                onClick={() => openResetModal(user)}
                                                className="text-text-secondary dark:text-gray-400 hover:text-orange-600 transition-colors p-2 rounded-lg hover:bg-orange-50 dark:hover:bg-orange-900/20 ml-1"
                                                title="Reset Password"
                                            >
                                                <span className="material-symbols-outlined text-[20px]">lock_reset</span>
                                            </button>
                                            <button 
                                                onClick={() => openDeleteModal(user)}
                                                className="text-text-secondary dark:text-gray-400 hover:text-red-600 transition-colors p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 ml-1"
                                                title="Delete"
                                            >
                                                <span className="material-symbols-outlined text-[20px]">delete</span>
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <ConfirmationModal 
                isOpen={confirmation.isOpen}
                onClose={() => setConfirmation({ ...confirmation, isOpen: false })}
                onConfirm={handleConfirm}
                title={confirmation.title}
                message={confirmation.message}
                type={confirmation.type}
                confirmText={confirmation.confirmText}
                isLoading={isLoading}
            />

            {/* Toast Notification - Centered Overlay */}
            {toast.show && (
                <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
                    <div className="bg-white dark:bg-gray-800 text-text-main dark:text-white px-6 py-4 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 flex items-center gap-3 animate-bounce-in">
                        <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                            <span className="material-symbols-outlined text-green-600 dark:text-green-400 text-[24px]">check_circle</span>
                        </div>
                        <span className="text-base font-medium">{toast.message}</span>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UserManagement;
