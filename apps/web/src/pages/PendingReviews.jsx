import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const PendingReviews = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');

    // Mock Data for Pending Reviews
    const pendingSupervisions = [
        { id: '2', guru: 'Rina Wati', mapel: 'Biologi', tingkat: 'XI IPA 1', reviewer: '-', status: 'Menunggu', date: '16 Jan 2025' },
        { id: '4', guru: 'Eko Prasetyo', mapel: 'Fisika', tingkat: 'X MIPA 1', reviewer: 'Siti Aminah', status: 'Draft', date: '16 Jan 2025' },
        { id: '5', guru: 'Joko Susilo', mapel: 'Sejarah', tingkat: 'XI IPS 2', reviewer: '-', status: 'Menunggu', date: '17 Jan 2025' },
    ];

    const getStatusColor = (status) => {
        switch (status) {
            case 'Menunggu': return 'bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800';
            case 'Draft': return 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-400 border-gray-200 dark:border-gray-700';
            default: return 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-400 border-gray-200 dark:border-gray-700';
        }
    };

    const filteredReviews = pendingSupervisions.filter(item => {
        return item.guru.toLowerCase().includes(searchTerm.toLowerCase()) || 
               item.mapel.toLowerCase().includes(searchTerm.toLowerCase());
    });

    return (
        <div className="flex-1 overflow-y-auto bg-background-light dark:bg-background-dark p-6">
            <div className="max-w-7xl mx-auto flex flex-col gap-6">
                
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-2">
                             <button onClick={() => navigate(-1)} className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                                <span className="material-symbols-outlined text-text-secondary dark:text-gray-400">arrow_back</span>
                            </button>
                            <h1 className="text-2xl font-bold text-text-main dark:text-white">Pending Reviews</h1>
                        </div>
                        <p className="text-text-secondary dark:text-gray-400 text-sm mt-1 ml-9">Supervisi yang perlu ditinjau atau sedang dalam proses.</p>
                    </div>
                </div>

                {/* Filters */}
                <div className="bg-white dark:bg-[#1e1e1e] rounded-xl border border-[#e5e7eb] dark:border-gray-800 p-4 shadow-sm">
                    <div className="relative">
                        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary dark:text-text-secondary-dark text-[20px]">search</span>
                        <input 
                            type="text" 
                            placeholder="Cari guru atau mata pelajaran..." 
                            className="w-full pl-10 pr-4 h-10 rounded-lg border border-gray-200 dark:border-gray-700 text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all placeholder-text-secondary dark:placeholder-gray-500 bg-white dark:bg-gray-800 text-text-main dark:text-white"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {/* Table Section */}
                <div className="bg-white dark:bg-[#1e1e1e] rounded-xl border border-[#e5e7eb] dark:border-gray-800 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-[#f8f8fa] dark:bg-gray-900 border-b border-[#e5e7eb] dark:border-gray-800">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-text-secondary dark:text-gray-400 uppercase tracking-wider">Guru</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-text-secondary dark:text-gray-400 uppercase tracking-wider">Mata Pelajaran</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-text-secondary dark:text-gray-400 uppercase tracking-wider">Reviewer</th>
                                    <th className="px-6 py-4 text-center text-xs font-semibold text-text-secondary dark:text-gray-400 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-4 text-right text-xs font-semibold text-text-secondary dark:text-gray-400 uppercase tracking-wider">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#e5e7eb] dark:divide-gray-800 bg-white dark:bg-[#1e1e1e]">
                                {filteredReviews.length > 0 ? (
                                    filteredReviews.map((item) => (
                                        <tr key={item.id} className="hover:bg-[#f8f8fa] dark:hover:bg-gray-800/50 transition-colors group">
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-orange-100 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 flex items-center justify-center font-bold text-xs">
                                                        {item.guru.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-semibold text-text-main dark:text-white">{item.guru}</p>
                                                        <p className="text-xs text-text-secondary dark:text-gray-400">{item.date}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex flex-col">
                                                    <span className="text-sm font-medium text-text-main dark:text-white">{item.mapel}</span>
                                                    <span className="text-xs text-text-secondary dark:text-gray-400">{item.tingkat}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary dark:text-gray-400">
                                                {item.reviewer !== '-' ? item.reviewer : <span className="italic opacity-70">Belum ditentukan</span>}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-center">
                                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(item.status)}`}>
                                                    {item.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                <button 
                                                    onClick={() => navigate(`/admin/supervisions/${item.id}`)}
                                                    className="text-primary hover:text-primary-hover font-semibold hover:bg-primary/5 px-3 py-1.5 rounded-lg transition-colors inline-flex items-center gap-1"
                                                >
                                                    Review
                                                    <span className="material-symbols-outlined text-[16px]">draw</span>
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5" className="px-6 py-12 text-center text-text-secondary dark:text-gray-400">
                                            <div className="flex flex-col items-center justify-center gap-2">
                                                <span className="material-symbols-outlined text-[48px] opacity-20">inventory_2</span>
                                                <p>Tidak ada supervisi yang pending saat ini.</p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PendingReviews;
