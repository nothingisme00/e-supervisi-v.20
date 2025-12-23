import React from 'react';

const PlaceholderPage = ({ title }) => {
    return (
        <div className="mx-auto max-w-[1200px] flex flex-col gap-8 h-full">
            <div className="flex flex-col gap-1">
                <h2 className="text-3xl font-bold tracking-tight text-text-main dark:text-white">{title}</h2>
                <p className="text-text-secondary dark:text-gray-400">This module is currently under development.</p>
            </div>
            
            <div className="flex-1 flex flex-col items-center justify-center min-h-[400px] bg-white dark:bg-[#1e1e1e] rounded-xl border border-[#e5e7eb] dark:border-gray-800 border-dashed">
                <div className="h-16 w-16 bg-gray-50 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
                    <span className="material-symbols-outlined text-3xl text-gray-400">construction</span>
                </div>
                <h3 className="text-lg font-semibold text-text-main dark:text-white">Coming Soon</h3>
                <p className="text-text-secondary dark:text-gray-400 max-w-sm text-center mt-2">
                    We are working hard to bring you the {title} features. Stay tuned for updates!
                </p>
            </div>
        </div>
    );
};

export default PlaceholderPage;
