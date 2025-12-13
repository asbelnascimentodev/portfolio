import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-8 bg-black border-t border-gray-900 text-center">
        <p className="text-gray-600 text-sm">
            © {new Date().getFullYear()} Asbel Nascimento. All rights reserved.
        </p>
        <div className="mt-2 text-gray-700 text-xs font-mono">
            {"<Designed & Built />"}
        </div>
    </footer>
  );
};
