import React, { useState } from 'react';

const Settings = () => {
    const [activeTab, setActiveTab] = useState('general');
    const [isLoading, setIsLoading] = useState(false);

    // Mock Data for General Settings
    const [generalSettings, setGeneralSettings] = useState({
        schoolName: 'SMA Negeri 1 Contoh',
        npsn: '12345678',
        principalName: 'Dr. John Doe, M.Pd.',
        academicYear: '2025/2026',
        semester: 'Ganjil',
        address: 'Jl. Pendidikan No. 123, Kota Contoh',
        phone: '(021) 1234567',
        email: 'info@sman1contoh.sch.id',
        website: 'www.sman1contoh.sch.id',
        logo: null // Mock for file upload
    });

    // Mock Data for Account Settings
    const [accountSettings, setAccountSettings] = useState({
        name: 'Administrator',
        email: 'admin@sekolah.sch.id',
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    // Announcement State
    const [announcements, setAnnouncements] = useState([
        { id: 1, title: 'Jadwal Supervisi Semester Ganjil', target: 'Semua', date: '22 Des 2025', status: 'Aktif' },
        { id: 2, title: 'Pengisian Rencana Pembelajaran', target: 'Guru', date: '20 Des 2025', status: 'Aktif' },
    ]);
    const [newAnnouncement, setNewAnnouncement] = useState({ title: '', content: '', target: 'Semua' });
    const [isAnnouncementFormOpen, setIsAnnouncementFormOpen] = useState(false);

    // Login Appearance State (Carousel) - Load from localStorage
    const defaultCarouselImages = [
        { id: 1, url: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80', title: 'Pantau Supervisi Real-time', description: 'Lacak progress supervisi guru secara langsung dengan dashboard interaktif' },
        { id: 2, url: 'https://images.unsplash.com/photo-1497633760531-fa6787ae03a7?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80', title: 'Kelola Dokumen Mudah', description: 'Upload dan kelola dokumen supervisi dengan sistem yang terorganisir' },
        { id: 3, url: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80', title: 'Laporan Komprehensif', description: 'Generate laporan supervisi dengan berbagai format dan visualisasi data' },
    ];
    
    const [carouselImages, setCarouselImages] = useState(() => {
        const saved = localStorage.getItem('esupervisi_carousel');
        return saved ? JSON.parse(saved) : defaultCarouselImages;
    });
    const [editingImage, setEditingImage] = useState(null);
    const [newImage, setNewImage] = useState({ url: '', title: '', description: '' });
    const [isAddingImage, setIsAddingImage] = useState(false);
    const [toast, setToast] = useState({ show: false, message: '' });

    const showToast = (message) => {
        setToast({ show: true, message });
        setTimeout(() => setToast({ show: false, message: '' }), 2500);
    };

    const handleGeneralChange = (e) => {
        setGeneralSettings({ ...generalSettings, [e.target.name]: e.target.value });
    };

    const handleAccountChange = (e) => {
        setAccountSettings({ ...accountSettings, [e.target.name]: e.target.value });
    };

    const handleSave = (e) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            alert('Pengaturan berhasil disimpan!');
        }, 1000);
    };

    const handleAnnouncementSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true);
        setTimeout(() => {
            const newId = announcements.length + 1;
            const date = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
            setAnnouncements([{ id: newId, ...newAnnouncement, date, status: 'Aktif' }, ...announcements]);
            setNewAnnouncement({ title: '', content: '', target: 'Semua' });
            setIsAnnouncementFormOpen(false);
            setIsLoading(false);
        }, 800);
    };

    const handleDeleteAnnouncement = (id) => {
        if(confirm('Hapus pengumuman ini?')) {
            setAnnouncements(announcements.filter(a => a.id !== id));
        }
    };

    // Carousel Image Management
    const saveCarouselToStorage = (images) => {
        localStorage.setItem('esupervisi_carousel', JSON.stringify(images));
        setCarouselImages(images);
    };

    const handleDeleteCarouselImage = (id) => {
        if(carouselImages.length <= 1) {
            showToast('Minimal harus ada 1 gambar carousel!');
            return;
        }
        if(confirm('Hapus gambar ini dari carousel?')) {
            const updated = carouselImages.filter(img => img.id !== id);
            saveCarouselToStorage(updated);
            showToast('Gambar berhasil dihapus!');
        }
    };

    const handleAddCarouselImage = () => {
        if (!newImage.url || !newImage.title) {
            showToast('URL dan Judul wajib diisi!');
            return;
        }
        const newId = Date.now();
        const updated = [...carouselImages, { ...newImage, id: newId }];
        saveCarouselToStorage(updated);
        setNewImage({ url: '', title: '', description: '' });
        setIsAddingImage(false);
        showToast('Gambar berhasil ditambahkan!');
    };

    const handleUpdateCarouselImage = () => {
        if (!editingImage.url || !editingImage.title) {
            showToast('URL dan Judul wajib diisi!');
            return;
        }
        const updated = carouselImages.map(img => 
            img.id === editingImage.id ? editingImage : img
        );
        saveCarouselToStorage(updated);
        setEditingImage(null);
        showToast('Gambar berhasil diperbarui!');
    };

    return (
        <div className="flex-1 overflow-y-auto bg-background-light dark:bg-background-dark p-6">
            <div className="max-w-4xl mx-auto flex flex-col gap-6">
                
                {/* Header */}
                <div>
                    <h1 className="text-2xl font-bold text-text-main dark:text-white">Pengaturan</h1>
                    <p className="text-text-secondary dark:text-gray-400 text-sm mt-1">Kelola konfigurasi aplikasi, akun, dan tampilan.</p>
                </div>

                {/* Tabs */}
                <div className="border-b border-gray-200 dark:border-gray-800">
                    <nav className="-mb-px flex space-x-8 overflow-x-auto">
                        <button
                            onClick={() => setActiveTab('general')}
                            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                                activeTab === 'general'
                                    ? 'border-primary text-primary'
                                    : 'border-transparent text-text-secondary dark:text-gray-400 hover:text-text-main dark:hover:text-white hover:border-gray-300'
                            }`}
                        >
                            Umum
                        </button>
                        <button
                            onClick={() => setActiveTab('account')}
                            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                                activeTab === 'account'
                                    ? 'border-primary text-primary'
                                    : 'border-transparent text-text-secondary dark:text-gray-400 hover:text-text-main dark:hover:text-white hover:border-gray-300'
                            }`}
                        >
                            Akun
                        </button>
                        <button
                            onClick={() => setActiveTab('announcements')}
                            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                                activeTab === 'announcements'
                                    ? 'border-primary text-primary'
                                    : 'border-transparent text-text-secondary dark:text-gray-400 hover:text-text-main dark:hover:text-white hover:border-gray-300'
                            }`}
                        >
                            Pengumuman
                        </button>
                         <button
                            onClick={() => setActiveTab('login-appearance')}
                            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                                activeTab === 'login-appearance'
                                    ? 'border-primary text-primary'
                                    : 'border-transparent text-text-secondary dark:text-gray-400 hover:text-text-main dark:hover:text-white hover:border-gray-300'
                            }`}
                        >
                            Tampilan Login
                        </button>
                    </nav>
                </div>

                {/* Content */}
                <div className="@container bg-white dark:bg-[#1e1e1e] rounded-xl border border-[#e5e7eb] dark:border-gray-800 shadow-sm p-6 lg:p-8">
                    
                    {/* ANNOUNCEMENT TAB */}
                    {activeTab === 'announcements' && (
                        <div className="flex flex-col gap-6">
                            {!isAnnouncementFormOpen ? (
                                <>
                                    <div className="flex justify-between items-center">
                                        <h3 className="text-lg font-bold text-text-main dark:text-white">Daftar Pengumuman Aktif</h3>
                                        <button 
                                            onClick={() => setIsAnnouncementFormOpen(true)}
                                            className="flex items-center gap-2 px-4 py-2 bg-primary text-white hover:bg-primary-hover rounded-lg text-sm font-semibold transition-all shadow-sm"
                                        >
                                            <span className="material-symbols-outlined text-[20px]">add_circle</span>
                                            Buat Pengumuman
                                        </button>
                                    </div>

                                    <div className="flex flex-col gap-3">
                                        {announcements.map((item) => (
                                            <div key={item.id} className="p-4 border border-[#f1f0f4] dark:border-gray-800 rounded-lg hover:border-primary/30 transition-colors bg-[#fcfcfd] dark:bg-gray-800/50">
                                                <div className="flex justify-between items-start gap-4">
                                                    <div>
                                                        <div className="flex items-center gap-2 mb-1">
                                                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide ${
                                                                item.target === 'Semua' ? 'bg-blue-100 text-blue-700' : 
                                                                'bg-purple-100 text-purple-700'
                                                            }`}>
                                                                {item.target}
                                                            </span>
                                                            <span className="text-xs text-text-secondary dark:text-gray-400">• {item.date}</span>
                                                        </div>
                                                        <h4 className="font-bold text-text-main dark:text-white">{item.title}</h4>
                                                    </div>
                                                    <button 
                                                        onClick={() => handleDeleteAnnouncement(item.id)}
                                                        className="text-gray-400 hover:text-red-500 transition-colors"
                                                        title="Hapus"
                                                    >
                                                        <span className="material-symbols-outlined">delete</span>
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                        {announcements.length === 0 && (
                                            <div className="text-center py-8 text-text-secondary dark:text-gray-400 italic">
                                                Belum ada pengumuman aktif.
                                            </div>
                                        )}
                                    </div>
                                </>
                            ) : (
                                <form onSubmit={handleAnnouncementSubmit} className="flex flex-col gap-6 animate-fade-in">
                                    <div className="flex justify-between items-center pb-4 border-b border-[#f1f0f4] dark:border-gray-800">
                                        <h3 className="text-lg font-bold text-text-main dark:text-white">Buat Pengumuman Baru</h3>
                                        <button 
                                            type="button"
                                            onClick={() => setIsAnnouncementFormOpen(false)}
                                            className="text-text-secondary dark:text-gray-400 hover:text-red-500 transition-colors"
                                        >
                                            <span className="material-symbols-outlined">close</span>
                                        </button>
                                    </div>

                                    <div className="grid grid-cols-1 @lg:grid-cols-2 gap-6">
                                        <div className="flex flex-col gap-1.5">
                                            <label className="text-sm font-bold text-text-main dark:text-white">Judul Pengumuman</label>
                                            <input 
                                                type="text" 
                                                required
                                                value={newAnnouncement.title}
                                                onChange={(e) => setNewAnnouncement({...newAnnouncement, title: e.target.value})}
                                                placeholder="Contoh: Jadwal Libur Semester"
                                                className="px-4 h-11 bg-[#f8f8fa] dark:bg-gray-800 rounded-lg border-none focus:ring-2 focus:ring-primary/20 text-sm w-full text-text-main dark:text-white placeholder-text-secondary dark:placeholder-gray-500"
                                            />
                                        </div>
                                        
                                        <div className="flex flex-col gap-1.5">
                                            <label className="text-sm font-bold text-text-main dark:text-white">Target Penerima</label>
                                            <div className="relative">
                                                <select
                                                    value={newAnnouncement.target}
                                                    onChange={(e) => setNewAnnouncement({...newAnnouncement, target: e.target.value})}
                                                    className="px-4 h-11 bg-[#f8f8fa] dark:bg-gray-800 rounded-lg border-none focus:ring-2 focus:ring-primary/20 text-sm w-full appearance-none cursor-pointer text-text-main dark:text-white"
                                                >
                                                    <option value="Semua">Semua Pengguna (Global)</option>
                                                    <option value="Guru">Hanya Guru</option>
                                                    <option value="Kepala Sekolah">Hanya Kepala Sekolah</option>
                                                    <option value="Admin">Hanya Admin</option>
                                                </select>
                                                <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-gray-500">
                                                    <span className="material-symbols-outlined text-[20px]">expand_more</span>
                                                </div>
                                            </div>
                                            <p className="text-xs text-text-secondary dark:text-gray-400 mt-1">Pilih siapa yang dapat melihat pengumuman ini.</p>
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-1.5">
                                        <label className="text-sm font-bold text-text-main dark:text-white">Isi Pengumuman</label>
                                        <textarea 
                                            required
                                            rows="5"
                                            value={newAnnouncement.content}
                                            onChange={(e) => setNewAnnouncement({...newAnnouncement, content: e.target.value})}
                                            placeholder="Tulis detail informasi di sini..."
                                            className="px-4 py-3 bg-[#f8f8fa] dark:bg-gray-800 rounded-lg border-none focus:ring-2 focus:ring-primary/20 text-sm w-full resize-none text-text-main dark:text-white placeholder-text-secondary dark:placeholder-gray-500"
                                        ></textarea>
                                    </div>

                                    <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#f1f0f4] dark:border-gray-800">
                                        <button 
                                            type="button" 
                                            onClick={() => setIsAnnouncementFormOpen(false)}
                                            className="px-6 h-11 rounded-lg text-sm font-bold text-text-secondary dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                                        >
                                            Batal
                                        </button>
                                        <button 
                                            type="submit" 
                                            disabled={isLoading}
                                            className="flex items-center gap-2 px-6 h-11 rounded-lg text-sm font-bold text-white bg-primary hover:bg-primary-hover transition-colors shadow-lg shadow-primary/30 disabled:opacity-70"
                                        >
                                            {isLoading ? (
                                                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                                            ) : (
                                                <span className="material-symbols-outlined text-[20px]">send</span>
                                            )}
                                            Terbitkan Pengumuman
                                        </button>
                                    </div>
                                </form>
                            )}
                        </div>
                    )}


                    {/* LOGIN APPEARANCE TAB */}
                    {activeTab === 'login-appearance' && (
                        <div className="flex flex-col gap-6">
                            <div className="flex justify-between items-center">
                                <div>
                                    <h3 className="text-lg font-bold text-text-main dark:text-white">Carousel Gambar Login</h3>
                                    <p className="text-sm text-text-secondary dark:text-gray-400">Atur gambar yang ditampilkan pada slider halaman login.</p>
                                </div>
                                <button 
                                    onClick={() => setIsAddingImage(true)}
                                    className="flex items-center gap-2 px-4 py-2 bg-primary text-white hover:bg-primary-hover rounded-lg text-sm font-semibold transition-all shadow-sm"
                                >
                                    <span className="material-symbols-outlined text-[20px]">add_photo_alternate</span>
                                    Tambah Gambar
                                </button>
                            </div>

                            {/* Add New Image Form */}
                            {isAddingImage && (
                                <div className="p-4 border-2 border-dashed border-primary/30 bg-primary/5 dark:bg-primary/10 rounded-lg">
                                    <h4 className="font-semibold text-text-main dark:text-white mb-4">Tambah Gambar Baru</h4>
                                    <div className="grid grid-cols-1 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-text-main dark:text-white mb-1">URL Gambar *</label>
                                            <input 
                                                type="url"
                                                value={newImage.url}
                                                onChange={(e) => setNewImage({...newImage, url: e.target.value})}
                                                placeholder="https://example.com/gambar.jpg"
                                                className="w-full px-4 h-10 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-text-main dark:text-white mb-1">Judul *</label>
                                            <input 
                                                type="text"
                                                value={newImage.title}
                                                onChange={(e) => setNewImage({...newImage, title: e.target.value})}
                                                placeholder="Judul yang ditampilkan"
                                                className="w-full px-4 h-10 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-text-main dark:text-white mb-1">Deskripsi</label>
                                            <input 
                                                type="text"
                                                value={newImage.description}
                                                onChange={(e) => setNewImage({...newImage, description: e.target.value})}
                                                placeholder="Deskripsi singkat"
                                                className="w-full px-4 h-10 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm"
                                            />
                                        </div>
                                        <div className="flex gap-2">
                                            <button
                                                onClick={handleAddCarouselImage}
                                                className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary-hover"
                                            >
                                                Simpan
                                            </button>
                                            <button
                                                onClick={() => { setIsAddingImage(false); setNewImage({ url: '', title: '', description: '' }); }}
                                                className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-text-main dark:text-white rounded-lg text-sm font-semibold hover:bg-gray-300 dark:hover:bg-gray-600"
                                            >
                                                Batal
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Carousel Images Grid */}
                            <div className="grid grid-cols-1 @md:grid-cols-2 gap-4">
                                {carouselImages.map((img) => (
                                    <div key={img.id} className="group relative rounded-xl overflow-hidden border border-[#e5e7eb] dark:border-gray-800 bg-gray-100 dark:bg-gray-900">
                                        <div className="aspect-video">
                                            <img 
                                                src={img.url} 
                                                alt={img.title} 
                                                className="w-full h-full object-cover"
                                                onError={(e) => { e.target.src = 'https://via.placeholder.com/800x450?text=Image+Error'; }}
                                            />
                                        </div>
                                        <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button 
                                                onClick={() => setEditingImage(img)}
                                                className="p-2 bg-white dark:bg-gray-800 text-primary rounded-lg hover:bg-primary hover:text-white transition-colors shadow-lg"
                                                title="Edit"
                                            >
                                                <span className="material-symbols-outlined text-[18px]">edit</span>
                                            </button>
                                            <button 
                                                onClick={() => handleDeleteCarouselImage(img.id)}
                                                className="p-2 bg-white dark:bg-gray-800 text-red-600 rounded-lg hover:bg-red-600 hover:text-white transition-colors shadow-lg"
                                                title="Hapus"
                                            >
                                                <span className="material-symbols-outlined text-[18px]">delete</span>
                                            </button>
                                        </div>
                                        <div className="p-3 bg-white dark:bg-[#1e1e1e]">
                                            <p className="font-semibold text-text-main dark:text-white text-sm truncate">{img.title}</p>
                                            <p className="text-xs text-text-secondary dark:text-gray-400 truncate">{img.description || '-'}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Edit Image Modal */}
                            {editingImage && (
                                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                                    <div className="bg-white dark:bg-[#1e1e1e] rounded-xl p-6 w-full max-w-md mx-4 shadow-2xl">
                                        <h4 className="font-bold text-lg text-text-main dark:text-white mb-4">Edit Gambar Carousel</h4>
                                        <div className="flex flex-col gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-text-main dark:text-white mb-1">URL Gambar *</label>
                                                <input 
                                                    type="url"
                                                    value={editingImage.url}
                                                    onChange={(e) => setEditingImage({...editingImage, url: e.target.value})}
                                                    className="w-full px-4 h-10 bg-[#f8f8fa] dark:bg-gray-800 border-none rounded-lg text-sm"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-text-main dark:text-white mb-1">Judul *</label>
                                                <input 
                                                    type="text"
                                                    value={editingImage.title}
                                                    onChange={(e) => setEditingImage({...editingImage, title: e.target.value})}
                                                    className="w-full px-4 h-10 bg-[#f8f8fa] dark:bg-gray-800 border-none rounded-lg text-sm"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-text-main dark:text-white mb-1">Deskripsi</label>
                                                <input 
                                                    type="text"
                                                    value={editingImage.description || ''}
                                                    onChange={(e) => setEditingImage({...editingImage, description: e.target.value})}
                                                    className="w-full px-4 h-10 bg-[#f8f8fa] dark:bg-gray-800 border-none rounded-lg text-sm"
                                                />
                                            </div>
                                            {editingImage.url && (
                                                <div className="aspect-video rounded-lg overflow-hidden bg-gray-100">
                                                    <img src={editingImage.url} alt="Preview" className="w-full h-full object-cover" />
                                                </div>
                                            )}
                                            <div className="flex gap-2 pt-2">
                                                <button
                                                    onClick={handleUpdateCarouselImage}
                                                    className="flex-1 px-4 py-2.5 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary-hover"
                                                >
                                                    Simpan Perubahan
                                                </button>
                                                <button
                                                    onClick={() => setEditingImage(null)}
                                                    className="px-4 py-2.5 bg-gray-200 dark:bg-gray-700 text-text-main dark:text-white rounded-lg text-sm font-semibold hover:bg-gray-300 dark:hover:bg-gray-600"
                                                >
                                                    Batal
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200 rounded-lg text-sm flex gap-2 items-start">
                                <span className="material-symbols-outlined text-[20px] mt-0.5">info</span>
                                <p>Disarankan menggunakan gambar dengan resolusi minimal 1920x1080 pixel. Gambar akan otomatis tampil di halaman login.</p>
                            </div>
                        </div>
                    )}


                    {/* GENERAL TAB (Existing + Extended) */}
                    {activeTab === 'general' && (
                        <form onSubmit={handleSave} className="flex flex-col gap-6">
                            <div className="grid grid-cols-1 @lg:grid-cols-2 gap-6">
                                <div className="flex flex-col gap-1.5">
                                    <label className="text-sm font-bold text-text-main dark:text-white">Nama Sekolah</label>
                                    <input 
                                        type="text" 
                                        name="schoolName"
                                        value={generalSettings.schoolName}
                                        onChange={handleGeneralChange}
                                        className="px-4 h-11 bg-[#f8f8fa] dark:bg-gray-800 rounded-lg border-none focus:ring-2 focus:ring-primary/20 text-sm w-full text-text-main dark:text-white"
                                    />
                                </div>
                                <div className="flex flex-col gap-1.5">
                                    <label className="text-sm font-bold text-text-main dark:text-white">NPSN</label>
                                    <input 
                                        type="text" 
                                        name="npsn"
                                        value={generalSettings.npsn}
                                        onChange={handleGeneralChange}
                                        className="px-4 h-11 bg-[#f8f8fa] dark:bg-gray-800 rounded-lg border-none focus:ring-2 focus:ring-primary/20 text-sm w-full text-text-main dark:text-white"
                                    />
                                </div>
                            </div>

                             <div className="grid grid-cols-1 @lg:grid-cols-2 gap-6">
                                <div className="flex flex-col gap-1.5">
                                    <label className="text-sm font-bold text-text-main dark:text-white">Nama Kepala Sekolah</label>
                                    <input 
                                        type="text" 
                                        name="principalName"
                                        value={generalSettings.principalName}
                                        onChange={handleGeneralChange}
                                        className="px-4 h-11 bg-[#f8f8fa] dark:bg-gray-800 rounded-lg border-none focus:ring-2 focus:ring-primary/20 text-sm w-full text-text-main dark:text-white"
                                    />
                                </div>
                                <div className="flex flex-col gap-1.5">
                                    <label className="text-sm font-bold text-text-main dark:text-white">Tahun Ajaran</label>
                                    <div className="relative">
                                        <select 
                                            name="academicYear"
                                            value={generalSettings.academicYear}
                                            onChange={handleGeneralChange}
                                            className="px-4 h-11 bg-[#f8f8fa] dark:bg-gray-800 rounded-lg border-none focus:ring-2 focus:ring-primary/20 text-sm w-full cursor-pointer appearance-none text-text-main dark:text-white"
                                        >
                                            <option value="2024/2025">2024/2025</option>
                                            <option value="2025/2026">2025/2026</option>
                                            <option value="2026/2027">2026/2027</option>
                                        </select>
                                        <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-gray-500">
                                            <span className="material-symbols-outlined text-[20px]">expand_more</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 @lg:grid-cols-2 gap-6">
                                    <div className="flex flex-col gap-1.5">
                                    <label className="text-sm font-bold text-text-main dark:text-white">Semester Aktif</label>
                                    <div className="flex gap-4 mt-2">
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input 
                                                type="radio" 
                                                name="semester"
                                                value="Ganjil"
                                                checked={generalSettings.semester === 'Ganjil'}
                                                onChange={handleGeneralChange}
                                                className="w-4 h-4 text-primary focus:ring-primary border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-700"
                                            />
                                            <span className="text-sm text-text-main dark:text-white">Ganjil</span>
                                        </label>
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input 
                                                type="radio" 
                                                name="semester"
                                                value="Genap"
                                                checked={generalSettings.semester === 'Genap'}
                                                onChange={handleGeneralChange}
                                                className="w-4 h-4 text-primary focus:ring-primary border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-700"
                                            />
                                            <span className="text-sm text-text-main dark:text-white">Genap</span>
                                        </label>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-1.5">
                                    <label className="text-sm font-bold text-text-main dark:text-white">Email Kontak</label>
                                    <input 
                                        type="email" 
                                        name="email"
                                        value={generalSettings.email}
                                        onChange={handleGeneralChange}
                                        className="px-4 h-11 bg-[#f8f8fa] dark:bg-gray-800 rounded-lg border-none focus:ring-2 focus:ring-primary/20 text-sm w-full text-text-main dark:text-white"
                                    />
                                </div>
                            </div>
                            
                            <div className="flex flex-col gap-1.5">
                                <label className="text-sm font-bold text-text-main dark:text-white">Website Sekolah</label>
                                <input 
                                    type="text" 
                                    name="website"
                                    value={generalSettings.website}
                                    onChange={handleGeneralChange}
                                    className="px-4 h-11 bg-[#f8f8fa] dark:bg-gray-800 rounded-lg border-none focus:ring-2 focus:ring-primary/20 text-sm w-full text-text-main dark:text-white"
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label className="text-sm font-bold text-text-main dark:text-white">Alamat Sekolah</label>
                                <textarea 
                                    name="address"
                                    value={generalSettings.address}
                                    onChange={handleGeneralChange}
                                    rows="3"
                                    className="px-4 py-3 bg-[#f8f8fa] dark:bg-gray-800 rounded-lg border-none focus:ring-2 focus:ring-primary/20 text-sm w-full resize-none text-text-main dark:text-white"
                                ></textarea>
                            </div>

                            <div className="flex items-center justify-end pt-4 border-t border-[#f1f0f4] dark:border-gray-800">
                                <button 
                                    type="submit" 
                                    disabled={isLoading}
                                    className="flex items-center gap-2 px-8 h-11 rounded-lg text-sm font-bold text-white bg-primary hover:bg-primary-hover transition-colors shadow-lg shadow-primary/30 disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    {isLoading ? (
                                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                                    ) : (
                                        <span className="material-symbols-outlined text-[20px]">save</span>
                                    )}
                                    Simpan Perubahan
                                </button>
                            </div>
                        </form>
                    )}


                    {/* ACCOUNT TAB */}
                    {activeTab === 'account' && (
                        <form onSubmit={handleSave} className="flex flex-col gap-6">
                            <div className="grid grid-cols-1 @lg:grid-cols-2 gap-6">
                                <div className="flex flex-col gap-1.5">
                                    <label className="text-sm font-bold text-text-main dark:text-white">Nama Lengkap</label>
                                    <input 
                                        type="text" 
                                        name="name"
                                        value={accountSettings.name}
                                        onChange={handleAccountChange}
                                        className="px-4 h-11 bg-[#f8f8fa] dark:bg-gray-800 rounded-lg border-none focus:ring-2 focus:ring-primary/20 text-sm w-full text-text-main dark:text-white"
                                    />
                                </div>
                                <div className="flex flex-col gap-1.5">
                                    <label className="text-sm font-bold text-text-main dark:text-white">Email</label>
                                    <input 
                                        type="email" 
                                        name="email"
                                        value={accountSettings.email}
                                        onChange={handleAccountChange}
                                        className="px-4 h-11 bg-[#f8f8fa] dark:bg-gray-800 rounded-lg border-none focus:ring-2 focus:ring-primary/20 text-sm w-full text-text-main dark:text-white"
                                    />
                                </div>
                            </div>

                            <div className="border-t border-[#f1f0f4] dark:border-gray-800 pt-6 mt-2">
                                <h3 className="text-md font-bold text-text-main dark:text-white mb-4">Ganti Password</h3>
                                <div className="grid grid-cols-1 gap-4 max-w-md">
                                    <div className="flex flex-col gap-1.5">
                                        <label className="text-sm font-medium text-text-secondary dark:text-gray-400">Password Saat Ini</label>
                                        <input 
                                            type="password" 
                                            name="currentPassword"
                                            value={accountSettings.currentPassword}
                                            onChange={handleAccountChange}
                                            className="px-4 h-11 bg-[#f8f8fa] dark:bg-gray-800 rounded-lg border-none focus:ring-2 focus:ring-primary/20 text-sm w-full text-text-main dark:text-white"
                                        />
                                    </div>
                                    <div className="flex flex-col gap-1.5">
                                        <label className="text-sm font-medium text-text-secondary dark:text-gray-400">Password Baru</label>
                                        <input 
                                            type="password" 
                                            name="newPassword"
                                            value={accountSettings.newPassword}
                                            onChange={handleAccountChange}
                                            className="px-4 h-11 bg-[#f8f8fa] dark:bg-gray-800 rounded-lg border-none focus:ring-2 focus:ring-primary/20 text-sm w-full text-text-main dark:text-white"
                                        />
                                    </div>
                                    <div className="flex flex-col gap-1.5">
                                        <label className="text-sm font-medium text-text-secondary dark:text-gray-400">Konfirmasi Password Baru</label>
                                        <input 
                                            type="password" 
                                            name="confirmPassword"
                                            value={accountSettings.confirmPassword}
                                            onChange={handleAccountChange}
                                            className="px-4 h-11 bg-[#f8f8fa] dark:bg-gray-800 rounded-lg border-none focus:ring-2 focus:ring-primary/20 text-sm w-full text-text-main dark:text-white"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center justify-end pt-4 border-t border-[#f1f0f4]">
                                <button 
                                    type="submit" 
                                    disabled={isLoading}
                                    className="flex items-center gap-2 px-8 h-11 rounded-lg text-sm font-bold text-white bg-primary hover:bg-primary-hover transition-colors shadow-lg shadow-primary/30 disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    {isLoading ? (
                                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                                    ) : (
                                        <span className="material-symbols-outlined text-[20px]">save</span>
                                    )}
                                    Simpan Perubahan
                                </button>
                            </div>
                        </form>
                    )}

                </div>
            </div>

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

export default Settings;
