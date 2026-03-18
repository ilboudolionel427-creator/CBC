import { Mail, Phone } from 'lucide-react';
import { trpc } from '@/lib/trpc';

export default function Executive() {
  const { data: boardMembers } = trpc.executiveBoard.list.useQuery();

  const defaultMembers = [
    {
      id: 1,
      name: 'KHOGARABOUX-NION Orlane Geneviève',
      position: 'Présidente — Bureau BÂ\'YIRI',
      email: 'jeanilboudo@cesag.edu.sn',
      phone: '+221 78 539 77 78',
      bio: 'Étudiante en MCCA 1. Présidente du bureau BÂ\'YIRI, elle porte la vision "Nos racines, Notre force" pour consolider l\'unité et valoriser la fierté burkinabè au CESAG.',
      photo: null,
    },
    {
      id: 2,
      name: 'SIONE Prosper',
      position: 'Secrétaire Général',
      email: null,
      phone: null,
      bio: 'Étudiant en MCCA 1. En charge de la coordination administrative et du bon fonctionnement du bureau.',
      photo: null,
    },
    {
      id: 3,
      name: 'ZABRE Yasmine',
      position: 'Trésorière Générale',
      email: null,
      phone: null,
      bio: 'Étudiante en MSMD 2. Responsable de la gestion financière et du suivi des cotisations de la communauté.',
      photo: null,
    },
    {
      id: 4,
      name: 'DIANE Nassara Raicha',
      position: 'Trésorière Générale Adjointe',
      email: null,
      phone: null,
      bio: 'Étudiante en MDBFA 1. Appuie la trésorière générale dans la gestion des ressources financières.',
      photo: null,
    },
    {
      id: 5,
      name: 'SODRE Assana',
      position: 'Chargée aux Relations Extérieures',
      email: null,
      phone: null,
      bio: 'Étudiante en LPSG TBF 3. Développe les partenariats et représente la CBC auprès des autres communautés et institutions.',
      photo: null,
    },
    {
      id: 6,
      name: 'OUATTARA Aurelie',
      position: 'Chargée aux Relations Extérieures Adjointe',
      email: null,
      phone: null,
      bio: 'Étudiante en LG 1. Assiste dans le développement des relations avec les partenaires extérieurs.',
      photo: null,
    },
    {
      id: 7,
      name: 'OUEDRAOGO Liina Angela',
      position: 'Chargée à l\'Organisation',
      email: null,
      phone: null,
      bio: 'Étudiante en MCCA 1. Coordonne la logistique et l\'organisation des événements de la communauté.',
      photo: null,
    },
    {
      id: 8,
      name: 'YAMEOGO Jessica',
      position: 'Chargée Adjointe à l\'Organisation',
      email: null,
      phone: null,
      bio: 'Étudiante en LPTCF 3. Appuie l\'organisation des événements et activités de la CBC.',
      photo: null,
    },
    {
      id: 9,
      name: 'ILBOUDO Lionnel',
      position: 'Chargé Adjoint à l\'Organisation',
      email: null,
      phone: null,
      bio: 'Étudiant en MDBFA 1. Contribue à la planification et à la mise en œuvre des activités communautaires.',
      photo: null,
    },
    {
      id: 10,
      name: 'ZONGO Djamila',
      position: 'Chargée à la Communication',
      email: null,
      phone: null,
      bio: 'Étudiante en MCGF 1. Gère la communication interne et externe, ainsi que la présence sur les réseaux sociaux.',
      photo: null,
    },
    {
      id: 11,
      name: 'OUEDRAOGO Fadila',
      position: 'Chargée aux Relations Académiques',
      email: null,
      phone: null,
      bio: 'Étudiante en LCCA 2. Favorise les échanges académiques et le soutien entre les membres.',
      photo: null,
    },
    {
      id: 12,
      name: 'KABORE Palmire',
      position: 'Chargée au Sport et à la Culture',
      email: null,
      phone: null,
      bio: 'Étudiante en LPSCG CCA 3. Organise les activités sportives et valorise le patrimoine culturel burkinabè.',
      photo: null,
    },
  ];

  const members = boardMembers && boardMembers.length > 0 ? boardMembers : defaultMembers;

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#CE1126] to-[#007A5E] text-white py-16 md:py-24">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Bureau Exécutif</h1>
          <p className="text-lg md:text-xl opacity-95 max-w-2xl">
            Rencontrez les responsables de la Communauté Burkinabè du CESAG pour le mandat en cours.
          </p>
        </div>
      </section>

      {/* Board Members */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Bureau BÂ'YIRI — Mandat 2025-2026</h2>
            <p className="text-center text-gray-500 mb-2 italic">« Nos racines, Notre force »</p>
            <div className="accent-line mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {members.map((member) => (
              <div key={member.id} className="card-elevated overflow-hidden hover:shadow-2xl transition-shadow">
                {/* Member Photo */}
                <div className="w-full h-64 bg-gradient-to-br from-[#CE1126] to-[#007A5E] flex items-center justify-center text-white text-6xl">
                  {member.photo ? (
                    <img src={member.photo} alt={member.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="text-center">
                      <div className="mb-2">👤</div>
                    </div>
                  )}
                </div>

                {/* Member Info */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-[#CE1126] font-semibold mb-4">{member.position}</p>

                  {member.bio && (
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">{member.bio}</p>
                  )}

                  {/* Contact Info */}
                  <div className="space-y-3 pt-4 border-t border-gray-200">
                    {member.email && (
                      <a
                        href={`mailto:${member.email}`}
                        className="flex items-center gap-3 text-gray-700 hover:text-[#CE1126] transition-colors"
                      >
                        <Mail size={18} className="flex-shrink-0" />
                        <span className="text-sm break-all">{member.email}</span>
                      </a>
                    )}
                    {member.phone && (
                      <a
                        href={`tel:${member.phone}`}
                        className="flex items-center gap-3 text-gray-700 hover:text-[#CE1126] transition-colors"
                      >
                        <Phone size={18} className="flex-shrink-0" />
                        <span className="text-sm">{member.phone}</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <h2 className="section-title text-center">Nous Contacter</h2>
            <div className="accent-line mx-auto mb-8"></div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="card-elevated p-6 text-center">
                <Mail className="text-[#CE1126] mx-auto mb-4" size={32} />
                <h3 className="font-bold mb-2">Email Officiel</h3>
                <a href="mailto:cbs@cesag.sn" className="text-[#CE1126] hover:text-[#A00D1A] transition-colors">
                  cbs@cesag.sn
                </a>
              </div>

              <div className="card-elevated p-6 text-center">
                <Phone className="text-[#007A5E] mx-auto mb-4" size={32} />
                <h3 className="font-bold mb-2">Téléphone</h3>
                <a href="tel:+221771234567" className="text-[#007A5E] hover:text-[#005A47] transition-colors">
                  +221 77 123 45 67
                </a>
              </div>
            </div>

            <div className="mt-8 p-6 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-gray-700">
                <strong>Localisation:</strong> Bureau de la Communauté, Campus CESAG, Dakar, Sénégal
              </p>
              <p className="text-gray-700 mt-2">
                <strong>Horaires:</strong> Lundi - Vendredi, 9h00 - 17h00
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-[#CE1126] text-white py-16">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Intéressé par le Bénévolat ?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Rejoignez notre équipe et contribuez activement à la vie de la communauté.
          </p>
          <a href="/contact" className="inline-block px-8 py-3 bg-white text-[#CE1126] font-bold rounded-lg hover:bg-gray-100 transition-colors">
            Nous Contacter
          </a>
        </div>
      </section>
    </div>
  );
}
