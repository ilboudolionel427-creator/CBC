import { Link } from 'wouter';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#CE1126] to-[#007A5E] text-white">
      <div className="container text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-bold mb-4">404</h1>
          <p className="text-4xl font-bold mb-4">Page Non Trouvée</p>
          <p className="text-xl opacity-90 mb-8 max-w-md mx-auto">
            Désolé, la page que vous recherchez n'existe pas ou a été déplacée.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/">
            <a className="inline-flex items-center gap-2 px-8 py-3 bg-white text-[#CE1126] font-bold rounded-lg hover:bg-gray-100 transition-colors">
              <Home size={20} />
              Retour à l'Accueil
            </a>
          </Link>

          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 px-8 py-3 bg-white bg-opacity-20 text-white font-bold rounded-lg hover:bg-opacity-30 transition-colors border border-white"
          >
            <ArrowLeft size={20} />
            Retour Précédent
          </button>
        </div>

        <div className="mt-16 text-center opacity-75">
          <p className="text-sm">
            Si vous pensez que c'est une erreur, veuillez nous contacter.
          </p>
        </div>
      </div>
    </div>
  );
}
