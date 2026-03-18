import { Facebook, Instagram, Linkedin, MessageCircle } from 'lucide-react';
import { Link } from 'wouter';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-[#FCD116]">CBS-CESAG</h3>
            <p className="text-gray-400 text-sm">
              Communauté Burkinabè du Sénégal au CESAG - Fédérer, intégrer et valoriser la communauté burkinabè.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-[#FCD116]">Liens Rapides</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about"><span className="text-gray-400 hover:text-white transition-colors cursor-pointer inline-block">À propos</span></Link></li>
              <li><Link href="/members"><span className="text-gray-400 hover:text-white transition-colors cursor-pointer inline-block">Adhésion</span></Link></li>
              <li><Link href="/events"><span className="text-gray-400 hover:text-white transition-colors cursor-pointer inline-block">Événements</span></Link></li>
              <li><Link href="/announcements"><span className="text-gray-400 hover:text-white transition-colors cursor-pointer inline-block">Actualités</span></Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-[#FCD116]">Contact</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Email: <a href="mailto:cbs@cesag.sn" className="hover:text-white transition-colors inline">cbs@cesag.sn</a></li>
              <li>Tél: <a href="tel:+221771234567" className="hover:text-white transition-colors inline">+221 77 123 45 67</a></li>
              <li>Localisation: CESAG, Dakar</li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-[#FCD116]">Réseaux Sociaux</h3>
            <div className="flex space-x-4">
              <a href="https://wa.me/221771234567" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#25D366] transition-colors">
                <MessageCircle size={24} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#1877F2] transition-colors">
                <Facebook size={24} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#E4405F] transition-colors">
                <Instagram size={24} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#0A66C2] transition-colors">
                <Linkedin size={24} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
          <div className="border-t border-gray-700 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
              <p>&copy; {currentYear} Communauté Burkinabè du Sénégal au CESAG. Tous droits réservés.</p>
              <div className="flex space-x-6 mt-4 md:mt-0">
                <Link href="/"><span className="hover:text-white transition-colors cursor-pointer inline-block">Politique de confidentialité</span></Link>
                <Link href="/"><span className="hover:text-white transition-colors cursor-pointer inline-block">Conditions d'utilisation</span></Link>
              </div>
            </div>
          </div>
      </div>
    </footer>
  );
}
