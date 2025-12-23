import React from 'react';

const ExportModal = ({ isOpen, onClose, title = "Export Data", onExportExcel, onExportPDF, isLoading = false }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
            {/* Backdrop */}
            <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                <div 
                    className="fixed inset-0 bg-gray-500 bg-opacity-75 dark:bg-black/80 transition-opacity" 
                    aria-hidden="true"
                    onClick={!isLoading ? onClose : undefined}
                ></div>

                <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

                {/* Modal Panel */}
                <div className="relative inline-block align-bottom bg-white dark:bg-[#1e1e1e] rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg w-full border border-gray-100 dark:border-gray-800">
                    <div className="px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                        <div className="sm:flex sm:items-start">
                            <div className="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 dark:bg-blue-900/20 sm:mx-0 sm:h-10 sm:w-10">
                                <span className="material-symbols-outlined text-blue-600 dark:text-blue-400">download</span>
                            </div>
                            <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                                <h3 className="text-lg leading-6 font-medium text-text-main dark:text-white" id="modal-title">
                                    {title}
                                </h3>
                                <div className="mt-2 text-sm text-text-secondary dark:text-gray-400">
                                    <p>Pilih format file untuk mengunduh laporan.</p>
                                </div>
                                <div className="mt-6 flex flex-col gap-3">
                                    <button
                                        type="button"
                                        onClick={onExportExcel}
                                        disabled={isLoading}
                                        className="w-full inline-flex justify-center items-center gap-2 rounded-lg border border-[#e5e7eb] dark:border-gray-700 shadow-sm px-4 py-3 bg-white dark:bg-gray-800 text-base font-medium text-text-main dark:text-white hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary sm:text-sm transition-colors"
                                    >
                                        <span className="material-symbols-outlined text-green-600 dark:text-green-500">table_view</span>
                                        Download Excel
                                    </button>
                                    <button
                                        type="button"
                                        onClick={onExportPDF}
                                        disabled={isLoading}
                                        className="w-full inline-flex justify-center items-center gap-2 rounded-lg border border-[#e5e7eb] dark:border-gray-700 shadow-sm px-4 py-3 bg-white dark:bg-gray-800 text-base font-medium text-text-main dark:text-white hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary sm:text-sm transition-colors"
                                    >
                                        <span className="material-symbols-outlined text-red-600 dark:text-red-500">picture_as_pdf</span>
                                        Download PDF Laporan
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="bg-[#f8f8fa] dark:bg-[#121117] px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse border-t border-[#f1f0f4] dark:border-gray-800">
                        <button
                            type="button"
                            className="mt-3 w-full inline-flex justify-center rounded-lg border border-[#e5e7eb] dark:border-gray-600 shadow-sm px-4 py-2 bg-white dark:bg-transparent text-base font-medium text-text-secondary dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm transition-colors"
                            onClick={onClose}
                            disabled={isLoading}
                        >
                            Batal
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ExportModal;
