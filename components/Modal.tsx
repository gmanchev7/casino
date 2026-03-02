'use client';

export function Modal({ children, isOpen }: { children: React.ReactNode; isOpen: boolean }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 animate-fadeIn">
      {children}
    </div>
  );
}

export function ModalCard({ children, borderColor = 'yellow' }: { children: React.ReactNode; borderColor?: string }) {
  return (
    <div className={`bg-gradient-to-b from-purple-900 to-purple-950 rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl border-2 border-${borderColor}-500 animate-scaleIn`}>
      {children}
    </div>
  );
}
