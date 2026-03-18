import { useState } from 'react';
import { Link } from 'wouter';
import { Menu, X, Shield } from 'lucide-react';
import { useAuth } from '@/_core/hooks/useAuth';
import { trpc } from '@/lib/trpc';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const memberQuery = trpc.memberAuth.me.useQuery(undefined, { retry: false, refetchOnWindowFocus: false });
  const member = memberQuery.data;

  const navLinks = [
    { label: 'Accueil', href: '/' },
    { label: 'À propos', href: '/about' },
    { label: 'Bureau', href: '/executive' },
    { label: 'Membres', href: '/members' },
    { label: 'Événements', href: '/events' },
    { label: 'Actualités', href: '/announcements' },
    { label: 'Culture', href: '/culture' },
    { label: 'Partenaires', href: '/partners' },
    { label: 'Contact', href: '/contact' },
  ];

  const handleMemberLogout = async () => {
    await fetch('/api/member/logout', { method: 'POST' });
    memberQuery.refetch();
    setIsOpen(false);
    window.location.href = '/members';
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link href="/">
            <span className="flex items-center space-x-2 font-bold text-xl text-[#CE1126] cursor-pointer">
              <div className="w-10 h-10 bg-gradient-to-br from-[#CE1126] to-[#007A5E] rounded-lg flex items-center justify-center text-white font-bold text-sm">
                CBS
              </div>
              <span className="hidden sm:inline">CBS-CESAG</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map(link => (
              <Link key={link.href} href={link.href}>
                <span className="px-3 py-2 text-gray-700 hover:text-[#CE1126] hover:bg-gray-100 rounded-md transition-colors inline-block cursor-pointer text-sm">
                  {link.label}
                </span>
              </Link>
            ))}
          </div>

          {/* Auth Buttons */}
          <div className="hidden lg:flex items-center space-x-2">
            {/* Member session */}
            {member ? (
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">
                  {member.firstName}
                  {member.status === 'alumni' && <span className="ml-1 text-xs bg-[#FCD116] text-gray-800 px-1.5 py-0.5 rounded-full">Alumni</span>}
                </span>
                <button onClick={handleMemberLogout}
                  className="px-3 py-1.5 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  Déconnexion
                </button>
              </div>
            ) : null}

            {/* Admin session */}
            {isAuthenticated && user?.role === 'admin' ? (
              <div className="flex items-center gap-2">
                <Link href="/admin">
                  <span className="flex items-center gap-1 px-3 py-1.5 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors cursor-pointer">
                    <Shield size={14} />Admin
                  </span>
                </Link>
                <button onClick={() => logout()}
                  className="px-3 py-1.5 text-sm text-white bg-[#CE1126] hover:bg-[#A00D1A] rounded-lg transition-colors">
                  Déconnexion
                </button>
              </div>
            ) : !member ? (
              <Link href="/admin/login">
                <span className="px-4 py-2 text-sm text-white bg-[#CE1126] hover:bg-[#A00D1A] rounded-lg transition-colors inline-block cursor-pointer">
                  Admin
                </span>
              </Link>
            ) : null}
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden p-2 rounded-md hover:bg-gray-100">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden pb-4 space-y-1">
            {navLinks.map(link => (
              <Link key={link.href} href={link.href}>
                <span className="block px-3 py-2 text-gray-700 hover:text-[#CE1126] hover:bg-gray-100 rounded-md transition-colors cursor-pointer"
                  onClick={() => setIsOpen(false)}>
                  {link.label}
                </span>
              </Link>
            ))}
            <div className="pt-2 border-t space-y-2">
              {member ? (
                <button onClick={handleMemberLogout}
                  className="w-full px-4 py-2 text-gray-700 border border-gray-300 rounded-lg transition-colors text-sm">
                  Déconnexion ({member.firstName})
                </button>
              ) : null}
              {isAuthenticated && user?.role === 'admin' ? (
                <>
                  <Link href="/admin"><span className="block px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm text-center cursor-pointer" onClick={() => setIsOpen(false)}>Panneau Admin</span></Link>
                  <button onClick={() => { logout(); setIsOpen(false); }}
                    className="w-full px-4 py-2 text-white bg-[#CE1126] hover:bg-[#A00D1A] rounded-lg transition-colors text-sm">
                    Déconnexion Admin
                  </button>
                </>
              ) : !member ? (
                <Link href="/admin/login">
                  <span className="block px-4 py-2 text-white bg-[#CE1126] rounded-lg text-center text-sm cursor-pointer" onClick={() => setIsOpen(false)}>
                    Connexion Admin
                  </span>
                </Link>
              ) : null}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
