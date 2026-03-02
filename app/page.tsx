'use client';

import { useState } from 'react';
import SlotMachine from '@/components/SlotMachine';
import { Modal, ModalCard } from '@/components/Modal';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';

export default function Home() {
  const [showWinModal, setShowWinModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [prize, setPrize] = useState('€30');
  const [spinning, setSpinning] = useState(false);

  const handleWin = (amount: string) => {
    setPrize(amount);
    setShowWinModal(true);
    setSpinning(false);
  };

  const handleClaimClick = () => {
    setShowWinModal(false);
    setShowRegisterModal(true);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowRegisterModal(false);
    setShowSuccessModal(true);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#0E0314] via-[#1a0a28] to-[#0E0314] flex flex-col">
      <header className="w-full py-4 px-4 md:py-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold text-center bg-gradient-to-r from-yellow-400 via-amber-500 to-yellow-600 bg-clip-text text-transparent">
            VEGAS PLUS
          </h1>
        </div>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center px-4 py-8 md:py-12">
        <div className="w-full max-w-md space-y-6 md:space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-3xl md:text-5xl font-bold text-white">SPIN TO WIN</h2>
            <p className="text-lg md:text-xl text-gray-300">Try your luck and win amazing prizes!</p>
          </div>

          <div className="bg-gradient-to-b from-purple-900/40 to-purple-950/40 rounded-3xl p-6 md:p-8 shadow-2xl border-2 border-purple-500/30">
            <SlotMachine onWin={handleWin} isSpinning={spinning} />
            <button
              onClick={() => setSpinning(true)}
              disabled={spinning}
              className={`w-full py-4 md:py-5 px-8 text-xl md:text-2xl font-bold text-white bg-gradient-to-r from-yellow-500 via-amber-500 to-yellow-600 rounded-full shadow-lg hover:shadow-yellow-500/50 transition-all duration-300 transform hover:scale-105 active:scale-95 ${spinning ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {spinning ? 'SPINNING...' : 'SPIN NOW'}
            </button>
          </div>

          <div className="text-center space-y-2 py-4">
            <p className="text-sm md:text-base text-gray-400">Win up to</p>
            <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-yellow-400 to-amber-500 bg-clip-text text-transparent">
              125% up to €750 bonus
            </p>
            <p className="text-lg md:text-xl text-yellow-400 font-semibold">+100 FREE SPINS</p>
          </div>
        </div>
      </div>

      <footer className="w-full py-4 px-4 text-center text-sm text-gray-500">
        <p>18+ | Play Responsibly | Terms & Conditions Apply</p>
      </footer>

      <Modal isOpen={showWinModal}>
        <ModalCard borderColor="yellow">
          <div className="text-center space-y-4">
            <div className="text-6xl md:text-7xl">🎰</div>
            <h3 className="text-2xl md:text-3xl font-bold text-yellow-400">CONGRATULATIONS!</h3>
            <p className="text-lg md:text-xl text-white">YOU HAVE WON</p>
            <div className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-yellow-400 to-amber-500 bg-clip-text text-transparent py-4">
              {prize}
            </div>
            <Button variant="success" onClick={handleClaimClick}>CLAIM NOW</Button>
            <Button variant="ghost" onClick={() => setShowWinModal(false)}>Close</Button>
          </div>
        </ModalCard>
      </Modal>

      <Modal isOpen={showRegisterModal}>
        <ModalCard borderColor="purple">
          <h3 className="text-2xl md:text-3xl font-bold text-yellow-400 text-center mb-6">
            Claim Your {prize} Bonus
          </h3>
          <form onSubmit={handleRegisterSubmit} className="space-y-4">
            <Input type="email" placeholder="Email Address" autoComplete="email" />
            <Input type="text" placeholder="Username" autoComplete="username" />
            <Input type="password" placeholder="Password" autoComplete="new-password" />

            <p className="text-xs text-gray-400 text-center">
              By registering, you agree to our Terms & Conditions
            </p>

            <Button type="submit" variant="success">REGISTER & CLAIM</Button>
            <Button variant="ghost" onClick={() => setShowRegisterModal(false)}>Cancel</Button>
          </form>
        </ModalCard>
      </Modal>

      <Modal isOpen={showSuccessModal}>
        <div className="bg-gradient-to-b from-green-900 to-emerald-950 rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl border-2 border-green-500 animate-scaleIn">
          <div className="text-center space-y-4">
            <div className="text-6xl md:text-7xl animate-bounce">✨</div>
            <h3 className="text-2xl md:text-3xl font-bold text-green-400">WELCOME!</h3>
            <p className="text-lg md:text-xl text-white">Registration Successful</p>
            <div className="bg-white/10 rounded-2xl p-4 space-y-2">
              <p className="text-gray-300">Your bonus has been activated:</p>
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-400 to-amber-500 bg-clip-text text-transparent">
                {prize}
              </div>
              <p className="text-yellow-400 font-semibold">+100 FREE SPINS</p>
            </div>
            <p className="text-sm text-gray-400">Check your email to verify your account and start playing!</p>
            <Button variant="purple" onClick={() => setShowSuccessModal(false)}>START PLAYING</Button>
          </div>
        </div>
      </Modal>
    </main>
  );
}
