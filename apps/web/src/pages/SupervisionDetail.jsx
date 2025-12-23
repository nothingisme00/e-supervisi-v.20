import React from 'react';
import { useNavigate } from 'react-router-dom';

const SupervisionDetail = () => {
    const navigate = useNavigate();


    return (
        <div className="flex-1 overflow-y-auto p-6 lg:p-10 bg-background-light dark:bg-background-dark">
            <div className="max-w-6xl mx-auto flex flex-col gap-6">
                {/* Back Button & Heading */}
                <div className="flex flex-col gap-4">
                    <button 
                        onClick={() => navigate('/admin/supervisions')}
                        className="inline-flex items-center gap-2 text-[#656487] dark:text-gray-400 hover:text-primary dark:hover:text-primary font-medium text-sm transition-colors w-fit"
                    >
                        <span className="material-symbols-outlined text-lg">arrow_back</span>
                        Kembali
                    </button>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-2xl lg:text-3xl font-black text-[#121117] dark:text-white tracking-tight">Detail Supervisi #SUP-2025-001</h1>
                            <p className="text-[#656487] dark:text-gray-400 text-sm mt-1">Dipantau terakhir pada 15 Jan 2025, 14:30 WIB</p>
                        </div>
                        <div className="flex gap-3">
                            <button className="flex items-center gap-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 text-[#121117] dark:text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors shadow-sm">
                                <span className="material-symbols-outlined text-lg">print</span>
                                <span>Print</span>
                            </button>
                            <button className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors shadow-sm shadow-primary/30">
                                <span className="material-symbols-outlined text-lg">picture_as_pdf</span>
                                <span>Export PDF</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Top Row: Info & Timeline */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Col 1: Information (Taking up 2 columns on large screens) */}
                    <div className="lg:col-span-2 flex flex-col gap-6">
                        {/* INFORMASI Card */}
                        <div className="bg-white dark:bg-[#1e1e1e] rounded-xl shadow-sm border border-[#f1f0f4] dark:border-gray-800 p-6">
                            <h3 className="text-base font-bold text-[#121117] dark:text-white mb-6 uppercase tracking-wider flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary">info</span>
                                Informasi
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-8">
                                <div className="flex flex-col gap-1">
                                    <p className="text-xs font-semibold text-[#656487] dark:text-gray-500 uppercase tracking-wide">Guru</p>
                                    <div className="flex items-center gap-3 mt-1">
                                        <div className="w-10 h-10 rounded-full bg-gray-100 bg-cover bg-center" style={{ backgroundImage: "url('https://ui-avatars.com/api/?name=Budi+Santoso&background=random')" }}></div>
                                        <div>
                                            <p className="font-semibold text-[#121117] dark:text-white">Budi Santoso, S.Pd</p>
                                            <p className="text-xs text-[#656487]">NIP. 19850101 201001 1 001</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <p className="text-xs font-semibold text-[#656487] dark:text-gray-500 uppercase tracking-wide">Reviewer</p>
                                    <div className="flex items-center gap-3 mt-1">
                                        <div className="w-10 h-10 rounded-full bg-gray-100 bg-cover bg-center" style={{ backgroundImage: "url('https://ui-avatars.com/api/?name=Siti+Aminah&background=random')" }}></div>
                                        <div>
                                            <p className="font-semibold text-[#121117] dark:text-white">Siti Aminah, M.Pd</p>
                                            <p className="text-xs text-[#656487]">Pengawas Pembina</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-1 pt-2">
                                    <p className="text-xs font-semibold text-[#656487] dark:text-gray-500 uppercase tracking-wide">Mata Pelajaran</p>
                                    <p className="font-medium text-[#121117] dark:text-white text-base">Matematika Wajib</p>
                                </div>
                                <div className="flex flex-col gap-1 pt-2">
                                    <p className="text-xs font-semibold text-[#656487] dark:text-gray-500 uppercase tracking-wide">Tingkat / Kelas</p>
                                    <p className="font-medium text-[#121117] dark:text-white text-base">Kelas X - MIPA 2</p>
                                </div>
                                <div className="flex flex-col gap-1 pt-2">
                                    <p className="text-xs font-semibold text-[#656487] dark:text-gray-500 uppercase tracking-wide">Tahun Ajaran</p>
                                    <p className="font-medium text-[#121117] dark:text-white text-base">2024/2025 - Ganjil</p>
                                </div>
                                <div className="flex flex-col gap-1 pt-2">
                                    <p className="text-xs font-semibold text-[#656487] dark:text-gray-500 uppercase tracking-wide">Lokasi</p>
                                    <p className="font-medium text-[#121117] dark:text-white text-base">Lab Komputer 2</p>
                                </div>
                            </div>
                        </div>

                        {/* DOCUMENTS Card */}
                        <div className="bg-white dark:bg-[#1e1e1e] rounded-xl shadow-sm border border-[#f1f0f4] dark:border-gray-800 p-6">
                            <h3 className="text-base font-bold text-[#121117] dark:text-white mb-6 uppercase tracking-wider flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary">folder_open</span>
                                Dokumen Yang Diupload
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {/* Doc Item */}
                                <div className="flex items-center p-3 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-[#f1f0f4] dark:hover:bg-gray-800 transition-colors group cursor-pointer">
                                    <div className="w-10 h-10 rounded-lg bg-red-100 text-red-600 flex items-center justify-center mr-3">
                                        <span className="material-symbols-outlined">picture_as_pdf</span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-semibold text-[#121117] dark:text-white truncate">RPP_Modul_Ajar_X.pdf</p>
                                        <p className="text-xs text-[#656487] truncate">2.4 MB • Uploaded 12 Jan</p>
                                    </div>
                                    <button className="text-[#656487] hover:text-primary p-1">
                                        <span className="material-symbols-outlined">visibility</span>
                                    </button>
                                </div>
                                {/* Doc Item */}
                                <div className="flex items-center p-3 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-[#f1f0f4] dark:hover:bg-gray-800 transition-colors group cursor-pointer">
                                    <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center mr-3">
                                        <span className="material-symbols-outlined">description</span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-semibold text-[#121117] dark:text-white truncate">Bahan_Ajar_Matematika.docx</p>
                                        <p className="text-xs text-[#656487] truncate">1.1 MB • Uploaded 12 Jan</p>
                                    </div>
                                    <button className="text-[#656487] hover:text-primary p-1">
                                        <span className="material-symbols-outlined">download</span>
                                    </button>
                                </div>
                                {/* Doc Item */}
                                <div className="flex items-center p-3 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-[#f1f0f4] dark:hover:bg-gray-800 transition-colors group cursor-pointer">
                                    <div className="w-10 h-10 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center mr-3">
                                        <span className="material-symbols-outlined">image</span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-semibold text-[#121117] dark:text-white truncate">Media_Chart_Statistik.png</p>
                                        <p className="text-xs text-[#656487] truncate">3.5 MB • Uploaded 12 Jan</p>
                                    </div>
                                    <button className="text-[#656487] hover:text-primary p-1">
                                        <span className="material-symbols-outlined">visibility</span>
                                    </button>
                                </div>
                                {/* Doc Item */}
                                <div className="flex items-center p-3 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-[#f1f0f4] dark:hover:bg-gray-800 transition-colors group cursor-pointer">
                                    <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center mr-3">
                                        <span className="material-symbols-outlined">table_view</span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-semibold text-[#121117] dark:text-white truncate">LKPD_Siswa.xlsx</p>
                                        <p className="text-xs text-[#656487] truncate">850 KB • Uploaded 12 Jan</p>
                                    </div>
                                    <button className="text-[#656487] hover:text-primary p-1">
                                        <span className="material-symbols-outlined">download</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Col 2: Timeline & Score (Taking up 1 column on large screens) */}
                    <div className="lg:col-span-1 flex flex-col gap-6">
                        {/* TIMELINE Card */}
                        <div className="bg-white dark:bg-[#1e1e1e] rounded-xl shadow-sm border border-[#f1f0f4] dark:border-gray-800 p-6 flex flex-col h-full">
                            <h3 className="text-base font-bold text-[#121117] dark:text-white mb-6 uppercase tracking-wider flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary">history</span>
                                Status Timeline
                            </h3>
                            <div className="relative flex-1">
                                {/* Vertical Line */}
                                <div className="absolute left-[15px] top-2 bottom-4 w-0.5 bg-gray-200 dark:bg-gray-700"></div>
                                <div className="flex flex-col gap-6 relative">
                                    {/* Step 1: Submit */}
                                    <div className="flex items-start gap-4">
                                        <div className="relative z-10 w-8 h-8 rounded-full bg-green-100 dark:bg-green-900 border-2 border-white dark:border-gray-800 flex items-center justify-center text-green-600 dark:text-green-400 shrink-0">
                                            <span className="material-symbols-outlined text-sm font-bold">check</span>
                                        </div>
                                        <div className="flex flex-col pt-1">
                                            <p className="text-sm font-bold text-[#121117] dark:text-white">Submit Dokumen</p>
                                            <p className="text-xs text-[#656487] mt-0.5">12 Jan 2025, 09:00</p>
                                            <p className="text-xs text-green-600 font-medium mt-1">Berhasil dikirim</p>
                                        </div>
                                    </div>
                                    {/* Step 2: Direview */}
                                    <div className="flex items-start gap-4">
                                        <div className="relative z-10 w-8 h-8 rounded-full bg-green-100 dark:bg-green-900 border-2 border-white dark:border-gray-800 flex items-center justify-center text-green-600 dark:text-green-400 shrink-0">
                                            <span className="material-symbols-outlined text-sm font-bold">check</span>
                                        </div>
                                        <div className="flex flex-col pt-1">
                                            <p className="text-sm font-bold text-[#121117] dark:text-white">Proses Review</p>
                                            <p className="text-xs text-[#656487] mt-0.5">14 Jan 2025, 11:30</p>
                                            <p className="text-xs text-green-600 font-medium mt-1">Oleh Siti Aminah</p>
                                        </div>
                                    </div>
                                    {/* Step 3: Revisi (Skipped/Neutral) */}
                                    <div className="flex items-start gap-4 opacity-60">
                                        <div className="relative z-10 w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 border-2 border-white dark:border-gray-800 flex items-center justify-center text-gray-400 shrink-0">
                                            <span className="material-symbols-outlined text-sm">remove</span>
                                        </div>
                                        <div className="flex flex-col pt-1">
                                            <p className="text-sm font-bold text-[#121117] dark:text-white">Revisi</p>
                                            <p className="text-xs text-[#656487] mt-0.5">Tidak ada revisi</p>
                                        </div>
                                    </div>
                                    {/* Step 4: Selesai */}
                                    <div className="flex items-start gap-4">
                                        <div className="relative z-10 w-8 h-8 rounded-full bg-primary border-2 border-white dark:border-gray-800 flex items-center justify-center text-white shrink-0 shadow-lg shadow-primary/30">
                                            <span className="material-symbols-outlined text-sm">flag</span>
                                        </div>
                                        <div className="flex flex-col pt-1">
                                            <p className="text-sm font-bold text-[#121117] dark:text-white">Selesai</p>
                                            <p className="text-xs text-[#656487] mt-0.5">15 Jan 2025, 14:30</p>
                                            <p className="text-xs text-primary font-medium mt-1">Supervisi Final</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Score Box */}
                            <div className="mt-8 pt-6 border-t border-[#f1f0f4] dark:border-gray-700">
                                <div className="flex flex-col gap-2">
                                    <p className="text-xs font-semibold text-[#656487] uppercase tracking-wide">Nilai Akhir</p>
                                    <div className="flex items-center justify-between bg-[#f1f0f4] dark:bg-gray-800 p-4 rounded-lg">
                                        <div className="flex flex-col">
                                            <span className="text-3xl font-black text-primary">88.5</span>
                                            <span className="text-xs font-semibold text-[#656487]">Predikat: Sangat Baik</span>
                                        </div>
                                        <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white text-xl font-bold shadow-lg shadow-primary/20">
                                            A
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* REFLECTION ANSWERS Card */}
                <div className="bg-white dark:bg-[#1e1e1e] rounded-xl shadow-sm border border-[#f1f0f4] dark:border-gray-800 p-6">
                    <h3 className="text-base font-bold text-[#121117] dark:text-white mb-6 uppercase tracking-wider flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary">edit_note</span>
                        Jawaban Refleksi
                    </h3>
                    <div className="flex flex-col gap-6">
                        {/* Q1 */}
                        <div className="flex flex-col gap-2">
                            <div className="flex items-start gap-3">
                                <div className="mt-1 min-w-[24px] text-primary">
                                    <span className="material-symbols-outlined text-xl">help</span>
                                </div>
                                <p className="font-bold text-[#121117] dark:text-white text-sm md:text-base">Bagaimana capaian tujuan pembelajaran pada sesi ini?</p>
                            </div>
                            <div className="ml-9 bg-[#f9f9fa] dark:bg-gray-800 p-4 rounded-lg border border-gray-100 dark:border-gray-700">
                                <p className="text-sm text-[#4a4a68] dark:text-gray-300 leading-relaxed">
                                    Secara umum, 85% siswa mampu memahami konsep dasar statistika dan cara menyajikan data dalam bentuk histogram. Namun, masih ada beberapa siswa yang kesulitan dalam menentukan tepi bawah dan tepi atas kelas interval. Pada pertemuan selanjutnya, saya akan memberikan lebih banyak latihan soal terkait hal tersebut.
                                </p>
                            </div>
                        </div>
                        {/* Q2 */}
                        <div className="flex flex-col gap-2">
                            <div className="flex items-start gap-3">
                                <div className="mt-1 min-w-[24px] text-primary">
                                    <span className="material-symbols-outlined text-xl">groups</span>
                                </div>
                                <p className="font-bold text-[#121117] dark:text-white text-sm md:text-base">Bagaimana keterlibatan siswa selama proses pembelajaran?</p>
                            </div>
                            <div className="ml-9 bg-[#f9f9fa] dark:bg-gray-800 p-4 rounded-lg border border-gray-100 dark:border-gray-700">
                                <p className="text-sm text-[#4a4a68] dark:text-gray-300 leading-relaxed">
                                    Keterlibatan siswa sangat aktif, terutama saat sesi diskusi kelompok. Penggunaan media visual chart sangat membantu memancing pertanyaan dari siswa yang biasanya pasif. Ada peningkatan partisipasi dibandingkan pertemuan sebelumnya.
                                </p>
                            </div>
                        </div>
                        {/* Q3 */}
                        <div className="flex flex-col gap-2">
                            <div className="flex items-start gap-3">
                                <div className="mt-1 min-w-[24px] text-primary">
                                    <span className="material-symbols-outlined text-xl">lightbulb</span>
                                </div>
                                <p className="font-bold text-[#121117] dark:text-white text-sm md:text-base">Apa rencana perbaikan untuk pertemuan selanjutnya?</p>
                            </div>
                            <div className="ml-9 bg-[#f9f9fa] dark:bg-gray-800 p-4 rounded-lg border border-gray-100 dark:border-gray-700">
                                <p className="text-sm text-[#4a4a68] dark:text-gray-300 leading-relaxed">
                                    Saya berencana untuk menyiapkan LKPD yang lebih terstruktur untuk membantu siswa yang kesulitan (scaffolding). Selain itu, saya akan mencoba metode peer-tutoring agar siswa yang sudah paham bisa membantu temannya.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-gray-200 dark:border-gray-800 flex justify-between items-center text-xs text-[#656487]">
                    <p>© 2025 E-Supervisi System. All rights reserved.</p>
                    <div className="flex gap-4">
                        <a className="hover:text-primary" href="#">Privacy Policy</a>
                        <a className="hover:text-primary" href="#">Terms of Service</a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SupervisionDetail;
