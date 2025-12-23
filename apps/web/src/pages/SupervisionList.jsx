import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SupervisionList = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');

    // Mock Data
    const supervisions = [
        { id: '1', guru: 'Budi Santoso', mapel: 'Matematika', tingkat: 'X MIPA 2', reviewer: 'Siti Aminah', status: 'Selesai', score: 88.5, date: '15 Jan 2025' },
        { id: '2', guru: 'Rina Wati', mapel: 'Biologi', tingkat: 'XI IPA 1', reviewer: '-', status: 'Menunggu', score: '-', date: '16 Jan 2025' },
        { id: '3', guru: 'Dewi Lestari', mapel: 'Bahasa Indonesia', tingkat: 'XII BAHASA', reviewer: 'Ahmad Sari', status: 'Revisi', score: '-', date: '14 Jan 2025' },
        { id: '4', guru: 'Eko Prasetyo', mapel: 'Fisika', tingkat: 'X MIPA 1', reviewer: 'Siti Aminah', status: 'Draft', score: '-', date: '16 Jan 2025' },
    ];

    const getStatusColor = (status) => {
        switch (status) {
            case 'Selesai': return 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400 border-green-200 dark:border-green-800';
            case 'Menunggu': return 'bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800';
            case 'Revisi': return 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800';
            default: return 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-400 border-gray-200 dark:border-gray-700';
        }
    };

    const filteredSupervisions = supervisions.filter(item => {
        const matchesSearch = item.guru.toLowerCase().includes(searchTerm.toLowerCase()) || 
                              item.mapel.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'All' || item.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    return (
        <div className="flex-1 overflow-y-auto bg-background-light dark:bg-background-dark p-6">
            <div className="max-w-7xl mx-auto flex flex-col gap-6">
                
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-text-main dark:text-white">Monitoring Supervisi</h1>
                        <p className="text-text-secondary dark:text-gray-400 text-sm mt-1">Pantau progres dan hasil supervisi guru secara real-time.</p>
                    </div>
                    <div className="flex gap-3">
                         <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-[#1e1e1e] border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-medium text-text-main dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors shadow-sm">
                            <span className="material-symbols-outlined text-[20px]">file_download</span>
                            Export Data
                        </button>
                    </div>
                </div>

                {/* Filters & Actions */}
                <div className="bg-white dark:bg-[#1e1e1e] rounded-xl border border-[#e5e7eb] dark:border-gray-800 p-4 flex flex-col md:flex-row gap-4 items-center justify-between shadow-sm">
                    <div className="flex-1 w-full md:w-auto relative">
                        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary dark:text-text-secondary-dark text-[20px]">search</span>
                        <input 
                            type="text" 
                            placeholder="Cari guru atau mata pelajaran..." 
                            className="w-full pl-10 pr-4 h-10 rounded-lg border border-gray-200 dark:border-gray-700 text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all placeholder-text-secondary dark:placeholder-gray-500 bg-white dark:bg-gray-800 text-text-main dark:text-white"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex items-center gap-3 w-full md:w-auto">
                        <div className="relative">
                            <div className="relative">
                            <select 
                                className="h-10 px-4 rounded-lg border border-gray-200 dark:border-gray-700 text-sm text-text-main dark:text-white focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none bg-white dark:bg-gray-800 cursor-pointer appearance-none pr-10"
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                            >
                                <option value="All">Semua Status</option>
                                <option value="Selesai">Selesai</option>
                                <option value="Menunggu">Menunggu Review</option>
                                <option value="Revisi">Butuh Revisi</option>
                                <option value="Draft">Draft</option>
                            </select>
                            <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-text-secondary dark:text-text-secondary-dark">
                                <span className="material-symbols-outlined text-[20px]">expand_more</span>
                            </div>
                        </div>
                        </div>
                    </div>
                </div>

                {/* Table Section */}
                <div className="bg-white dark:bg-[#1e1e1e] rounded-xl border border-[#e5e7eb] dark:border-gray-800 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-[#f8f8fa] dark:bg-gray-900 border-b border-[#e5e7eb] dark:border-gray-800">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider">Guru</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider">Mata Pelajaran</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider">Reviewer</th>
                                    <th className="px-6 py-4 text-center text-xs font-semibold text-text-secondary uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-4 text-center text-xs font-semibold text-text-secondary uppercase tracking-wider">Nilai</th>
                                    <th className="px-6 py-4 text-right text-xs font-semibold text-text-secondary dark:text-text-secondary-dark uppercase tracking-wider">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#e5e7eb] dark:divide-gray-800 bg-white dark:bg-[#1e1e1e]">
                                {filteredSupervisions.map((item) => (
                                    <tr key={item.id} className="hover:bg-[#f8f8fa] dark:hover:bg-gray-800/50 transition-colors group">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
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
                                            {item.reviewer !== '-' ? item.reviewer : <span className="italic text-gray-400">Belum ditentukan</span>}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-center">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(item.status)}`}>
                                                {item.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-center">
                                            {item.score !== '-' ? (
                                                <span className="text-sm font-bold text-text-main dark:text-white">{item.score}</span>
                                            ) : (
                                                <span className="text-gray-300 dark:text-gray-600 text-lg">&bull;</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <button 
                                                onClick={() => navigate(`/admin/supervisions/${item.id}`)}
                                                className="text-primary hover:text-primary-hover font-semibold hover:bg-primary/5 px-3 py-1.5 rounded-lg transition-colors inline-flex items-center gap-1"
                                            >
                                                Detail
                                                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                            <tfoot className="hidden">
                                <tr>
                                    <td></td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                    
                    {/* Pagination (Mock) */}
                    <div className="px-6 py-4 border-t border-[#e5e7eb] dark:border-gray-800 flex items-center justify-between text-sm text-text-secondary dark:text-gray-400 bg-white dark:bg-[#1e1e1e]">
                        <p>Showing <span className="font-medium text-text-main dark:text-white">1</span> to <span className="font-medium text-text-main dark:text-white">{filteredSupervisions.length}</span> of <span className="font-medium text-text-main dark:text-white">{filteredSupervisions.length}</span> results</p>
                        <div className="flex gap-2">
                             <button className="px-3 py-1 rounded border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 text-text-main dark:text-white disabled:opacity-50" disabled>Previous</button>
                             <button className="px-3 py-1 rounded border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 text-text-main dark:text-white disabled:opacity-50" disabled>Next</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SupervisionList;
