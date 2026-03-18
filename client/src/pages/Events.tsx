import { useState } from 'react';
import { Calendar, MapPin, Users, Filter } from 'lucide-react';
import { trpc } from '@/lib/trpc';

// Calendrier des activités CBC 2025-2026 (bureau BÂ'YIRI)
const DEFAULT_ACTIVITIES = [
  {
    id: -1,
    title: 'Rupture collective de jeûne (Carême / Ramadan)',
    description: 'Solidarité spirituelle et moments de partage autour du jeûne.',
    category: 'social',
    startDate: new Date('2026-03-14T19:00:00'),
    location: 'CESAG, Dakar',
    organizer: 'Bureau BÂ\'YIRI',
    status: 'upcoming',
    attendeeCount: 0,
    maxAttendees: null,
    image: null,
  },
  {
    id: -2,
    title: 'Concours Master Chef',
    description: 'Compétition culinaire thématique : créativité et saveurs burkinabè à l\'honneur !',
    category: 'cultural',
    startDate: new Date('2026-04-11T14:00:00'),
    location: 'CESAG, Dakar',
    organizer: 'Bureau BÂ\'YIRI',
    status: 'upcoming',
    attendeeCount: 0,
    maxAttendees: null,
    image: null,
  },
  {
    id: -3,
    title: 'Sortie Détente — Parc Urbain de Hann',
    description: 'Pique-nique, activités en plein air et cohésion entre membres de la communauté.',
    category: 'social',
    startDate: new Date('2026-04-25T09:00:00'),
    location: 'Parc Urbain de Hann, Dakar',
    organizer: 'Bureau BÂ\'YIRI',
    status: 'upcoming',
    attendeeCount: 0,
    maxAttendees: null,
    image: null,
  },
  {
    id: -4,
    title: 'Match de Gala — Alumni vs Étudiants',
    description: 'Rencontre sportive et conviviale entre les étudiants actuels et les anciens de la communauté.',
    category: 'sports',
    startDate: new Date('2026-05-09T15:00:00'),
    location: 'CESAG, Dakar',
    organizer: 'Bureau BÂ\'YIRI',
    status: 'upcoming',
    attendeeCount: 0,
    maxAttendees: null,
    image: null,
  },
  {
    id: -5,
    title: 'Journée de Simulation d\'Entretien & Coaching RH',
    description: 'Journée avec des professionnels RH : simulations d\'entretien, conseils et préparation à l\'insertion professionnelle.',
    category: 'academic',
    startDate: new Date('2026-05-01T09:00:00'),
    location: 'CESAG, Dakar',
    organizer: 'Bureau BÂ\'YIRI',
    status: 'upcoming',
    attendeeCount: 0,
    maxAttendees: null,
    image: null,
  },
  {
    id: -6,
    title: 'Formation en Prise de Parole en Public',
    description: 'Atelier pour développer l\'aisance, le leadership et l\'éloquence face à un auditoire.',
    category: 'academic',
    startDate: new Date('2026-05-30T09:00:00'),
    location: 'CESAG, Dakar',
    organizer: 'Bureau BÂ\'YIRI',
    status: 'upcoming',
    attendeeCount: 0,
    maxAttendees: null,
    image: null,
  },
  {
    id: -7,
    title: 'Assemblée Générale',
    description: 'Assemblée générale de la communauté : transparence, échanges et participation de tous les membres.',
    category: 'other',
    startDate: new Date('2026-05-23T17:00:00'),
    location: 'CESAG, Dakar',
    organizer: 'Bureau BÂ\'YIRI',
    status: 'upcoming',
    attendeeCount: 0,
    maxAttendees: null,
    image: null,
  },
  {
    id: -8,
    title: 'Soirée Chill',
    description: 'Moment de détente pour déstresser et tisser des liens entre membres de la CBC.',
    category: 'social',
    startDate: new Date('2026-06-06T20:00:00'),
    location: 'CESAG, Dakar',
    organizer: 'Bureau BÂ\'YIRI',
    status: 'upcoming',
    attendeeCount: 0,
    maxAttendees: null,
    image: null,
  },
  {
    id: -9,
    title: 'Journée d\'Intégration ASEMA',
    description: 'Présentation de la culture burkinabè à travers la danse, la poésie, la musique et l\'art.',
    category: 'cultural',
    startDate: new Date('2026-06-13T10:00:00'),
    location: 'CESAG, Dakar',
    organizer: 'Bureau BÂ\'YIRI',
    status: 'upcoming',
    attendeeCount: 0,
    maxAttendees: null,
    image: null,
  },
  {
    id: -10,
    title: 'Concours Miss / Mister CESAG',
    description: 'Participation avec nos représentants pour porter haut les couleurs du Burkina Faso au CESAG.',
    category: 'cultural',
    startDate: new Date('2026-06-13T14:00:00'),
    location: 'CESAG, Dakar',
    organizer: 'Bureau BÂ\'YIRI',
    status: 'upcoming',
    attendeeCount: 0,
    maxAttendees: null,
    image: null,
  },
  {
    id: -11,
    title: 'Projet X — Activité Intercommunautaire',
    description: 'Événement collaboratif avec une autre communauté du CESAG pour renforcer les liens interculturels.',
    category: 'social',
    startDate: new Date('2026-06-27T15:00:00'),
    location: 'CESAG, Dakar',
    organizer: 'Bureau BÂ\'YIRI',
    status: 'upcoming',
    attendeeCount: 0,
    maxAttendees: null,
    image: null,
  },
  {
    id: -12,
    title: 'Gala de Parrainage',
    description: 'Attribution d\'un parrain ou d\'une marraine à chaque étudiant pour développer le réseautage professionnel.',
    category: 'academic',
    startDate: new Date('2026-12-05T18:00:00'),
    location: 'CESAG, Dakar',
    organizer: 'Bureau BÂ\'YIRI',
    status: 'upcoming',
    attendeeCount: 0,
    maxAttendees: null,
    image: null,
  },
  {
    id: -13,
    title: 'Accueil des Nouveaux Étudiants',
    description: 'Orientation, soutien et parrainage informel pour les nouveaux membres burkinabè arrivant au CESAG.',
    category: 'social',
    startDate: new Date('2026-10-01T10:00:00'),
    location: 'CESAG, Dakar',
    organizer: 'Bureau BÂ\'YIRI',
    status: 'upcoming',
    attendeeCount: 0,
    maxAttendees: null,
    image: null,
  },
];

export default function Events() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const { data: dbEvents } = trpc.events.list.useQuery();

  // Utilise les données de la base si disponibles, sinon le calendrier par défaut
  const events = (dbEvents && dbEvents.length > 0) ? dbEvents : DEFAULT_ACTIVITIES;

  const categories = [
    { value: 'all', label: 'Tous les événements' },
    { value: 'cultural', label: 'Culturels' },
    { value: 'academic', label: 'Académiques' },
    { value: 'social', label: 'Sociaux' },
    { value: 'sports', label: 'Sports' },
    { value: 'other', label: 'Autres' },
  ];

  const filteredEvents = events?.filter((event: any) => 
    selectedCategory === 'all' || event.category === selectedCategory
  ) || [];

  const upcomingEvents = filteredEvents.filter((e: any) => 
    new Date(e.startDate) > new Date()
  );

  const pastEvents = filteredEvents.filter((e: any) => 
    new Date(e.startDate) <= new Date()
  );

  const EventCard = ({ event, isPast }: { event: any; isPast: boolean }) => (
    <div className="card-elevated overflow-hidden hover:shadow-2xl transition-shadow">
      {event.image && (
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-48 object-cover"
        />
      )}
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold text-white ${
            event.category === 'cultural' ? 'bg-[#CE1126]' :
            event.category === 'academic' ? 'bg-[#007A5E]' :
            event.category === 'social' ? 'bg-[#FCD116] text-gray-900' :
            event.category === 'sports' ? 'bg-orange-500' :
            'bg-gray-500'
          }`}>
            {event.category}
          </span>
          <span className={`text-xs font-semibold ${isPast ? 'text-gray-500' : 'text-[#CE1126]'}`}>
            {isPast ? 'Passé' : 'À venir'}
          </span>
        </div>

        <h3 className="text-xl font-bold mb-3 text-gray-900">{event.title}</h3>

        <div className="space-y-2 mb-4">
          <div className="flex items-center text-gray-600">
            <Calendar size={18} className="mr-2 text-[#CE1126]" />
            <span className="text-sm">
              {new Date(event.startDate).toLocaleDateString('fr-FR', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </span>
          </div>

          {event.location && (
            <div className="flex items-center text-gray-600">
              <MapPin size={18} className="mr-2 text-[#007A5E]" />
              <span className="text-sm">{event.location}</span>
            </div>
          )}

          {event.attendeeCount !== null && (
            <div className="flex items-center text-gray-600">
              <Users size={18} className="mr-2 text-[#FCD116]" />
              <span className="text-sm">
                {event.attendeeCount} participant{event.attendeeCount > 1 ? 's' : ''}
                {event.maxAttendees && ` / ${event.maxAttendees}`}
              </span>
            </div>
          )}
        </div>

        {event.description && (
          <p className="text-gray-600 text-sm mb-4 line-clamp-3">{event.description}</p>
        )}

        <button className="w-full py-2 px-4 bg-[#CE1126] text-white rounded-lg hover:bg-[#A00D1A] transition-colors font-semibold">
          {isPast ? 'Voir le compte-rendu' : 'Plus d\'infos'}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#CE1126] to-[#007A5E] text-white py-16 md:py-24">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Événements</h1>
          <p className="text-lg md:text-xl opacity-95 max-w-2xl">
            Découvrez tous les événements culturels, académiques et sociaux de la communauté.
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-gray-50 sticky top-20 z-40 shadow-sm">
        <div className="container">
          <div className="flex items-center gap-4 overflow-x-auto pb-2">
            <Filter size={20} className="text-[#CE1126] flex-shrink-0" />
            {categories.map(category => (
              <button
                key={category.value}
                onClick={() => setSelectedCategory(category.value)}
                className={`px-4 py-2 rounded-full font-semibold whitespace-nowrap transition-colors flex-shrink-0 ${
                  selectedCategory === category.value
                    ? 'bg-[#CE1126] text-white'
                    : 'bg-white text-gray-700 border border-gray-300 hover:border-[#CE1126]'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      {upcomingEvents.length > 0 && (
        <section className="py-16 md:py-24">
          <div className="container">
            <h2 className="section-title">Prochains Événements</h2>
            <div className="accent-line mb-8"></div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {upcomingEvents.map(event => (
                <EventCard key={event.id} event={event} isPast={false} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Past Events */}
      {pastEvents.length > 0 && (
        <section className="py-16 md:py-24 bg-gray-50">
          <div className="container">
            <h2 className="section-title">Événements Passés</h2>
            <div className="accent-line mb-8"></div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {pastEvents.map(event => (
                <EventCard key={event.id} event={event} isPast={true} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* No Events */}
      {filteredEvents.length === 0 && (
        <section className="py-16 md:py-24">
          <div className="container text-center">
            <p className="text-gray-600 text-lg">Aucun événement trouvé pour cette catégorie.</p>
          </div>
        </section>
      )}

      {/* Gallery Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="section-title">Galerie des Événements</h2>
          <div className="accent-line mb-8"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
              <div key={i} className="aspect-square bg-gradient-to-br from-[#CE1126] to-[#007A5E] rounded-lg flex items-center justify-center text-white text-4xl hover:shadow-lg transition-shadow cursor-pointer">
                📸
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-[#007A5E] text-white py-16">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Restez Informé</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Abonnez-vous à nos notifications pour ne manquer aucun événement.
          </p>
          <a href="/contact" className="inline-block px-8 py-3 bg-white text-[#007A5E] font-bold rounded-lg hover:bg-gray-100 transition-colors">
            S'Abonner
          </a>
        </div>
      </section>
    </div>
  );
}
