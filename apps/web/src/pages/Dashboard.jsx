import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ExportModal from '../components/ExportModal';
import { userApi, supervisionApi } from '../lib/api';

const Dashboard = () => {
    const navigate = useNavigate();
    const [isExportModalOpen, setIsExportModalOpen] = useState(false);
    const [toast, setToast] = useState({ show: false, message: '' });
    const [users, setUsers] = useState([]);
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalSupervisions: 0,
        pendingReviews: 0,
        completed: 0
    });
    const [weeklyData, setWeeklyData] = useState([0, 0, 0, 0]);
    const [recentActivity, setRecentActivity] = useState([]);

    // Fetch data on mount
    useEffect(() => {
        const fetchData = async () => {
            try {
                const [usersRes, statsRes] = await Promise.all([
                    userApi.getAll(),
                    supervisionApi.getStats().catch(() => null)
                ]);
                const usersData = usersRes?.data || usersRes || [];
                setUsers(Array.isArray(usersData) ? usersData : []);
                
                if (statsRes) {
                    const statData = statsRes?.data || statsRes;
                    setStats({
                        totalUsers: usersData.length,
                        totalSupervisions: statData?.total || 0,
                        pendingReviews: statData?.pending || 0,
                        completed: statData?.approved || 0
                    });
                    // Set weekly data if available
                    if (statData?.weekly) {
                        setWeeklyData(statData.weekly);
                    }
                    // Set recent activity from recent supervisions
                    if (statData?.recent) {
                        setRecentActivity(statData.recent);
                    }
                } else {
                    setStats(prev => ({ ...prev, totalUsers: usersData.length }));
                }
            } catch (error) {
                console.error('Error fetching dashboard data:', error);
            }
        };
        fetchData();
    }, []);

    const showToast = (message) => {
        setToast({ show: true, message });
        setTimeout(() => setToast({ show: false, message: '' }), 3000);
    };

    const handleExportExcel = () => {
        // Create CSV content
        const headers = ['No', 'Nama', 'NIK', 'Email', 'Role', 'Status'];
        const rows = users.map((user, index) => [
            index + 1,
            user.name || '-',
            user.nik || '-',
            user.email || '-',
            user.role === 'admin' ? 'Admin' : user.role === 'kepala_sekolah' ? 'Kepala Sekolah' : 'Guru',
            user.status === 'active' ? 'Aktif' : 'Nonaktif'
        ]);
        
        const csvContent = [
            headers.join(','),
            ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
        ].join('\n');
        
        // Create and download file
        const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `Data_User_E-Supervisi_${new Date().toLocaleDateString('id-ID').replace(/\//g, '-')}.csv`;
        link.click();
        
        setIsExportModalOpen(false);
        showToast('Data berhasil di-export ke Excel!');
    };

    const handleExportPDF = () => {
        
        // Create printable HTML content
        const htmlContent = `
            <!DOCTYPE html>
            <html>
            <head>
                <title>Data User E-Supervisi</title>
                <style>
                    body { font-family: Arial, sans-serif; padding: 20px; }
                    h1 { text-align: center; color: #333; margin-bottom: 5px; }
                    .subtitle { text-align: center; color: #666; margin-bottom: 20px; }
                    table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                    th, td { border: 1px solid #ddd; padding: 10px; text-align: left; font-size: 12px; }
                    th { background-color: #5D5FEF; color: white; }
                    tr:nth-child(even) { background-color: #f9f9f9; }
                    .status-active { color: green; font-weight: bold; }
                    .status-inactive { color: red; font-weight: bold; }
                    .footer { text-align: center; margin-top: 20px; color: #999; font-size: 11px; }
                </style>
            </head>
            <body>
                <h1>Laporan Data User</h1>
                <p class="subtitle">E-Supervisi v2.0 | Tanggal: ${new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                <table>
                    <thead>
                        <tr>
                            <th>No</th>
                            <th>Nama</th>
                            <th>NIK</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Tingkat</th>
                            <th>Kelas</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${users.map((user, index) => `
                            <tr>
                                <td>${index + 1}</td>
                                <td>${user.name || '-'}</td>
                                <td>${user.nik || '-'}</td>
                                <td>${user.email || '-'}</td>
                                <td>${user.role === 'admin' ? 'Admin' : user.role === 'kepala_sekolah' ? 'Kepala Sekolah' : 'Guru'}</td>
                                <td>${user.level || '-'}</td>
                                <td>${user.kelas ? `Kelas ${user.kelas}` : '-'}</td>
                                <td class="${user.status === 'active' ? 'status-active' : 'status-inactive'}">${user.status === 'active' ? 'Aktif' : 'Nonaktif'}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
                <p class="footer">Total: ${users.length} user | Dicetak pada: ${new Date().toLocaleString('id-ID')}</p>
            </body>
            </html>
        `;
        
        // Open print dialog
        const printWindow = window.open('', '_blank');
        printWindow.document.write(htmlContent);
        printWindow.document.close();
        printWindow.focus();
        setTimeout(() => {
            printWindow.print();
        }, 250);
        
        setIsExportModalOpen(false);
        showToast('PDF siap dicetak/di-save!');
    };

    return (
        <div className="mx-auto max-w-[1200px] flex flex-col gap-8">
            {/* Page Heading & Quick Actions */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="flex flex-col gap-1">
                    <h2 className="text-3xl font-bold tracking-tight text-text-main dark:text-white">Dashboard Overview</h2>
                    <p className="text-text-secondary dark:text-gray-400">Here is what's happening with your supervision data today.</p>
                </div>
                <div className="flex flex-wrap gap-3">
                    <button 
                        onClick={() => navigate('/admin/pending-reviews')}
                        className="flex items-center justify-center gap-2 px-4 h-10 bg-white dark:bg-[#1e1e1e] border border-[#e5e7eb] dark:border-gray-800 rounded-lg text-sm font-medium text-text-main dark:text-white hover:bg-[#f8f8fa] dark:hover:bg-gray-800 transition-colors shadow-sm"
                    >
                        <span className="material-symbols-outlined text-[18px]">pending_actions</span>
                        View Pending
                    </button>
                    <button 
                        onClick={() => setIsExportModalOpen(true)}
                        className="flex items-center justify-center gap-2 px-4 h-10 bg-white dark:bg-[#1e1e1e] border border-[#e5e7eb] dark:border-gray-800 rounded-lg text-sm font-medium text-text-main dark:text-white hover:bg-[#f8f8fa] dark:hover:bg-gray-800 transition-colors shadow-sm"
                    >
                        <span className="material-symbols-outlined text-[18px]">download</span>
                        Export Data
                    </button>
                    <button className="flex items-center justify-center gap-2 px-4 h-10 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-hover transition-colors shadow-sm shadow-primary/30">
                        <span className="material-symbols-outlined text-[18px]">add</span>
                        Add User
                    </button>
                </div>
            </div>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Stat Card 1 - Total Users */}
                <div className="bg-white dark:bg-[#1e1e1e] rounded-xl p-5 border border-[#e5e7eb] dark:border-gray-800 shadow-sm flex flex-col justify-between h-full hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                            <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 text-[24px]">group</span>
                        </div>
                    </div>
                    <div>
                        <p className="text-text-secondary dark:text-gray-400 text-sm font-medium">Total Users</p>
                        <h3 className="text-2xl font-bold text-text-main dark:text-white mt-1">{stats.totalUsers}</h3>
                    </div>
                </div>
                {/* Stat Card 2 - Total Supervisions */}
                <div className="bg-white dark:bg-[#1e1e1e] rounded-xl p-5 border border-[#e5e7eb] dark:border-gray-800 shadow-sm flex flex-col justify-between h-full hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                            <span className="material-symbols-outlined text-purple-600 dark:text-purple-400 text-[24px]">visibility</span>
                        </div>
                    </div>
                    <div>
                        <p className="text-text-secondary dark:text-gray-400 text-sm font-medium">Total Supervisions</p>
                        <h3 className="text-2xl font-bold text-text-main dark:text-white mt-1">{stats.totalSupervisions}</h3>
                    </div>
                </div>
                {/* Stat Card 3 - Pending Review */}
                <div className="bg-white dark:bg-[#1e1e1e] rounded-xl p-5 border border-[#e5e7eb] dark:border-gray-800 shadow-sm flex flex-col justify-between h-full hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-2 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                            <span className="material-symbols-outlined text-orange-600 dark:text-orange-400 text-[24px]">pending</span>
                        </div>
                        {stats.pendingReviews > 0 && (
                            <span className="flex items-center gap-1 text-xs font-medium text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/20 px-2 py-1 rounded-full">
                                Attention
                            </span>
                        )}
                    </div>
                    <div>
                        <p className="text-text-secondary dark:text-gray-400 text-sm font-medium">Pending Review</p>
                        <h3 className="text-2xl font-bold text-text-main dark:text-white mt-1">{stats.pendingReviews}</h3>
                    </div>
                </div>
                {/* Stat Card 4 - Completed */}
                <div className="bg-white dark:bg-[#1e1e1e] rounded-xl p-5 border border-[#e5e7eb] dark:border-gray-800 shadow-sm flex flex-col justify-between h-full hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
                            <span className="material-symbols-outlined text-green-600 dark:text-green-400 text-[24px]">check_circle</span>
                        </div>
                    </div>
                    <div>
                        <p className="text-text-secondary dark:text-gray-400 text-sm font-medium">Completed</p>
                        <h3 className="text-2xl font-bold text-text-main dark:text-white mt-1">{stats.completed}</h3>
                    </div>
                </div>
            </div>
            {/* Main Content Split */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                {/* Chart Section (2/3 width) */}
                <div className="lg:col-span-2 bg-white dark:bg-[#1e1e1e] rounded-xl border border-[#e5e7eb] dark:border-gray-800 shadow-sm p-6">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h3 className="text-base font-semibold text-text-main dark:text-white">Monthly Supervision Trends</h3>
                            <p className="text-sm text-text-secondary dark:text-gray-400">Overview of supervision activities over the last 4 weeks</p>
                        </div>
                        <button className="p-1.5 rounded-lg text-text-secondary dark:text-gray-400 hover:bg-[#f1f0f4] dark:hover:bg-gray-800 transition-colors">
                            <span className="material-symbols-outlined text-[20px]">more_horiz</span>
                        </button>
                    </div>
                    {/* Custom CSS Chart Visualization */}
                    <div className="h-64 w-full flex items-end justify-between gap-2 sm:gap-4 px-2">
                        {weeklyData.map((count, index) => {
                            const maxCount = Math.max(...weeklyData, 1);
                            const heightPercent = maxCount > 0 ? (count / maxCount) * 85 : 5;
                            const isHighest = count === Math.max(...weeklyData) && count > 0;
                            return (
                                <div key={index} className="group flex flex-col items-center flex-1 gap-2 h-full justify-end">
                                    <div 
                                        className={`w-full max-w-[40px] rounded-t-sm relative transition-all duration-300 ${
                                            isHighest 
                                                ? 'bg-primary hover:bg-primary-hover shadow-lg shadow-primary/20'
                                                : 'bg-primary/20 hover:bg-primary/30 group-hover:bg-primary/40'
                                        }`} 
                                        style={{ height: `${Math.max(heightPercent, 5)}%` }}
                                    >
                                        <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 dark:bg-gray-700 text-white text-xs px-2 py-1 rounded transition-opacity whitespace-nowrap">
                                            {count} Reports
                                        </div>
                                    </div>
                                    <span className="text-xs text-text-secondary dark:text-gray-400 font-medium">Week {index + 1}</span>
                                </div>
                            );
                        })}
                    </div>
                    <div className="mt-4 pt-4 border-t border-[#f1f0f4] dark:border-gray-800 flex justify-between items-center text-sm">
                        <span className="text-text-secondary dark:text-gray-400">Total: <span className="font-bold text-text-main dark:text-white">{weeklyData.reduce((a, b) => a + b, 0)} Supervisions</span></span>
                        <a className="text-primary font-medium hover:text-primary-hover flex items-center gap-1" href="#">
                            View full report <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                        </a>
                    </div>
                </div>
                {/* Activity Feed (1/3 width) */}
                <div className="lg:col-span-1 bg-white dark:bg-[#1e1e1e] rounded-xl border border-[#e5e7eb] dark:border-gray-800 shadow-sm p-6 flex flex-col">
                    <h3 className="text-base font-semibold text-text-main dark:text-white mb-6">Recent Activity</h3>
                    <div className="flex-1 flex flex-col gap-6 relative">
                        {/* Timeline Line */}
                        {recentActivity.length > 0 && (
                            <div className="absolute left-[19px] top-2 bottom-2 w-px bg-[#f1f0f4] dark:bg-gray-800"></div>
                        )}
                        
                        {recentActivity.length === 0 ? (
                            <div className="flex flex-col items-center justify-center py-8 text-center">
                                <span className="material-symbols-outlined text-4xl text-gray-300 dark:text-gray-600 mb-2">history</span>
                                <p className="text-sm text-text-secondary dark:text-gray-400">Belum ada aktivitas terbaru</p>
                            </div>
                        ) : (
                            recentActivity.map((activity, index) => (
                                <div key={index} className="flex gap-4 relative">
                                    <div className={`relative z-10 flex-shrink-0 h-10 w-10 rounded-full border-2 border-white dark:border-card-dark flex items-center justify-center shadow-sm ${
                                        activity.type === 'submitted' ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' :
                                        activity.type === 'approved' ? 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400' :
                                        activity.type === 'revision' ? 'bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400' :
                                        'bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400'
                                    }`}>
                                        <span className="material-symbols-outlined text-[20px]">
                                            {activity.type === 'submitted' ? 'description' :
                                             activity.type === 'approved' ? 'check_circle' :
                                             activity.type === 'revision' ? 'edit_note' : 'info'}
                                        </span>
                                    </div>
                                    <div className="pt-1">
                                        <p className="text-sm font-medium text-text-main dark:text-white">{activity.title || 'Supervision Update'}</p>
                                        <p className="text-xs text-text-secondary dark:text-gray-400 mt-0.5">
                                            <span className="font-medium text-text-main dark:text-white">{activity.userName}</span> {activity.description}
                                        </p>
                                        <span className="text-[11px] text-text-secondary dark:text-gray-400 mt-1 block">{activity.timeAgo}</span>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                    <button className="w-full mt-4 py-2 text-sm text-center text-primary font-medium hover:bg-primary/5 rounded-lg transition-colors">
                        View all activity
                    </button>
                </div>
            </div>
            {/* Footer (Simple) */}
            <div className="text-center text-xs text-text-secondary dark:text-gray-400 pb-4">
                © 2023 E-Supervisi v2.0. All rights reserved.
            </div>

            <ExportModal 
                isOpen={isExportModalOpen}
                onClose={() => setIsExportModalOpen(false)}
                onExportExcel={handleExportExcel}
                onExportPDF={handleExportPDF}
            />

            {/* Toast Notification */}
            {toast.show && (
                <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
                    <div className="bg-white dark:bg-gray-800 text-text-main dark:text-white px-6 py-4 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 flex items-center gap-3">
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

export default Dashboard;
