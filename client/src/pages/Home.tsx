import { Link } from 'wouter';
import { Calendar, Users, Newspaper, MapPin } from 'lucide-react';
import { trpc } from '@/lib/trpc';

export default function Home() {
  const { data: upcomingEvents } = trpc.events.upcoming.useQuery({ limit: 3 });
  const { data: announcements } = trpc.announcements.latest.useQuery({ limit: 3 });
  const { data: settings } = trpc.settings.getAll.useQuery();

  // Helper to get a setting value with fallback
  const s = (key: string, fallback: string) => {
    if (!settings) return fallback;
    const found = (settings as any[]).find((x: any) => x.key === key);
    return found?.value || fallback;
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-burkinabe text-white py-20 md:py-32">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              {s('home_hero_title', 'Bienvenue à la Communauté Burkinabè du CESAG')}
            </h1>
            <p className="text-lg md:text-xl mb-8 opacity-95">
              {s('home_hero_subtitle', "Ensemble, nous fédérons, intégrons et valorisons la communauté burkinabè au sein du CESAG. Un espace de solidarité, d'entraide et d'excellence académique.")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/members">
                <a className="btn-primary">Rejoindre la Communauté</a>
              </Link>
              <Link href="/about">
                <a className="btn-secondary">En Savoir Plus</a>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-12 bg-gray-50">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-[#CE1126] mb-2">{s('home_stat_members', '500+')}</div>
              <p className="text-gray-600">Membres Actifs</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#007A5E] mb-2">{s('home_stat_events', '50+')}</div>
              <p className="text-gray-600">Événements par An</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#FCD116] mb-2">{s('home_stat_partners', '10+')}</div>
              <p className="text-gray-600">Partenaires</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#CE1126] mb-2">{s('home_stat_years', '15')}</div>
              <p className="text-gray-600">Ans d'Existence</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="section-title">{s('home_about_title', 'Qui Sommes-Nous ?')}</h2>
              <div className="accent-line mb-6"></div>
              <p className="text-gray-700 mb-6 leading-relaxed">
                {s('home_about_text', "La Communauté Burkinabè du Sénégal au CESAG est une association d'étudiants et d'anciens étudiants burkinabè engagés dans la promotion de la solidarité, de l'entraide et de l'excellence académique.")}
              </p>
              <Link href="/about">
                <a className="btn-primary">Découvrir Notre Histoire</a>
              </Link>
            </div>
            <div className="bg-gradient-to-br from-[#CE1126] to-[#007A5E] rounded-lg h-80 flex items-center justify-center text-white text-center p-8">
              <div>
                <div className="text-6xl mb-4">🇧🇫</div>
                <p className="text-xl font-semibold">Fiers de nos Origines</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Prochains Événements</h2>
            <div className="accent-line mx-auto"></div>
          </div>

          {upcomingEvents && upcomingEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="card-elevated p-6">
                  {event.image && (
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-48 object-cover rounded-lg mb-4"
                    />
                  )}
                  <div className="flex items-center text-[#CE1126] mb-3">
                    <Calendar size={18} className="mr-2" />
                    <span className="text-sm font-semibold">
                      {new Date(event.startDate).toLocaleDateString('fr-FR')}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900">{event.title}</h3>
                  {event.location && (
                    <div className="flex items-center text-gray-600 mb-4">
                      <MapPin size={16} className="mr-2" />
                      <span className="text-sm">{event.location}</span>
                    </div>
                  )}
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{event.description}</p>
                  <Link href="/events">
                    <span className="text-[#CE1126] font-semibold hover:text-[#A00D1A] transition-colors cursor-pointer inline-block">
                      Voir les détails →
                    </span>
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600">Aucun événement prévu pour le moment.</p>
            </div>
          )}

          <div className="text-center">
            <Link href="/events">
              <a className="btn-primary">Voir Tous les Événements</a>
            </Link>
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Dernières Actualités</h2>
            <div className="accent-line mx-auto"></div>
          </div>

          {announcements && announcements.length > 0 ? (
            <div className="space-y-6 mb-8">
              {announcements.map((announcement) => (
                <div key={announcement.id} className="card-elevated p-6 flex gap-6">
                  {announcement.image && (
                    <img
                      src={announcement.image}
                      alt={announcement.title}
                      className="w-32 h-32 object-cover rounded-lg flex-shrink-0 hidden sm:block"
                    />
                  )}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="inline-block px-3 py-1 bg-[#CE1126] text-white text-xs font-semibold rounded-full">
                        {announcement.category}
                      </span>
                      <span className="text-sm text-gray-500">
                        {new Date(announcement.publishedAt || announcement.createdAt).toLocaleDateString('fr-FR')}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-gray-900">{announcement.title}</h3>
                    <p className="text-gray-600 line-clamp-2">{announcement.content}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600">Aucune actualité pour le moment.</p>
            </div>
          )}

          <div className="text-center">
            <Link href="/announcements">
              <a className="btn-primary">Lire Toutes les Actualités</a>
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-[#007A5E] text-white py-16">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Rejoignez Notre Communauté</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Devenez membre et bénéficiez de nos services, événements et opportunités de réseautage.
          </p>
          <Link href="/members">
            <a className="inline-block px-8 py-3 bg-white text-[#007A5E] font-bold rounded-lg hover:bg-gray-100 transition-colors">
              S'Inscrire Maintenant
            </a>
          </Link>
        </div>
      </section>
    </div>
  );
}


  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-burkinabe text-white py-20 md:py-32">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Bienvenue à la Communauté Burkinabè du CESAG
            </h1>
            <p className="text-lg md:text-xl mb-8 opacity-95">
              Ensemble, nous fédérons, intégrons et valorisons la communauté burkinabè au sein du CESAG. Un espace de solidarité, d'entraide et d'excellence académique.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/members">
                <a className="btn-primary">Rejoindre la Communauté</a>
              </Link>
              <Link href="/about">
                <a className="btn-secondary">En Savoir Plus</a>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-12 bg-gray-50">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-[#CE1126] mb-2">500+</div>
              <p className="text-gray-600">Membres Actifs</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#007A5E] mb-2">50+</div>
              <p className="text-gray-600">Événements par An</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#FCD116] mb-2">10+</div>
              <p className="text-gray-600">Partenaires</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#CE1126] mb-2">15</div>
              <p className="text-gray-600">Ans d'Existence</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="section-title">Qui Sommes-Nous ?</h2>
              <div className="accent-line mb-6"></div>
              <p className="text-gray-700 mb-6 leading-relaxed">
                La Communauté Burkinabè du Sénégal au CESAG est une association d'étudiants et d'anciens étudiants burkinabè engagés dans la promotion de la solidarité, de l'entraide et de l'excellence académique.
              </p>
              <p className="text-gray-700 mb-8 leading-relaxed">
                Nous œuvrons pour l'intégration des nouveaux arrivants, la valorisation de notre culture et le renforcement des liens au sein de notre communauté.
              </p>
              <Link href="/about">
                <a className="btn-primary">Découvrir Notre Histoire</a>
              </Link>
            </div>
            <div className="bg-gradient-to-br from-[#CE1126] to-[#007A5E] rounded-lg h-80 flex items-center justify-center text-white text-center p-8">
              <div>
                <div className="text-6xl mb-4">🇧🇫</div>
                <p className="text-xl font-semibold">Fiers de nos Origines</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Prochains Événements</h2>
            <div className="accent-line mx-auto"></div>
          </div>

          {upcomingEvents && upcomingEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="card-elevated p-6">
                  {event.image && (
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-48 object-cover rounded-lg mb-4"
                    />
                  )}
                  <div className="flex items-center text-[#CE1126] mb-3">
                    <Calendar size={18} className="mr-2" />
                    <span className="text-sm font-semibold">
                      {new Date(event.startDate).toLocaleDateString('fr-FR')}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900">{event.title}</h3>
                  {event.location && (
                    <div className="flex items-center text-gray-600 mb-4">
                      <MapPin size={16} className="mr-2" />
                      <span className="text-sm">{event.location}</span>
                    </div>
                  )}
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{event.description}</p>
                  <Link href="/members">
                    <span className="text-[#CE1126] font-semibold hover:text-[#A00D1A] transition-colors cursor-pointer inline-block">
                      Voir les détails →
                    </span>
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600">Aucun événement prévu pour le moment.</p>
            </div>
          )}

          <div className="text-center">
            <Link href="/events">
              <a className="btn-primary">Voir Tous les Événements</a>
            </Link>
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Dernières Actualités</h2>
            <div className="accent-line mx-auto"></div>
          </div>

          {announcements && announcements.length > 0 ? (
            <div className="space-y-6 mb-8">
              {announcements.map((announcement) => (
                <div key={announcement.id} className="card-elevated p-6 flex gap-6">
                  {announcement.image && (
                    <img
                      src={announcement.image}
                      alt={announcement.title}
                      className="w-32 h-32 object-cover rounded-lg flex-shrink-0 hidden sm:block"
                    />
                  )}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="inline-block px-3 py-1 bg-[#CE1126] text-white text-xs font-semibold rounded-full">
                        {announcement.category}
                      </span>
                      <span className="text-sm text-gray-500">
                        {new Date(announcement.publishedAt || announcement.createdAt).toLocaleDateString('fr-FR')}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-gray-900">{announcement.title}</h3>
                    <p className="text-gray-600 line-clamp-2">{announcement.content}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600">Aucune actualité pour le moment.</p>
            </div>
          )}

          <div className="text-center">
            <Link href="/announcements">
              <a className="btn-primary">Lire Toutes les Actualités</a>
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-[#007A5E] text-white py-16">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Rejoignez Notre Communauté</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Devenez membre et bénéficiez de nos services, événements et opportunités de réseautage.
          </p>
          <Link href="/members">
            <a className="inline-block px-8 py-3 bg-white text-[#007A5E] font-bold rounded-lg hover:bg-gray-100 transition-colors">
              S'Inscrire Maintenant
            </a>
          </Link>
        </div>
      </section>
    </div>
  );
}
