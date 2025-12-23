import React, { useState } from 'react';

const Reports = () => {
    // State for filters
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [teacherFilter, setTeacherFilter] = useState('All');

    // Mock Data for Preview
    const reportData = [
        { id: 1, guru: 'Ahmad Fauzi', date: '20 Des 2025', status: 'Selesai', score: 85, files: 7 },
        { id: 2, guru: 'Budi Santoso', date: '19 Des 2025', status: 'Menunggu', score: '-', files: 4 },
        { id: 3, guru: 'Siti Rahma', date: '18 Des 2025', status: 'Revisi', score: '-', files: 3 },
        { id: 4, guru: 'Dewi Lestari', date: '15 Des 2025', status: 'Selesai', score: 92, files: 8 },
        { id: 5, guru: 'Eko Prasetyo', date: '12 Des 2025', status: 'Draft', score: '-', files: 1 },
    ];

    const getStatusColor = (status) => {
        switch (status) {
            case 'Selesai': return 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400 border-green-200 dark:border-green-800';
            case 'Menunggu': return 'bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800';
            case 'Revisi': return 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800';
            default: return 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-400 border-gray-200 dark:border-gray-700';
        }
    };

    return (
        <div className="flex-1 overflow-y-auto bg-background-light dark:bg-background-dark p-6">
            <div className="max-w-6xl mx-auto flex flex-col gap-6">
                
                {/* Header Section */}
                <div>
                    <h1 className="text-2xl font-bold text-text-main dark:text-white">Laporan Supervisi</h1>
                    <p className="text-text-secondary dark:text-gray-400 text-sm mt-1">Export data supervisi ke Excel atau PDF berdasarkan periode tertentu.</p>
                </div>

                {/* Filter Card */}
                <div className="bg-white dark:bg-[#1e1e1e] rounded-xl border border-[#e5e7eb] dark:border-gray-800 shadow-sm p-6 flex flex-col gap-6">
                    {/* Period Section */}
                    <div className="flex flex-col gap-3">
                        <h3 className="text-sm font-bold text-text-secondary dark:text-gray-400 uppercase tracking-wider flex items-center gap-2">
                            <span className="material-symbols-outlined text-[18px]">calendar_month</span>
                            Periode Laporan
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="flex flex-col gap-1.5">
                                <label className="text-sm font-medium text-text-main dark:text-white">Dari Tanggal</label>
                                <input 
                                    type="date" 
                                    value={startDate}
                                    onChange={(e) => setStartDate(e.target.value)}
                                    className="px-4 h-10 rounded-lg border border-gray-200 dark:border-gray-700 text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all placeholder-text-secondary dark:placeholder-gray-500 bg-white dark:bg-gray-800 text-text-main dark:text-white"
                                />
                            </div>
                            <div className="flex flex-col gap-1.5">
                                <label className="text-sm font-medium text-text-main dark:text-white">Sampai Tanggal</label>
                                <input 
                                    type="date" 
                                    value={endDate}
                                    onChange={(e) => setEndDate(e.target.value)}
                                    className="px-4 h-10 rounded-lg border border-gray-200 dark:border-gray-700 text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all placeholder-text-secondary dark:placeholder-gray-500 bg-white dark:bg-gray-800 text-text-main dark:text-white"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-[#f1f0f4]"></div>

                    {/* Filters Section */}
                    <div className="flex flex-col gap-3">
                        <h3 className="text-sm font-bold text-text-secondary dark:text-gray-400 uppercase tracking-wider flex items-center gap-2">
                            <span className="material-symbols-outlined text-[18px]">filter_alt</span>
                            Filter Data
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="col-span-1 md:col-span-2">
                                <label className="block text-sm font-medium text-text-main dark:text-white mb-1.5">Guru</label>
                                <div className="relative">
                                    <select 
                                        value={teacherFilter}
                                        onChange={(e) => setTeacherFilter(e.target.value)}
                                        className="w-full h-10 px-4 rounded-lg border border-gray-200 dark:border-gray-700 text-sm bg-white dark:bg-gray-800 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none appearance-none cursor-pointer text-text-main dark:text-white"
                                    >
                                        <option value="All">Semua Guru</option>
                                        <option value="1">Ahmad Fauzi</option>
                                        <option value="2">Budi Santoso</option>
                                        <option value="3">Siti Rahma</option>
                                    </select>
                                    <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-text-secondary dark:text-text-secondary-dark">
                                        <span className="material-symbols-outlined text-[20px]">expand_more</span>
                                    </div>
                                </div>
                            </div>
                            <div className="col-span-1">
                                <label className="block text-sm font-medium text-text-main dark:text-white mb-1.5">Status</label>
                                <div className="flex flex-wrap gap-2 mt-1">
                                    {['All', 'Selesai', 'Revisi', 'Menunggu'].map((status) => (
                                        <label key={status} className="inline-flex items-center cursor-pointer">
                                            <input 
                                                type="radio" 
                                                name="status" 
                                                value={status}
                                                checked={statusFilter === status}
                                                onChange={(e) => setStatusFilter(e.target.value)}
                                                className="sr-only peer"
                                            />
                                            <span className="px-3 py-1.5 rounded-full text-xs font-medium bg-[#f1f0f4] dark:bg-gray-800 text-text-secondary dark:text-gray-400 border border-transparent peer-checked:bg-primary/10 peer-checked:text-primary peer-checked:border-primary/20 transition-all hover:bg-gray-100 dark:hover:bg-gray-700">
                                                {status}
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Preview Section */}
                <div className="bg-white dark:bg-[#1e1e1e] rounded-xl border border-[#e5e7eb] dark:border-gray-800 shadow-sm flex flex-col">
                    <div className="px-6 py-4 border-b border-[#f1f0f4] dark:border-gray-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex items-center gap-2">
                            <h3 className="font-bold text-text-main dark:text-white">Preview Data</h3>
                            <span className="px-2 py-0.5 rounded-full bg-[#f1f0f4] dark:bg-gray-800 text-xs font-medium text-text-secondary dark:text-gray-400">
                                {reportData.length} records found
                            </span>
                        </div>
                    </div>
                    
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-[#f8f8fa] dark:bg-gray-900 border-b border-[#e5e7eb] dark:border-gray-800">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-text-secondary dark:text-gray-400 uppercase">Guru</th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-text-secondary dark:text-gray-400 uppercase">Tanggal</th>
                                    <th className="px-6 py-3 text-center text-xs font-semibold text-text-secondary dark:text-gray-400 uppercase">Status</th>
                                    <th className="px-6 py-3 text-center text-xs font-semibold text-text-secondary dark:text-gray-400 uppercase">Nilai</th>
                                    <th className="px-6 py-3 text-center text-xs font-semibold text-text-secondary dark:text-gray-400 uppercase">File</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#f1f0f4] dark:divide-gray-800 bg-white dark:bg-[#1e1e1e]">
                                {reportData.map((item) => (
                                    <tr key={item.id} className="hover:bg-[#fcfcfd] dark:hover:bg-gray-800/50 transition-colors">
                                        <td className="px-6 py-3 text-sm font-medium text-text-main dark:text-white">{item.guru}</td>
                                        <td className="px-6 py-3 text-sm text-text-secondary dark:text-gray-400">{item.date}</td>
                                        <td className="px-6 py-3 text-center">
                                            <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(item.status)}`}>
                                                {item.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-3 text-center text-sm font-bold text-text-main dark:text-white">
                                            {item.score !== '-' ? item.score : <span className="text-gray-300 dark:text-gray-600 font-normal">-</span>}
                                        </td>
                                        <td className="px-6 py-3 text-center text-sm text-text-secondary dark:text-gray-400">
                                            {item.files} files
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Action Buttons */}
                    <div className="p-6 bg-[#f8f8fa] dark:bg-[#1e1e1e] border-t border-[#e5e7eb] dark:border-gray-800 rounded-b-xl flex flex-col md:flex-row justify-end gap-3">
                        <button className="flex items-center justify-center gap-2 px-5 py-2.5 bg-white dark:bg-gray-800 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-500 hover:bg-green-50 dark:hover:bg-green-900/30 rounded-lg text-sm font-semibold transition-all shadow-sm">
                            <span className="material-symbols-outlined text-[20px]">table_view</span>
                            Download Excel
                        </button>
                        <button className="flex items-center justify-center gap-2 px-5 py-2.5 bg-primary text-white hover:bg-primary-hover rounded-lg text-sm font-semibold transition-all shadow-lg shadow-primary/30">
                            <span className="material-symbols-outlined text-[20px]">picture_as_pdf</span>
                            Download PDF Laporan
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Reports;
