import { useState } from 'react';
import { AlertCircle, BookOpen, Info, Zap } from 'lucide-react';
import { trpc } from '@/lib/trpc';

export default function Announcements() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const { data: announcements } = trpc.announcements.list.useQuery();

  const categories = [
    { value: 'all', label: 'Tous', icon: BookOpen },
    { value: 'official', label: 'Officiels', icon: AlertCircle },
    { value: 'practical', label: 'Pratiques', icon: Info },
    { value: 'urgent', label: 'Urgents', icon: Zap },
    { value: 'general', label: 'Généraux', icon: BookOpen },
  ];

  const filteredAnnouncements = announcements?.filter(a => 
    selectedCategory === 'all' || a.category === selectedCategory
  ) || [];

  const pinnedAnnouncements = filteredAnnouncements.filter(a => a.isPinned);
  const regularAnnouncements = filteredAnnouncements.filter(a => !a.isPinned);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'official':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'practical':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'urgent':
        return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'general':
        return 'bg-gray-100 text-gray-800 border-gray-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'official':
        return <AlertCircle size={20} />;
      case 'practical':
        return <Info size={20} />;
      case 'urgent':
        return <Zap size={20} />;
      default:
        return <BookOpen size={20} />;
    }
  };

  const AnnouncementCard = ({ announcement, isPinned }: { announcement: any; isPinned: boolean }) => (
    <div className={`card-elevated overflow-hidden hover:shadow-2xl transition-all ${isPinned ? 'border-2 border-[#CE1126]' : ''}`}>
      {announcement.image && (
        <img
          src={announcement.image}
          alt={announcement.title}
          className="w-full h-40 object-cover"
        />
      )}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold border ${getCategoryColor(announcement.category)}`}>
            {getCategoryIcon(announcement.category)}
            <span>{announcement.category}</span>
          </div>
          {isPinned && (
            <span className="text-[#CE1126] font-bold text-xs">📌 ÉPINGLÉ</span>
          )}
        </div>

        <h3 className="text-lg font-bold mb-2 text-gray-900 line-clamp-2">{announcement.title}</h3>

        <p className="text-gray-600 text-sm mb-4 line-clamp-3">{announcement.content}</p>

        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>
            {new Date(announcement.publishedAt || announcement.createdAt).toLocaleDateString('fr-FR', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </span>
          {announcement.author && (
            <span>Par {announcement.author}</span>
          )}
        </div>

        <button className="w-full mt-4 py-2 px-4 bg-[#CE1126] text-white rounded-lg hover:bg-[#A00D1A] transition-colors font-semibold text-sm">
          Lire la suite
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#CE1126] to-[#007A5E] text-white py-16 md:py-24">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Actualités & Annonces</h1>
          <p className="text-lg md:text-xl opacity-95 max-w-2xl">
            Restez informé des dernières nouvelles, communiqués officiels et informations pratiques.
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-gray-50 sticky top-20 z-40 shadow-sm">
        <div className="container">
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {categories.map(category => {
              const Icon = category.icon;
              return (
                <button
                  key={category.value}
                  onClick={() => setSelectedCategory(category.value)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full font-semibold whitespace-nowrap transition-colors flex-shrink-0 ${
                    selectedCategory === category.value
                      ? 'bg-[#CE1126] text-white'
                      : 'bg-white text-gray-700 border border-gray-300 hover:border-[#CE1126]'
                  }`}
                >
                  <Icon size={18} />
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pinned Announcements */}
      {pinnedAnnouncements.length > 0 && (
        <section className="py-8 bg-yellow-50 border-b-2 border-yellow-200">
          <div className="container">
            <h2 className="text-lg font-bold mb-6 flex items-center gap-2 text-yellow-900">
              <span className="text-2xl">📌</span> Annonces Importantes
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pinnedAnnouncements.map(announcement => (
                <AnnouncementCard key={announcement.id} announcement={announcement} isPinned={true} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Regular Announcements */}
      <section className="py-16 md:py-24">
        <div className="container">
          {pinnedAnnouncements.length > 0 && (
            <>
              <h2 className="section-title">Autres Actualités</h2>
              <div className="accent-line mb-8"></div>
            </>
          )}

          {regularAnnouncements.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {regularAnnouncements.map(announcement => (
                <AnnouncementCard key={announcement.id} announcement={announcement} isPinned={false} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">Aucune actualité trouvée pour cette catégorie.</p>
            </div>
          )}
        </div>
      </section>

      {/* Information Sections */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container">
          <h2 className="section-title">Informations Pratiques</h2>
          <div className="accent-line mb-8"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="card-elevated p-6">
              <h3 className="text-lg font-bold mb-4 text-[#CE1126]">Logement & Hébergement</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="text-[#007A5E] font-bold">•</span>
                  <span>Ressources pour trouver un logement à Dakar</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#007A5E] font-bold">•</span>
                  <span>Conseils pour les démarches administratives</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#007A5E] font-bold">•</span>
                  <span>Contacts des propriétaires recommandés</span>
                </li>
              </ul>
            </div>

            <div className="card-elevated p-6">
              <h3 className="text-lg font-bold mb-4 text-[#CE1126]">Démarches CESAG</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="text-[#007A5E] font-bold">•</span>
                  <span>Guide d'intégration au CESAG</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#007A5E] font-bold">•</span>
                  <span>Procédures administratives importantes</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#007A5E] font-bold">•</span>
                  <span>Ressources académiques et services</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-[#CE1126] text-white py-16">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Restez Connecté</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Abonnez-vous à notre newsletter pour recevoir les dernières actualités directement dans votre boîte mail.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Votre email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none"
            />
            <button className="px-6 py-3 bg-white text-[#CE1126] font-bold rounded-lg hover:bg-gray-100 transition-colors">
              S'abonner
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
