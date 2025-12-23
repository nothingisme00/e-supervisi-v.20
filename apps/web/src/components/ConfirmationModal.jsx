import React from 'react';

const ConfirmationModal = ({ 
    isOpen, 
    onClose, 
    onConfirm, 
    title, 
    message, 
    confirmText = 'Ya, Lanjutkan', 
    cancelText = 'Batal', 
    type = 'danger',
    isLoading = false
}) => {
    if (!isOpen) return null;

    const getIcon = () => {
        switch (type) {
            case 'danger': return 'error';
            case 'warning': return 'warning';
            case 'success': return 'check_circle';
            default: return 'info';
        }
    };

    const getColorClass = () => {
        switch (type) {
            case 'danger': return 'bg-red-100 text-red-600';
            case 'warning': return 'bg-orange-100 text-orange-600';
            case 'success': return 'bg-green-100 text-green-600';
            default: return 'bg-blue-100 text-blue-600';
        }
    };

    const getButtonClass = () => {
        switch (type) {
            case 'danger': return 'bg-red-600 hover:bg-red-700 focus:ring-red-200';
            case 'warning': return 'bg-orange-600 hover:bg-orange-700 focus:ring-orange-200';
            case 'success': return 'bg-green-600 hover:bg-green-700 focus:ring-green-200';
            default: return 'bg-primary hover:bg-primary-hover focus:ring-blue-200';
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm transition-opacity">
            <div className="bg-white dark:bg-[#1e1e1e] rounded-xl shadow-2xl w-full max-w-sm transform transition-all scale-100 border border-transparent dark:border-gray-800">
                <div className="p-6 text-center">
                    <div className={`mx-auto mb-4 w-12 h-12 rounded-full flex items-center justify-center ${getColorClass()}`}>
                        <span className="material-symbols-outlined text-[28px]">{getIcon()}</span>
                    </div>
                    
                    <h3 className="text-lg font-bold text-text-main dark:text-white mb-2">
                        {title}
                    </h3>
                    
                    <p className="text-sm text-text-secondary dark:text-gray-400 mb-6 leading-relaxed">
                        {message}
                    </p>
                    
                    <div className="flex gap-3 justify-center">
                        <button 
                            onClick={onClose}
                            disabled={isLoading}
                            className="px-5 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 text-sm font-medium text-text-secondary dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors focus:ring-4 focus:ring-gray-100 dark:focus:ring-gray-700 disabled:opacity-50"
                        >
                            {cancelText}
                        </button>
                        <button 
                            onClick={onConfirm}
                            disabled={isLoading}
                            className={`px-5 py-2.5 rounded-lg text-sm font-bold text-white shadow-lg shadow-opacity-20 transition-all focus:ring-4 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 ${getButtonClass()}`}
                        >
                            {isLoading && <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>}
                            {confirmText}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ConfirmationModal;
