import { Globe, Building2, Handshake } from 'lucide-react';
import { trpc } from '@/lib/trpc';

export default function Partners() {
  const { data: partners } = trpc.partners.list.useQuery();

  const defaultPartners = [
    {
      id: 1,
      name: 'CESAG',
      category: 'institution',
      description: 'Centre d\'Études Supérieures en Administration et Gestion - Notre institution d\'accueil.',
      logo: null,
      website: 'https://www.cesag.sn',
    },
    {
      id: 2,
      name: 'Association des Étudiants du CESAG',
      category: 'association',
      description: 'Organisation faîtière des étudiants du CESAG.',
      logo: null,
      website: null,
    },
    {
      id: 3,
      name: 'Communauté Ivoirienne du CESAG',
      category: 'association',
      description: 'Partenaire dans la promotion de la solidarité étudiante.',
      logo: null,
      website: null,
    },
    {
      id: 4,
      name: 'Ambassade du Burkina Faso au Sénégal',
      category: 'institution',
      description: 'Représentation diplomatique du Burkina Faso.',
      logo: null,
      website: null,
    },
  ];

  const partnerList = partners && partners.length > 0 ? partners : defaultPartners;

  const institutionPartners = partnerList.filter(p => p.category === 'institution');
  const associationPartners = partnerList.filter(p => p.category === 'association');
  const sponsorPartners = partnerList.filter(p => p.category === 'sponsor');

  const PartnerCard = ({ partner }: { partner: any }) => (
    <div className="card-elevated p-6 hover:shadow-2xl transition-shadow">
      {/* Logo Placeholder */}
      <div className="w-full h-32 bg-gradient-to-br from-[#CE1126] to-[#007A5E] rounded-lg flex items-center justify-center text-white text-4xl mb-4">
        {partner.logo ? (
          <img src={partner.logo} alt={partner.name} className="w-full h-full object-contain p-2" />
        ) : (
          <Building2 size={48} />
        )}
      </div>

      <h3 className="text-lg font-bold mb-2 text-gray-900">{partner.name}</h3>

      {partner.description && (
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">{partner.description}</p>
      )}

      {partner.website && (
        <a
          href={partner.website}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-[#CE1126] hover:text-[#A00D1A] font-semibold text-sm transition-colors"
        >
          <Globe size={16} />
          Visiter le site
        </a>
      )}
    </div>
  );

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#CE1126] to-[#007A5E] text-white py-16 md:py-24">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Nos Partenaires</h1>
          <p className="text-lg md:text-xl opacity-95 max-w-2xl">
            Découvrez les institutions, associations et sponsors qui soutiennent la Communauté Burkinabè du CESAG.
          </p>
        </div>
      </section>

      {/* Institutions */}
      {institutionPartners.length > 0 && (
        <section className="py-16 md:py-24">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Institutions Partenaires</h2>
              <div className="accent-line mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {institutionPartners.map(partner => (
                <PartnerCard key={partner.id} partner={partner} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Associations */}
      {associationPartners.length > 0 && (
        <section className={`py-16 md:py-24 ${institutionPartners.length > 0 ? 'bg-gray-50' : ''}`}>
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Associations Partenaires</h2>
              <div className="accent-line mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {associationPartners.map(partner => (
                <PartnerCard key={partner.id} partner={partner} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Sponsors */}
      {sponsorPartners.length > 0 && (
        <section className="py-16 md:py-24">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Sponsors</h2>
              <div className="accent-line mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {sponsorPartners.map(partner => (
                <PartnerCard key={partner.id} partner={partner} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Partnership Benefits */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container">
          <h2 className="section-title text-center">Avantages du Partenariat</h2>
          <div className="accent-line mx-auto mb-8"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="card-elevated p-6 text-center">
              <Handshake className="text-[#CE1126] mx-auto mb-4" size={40} />
              <h3 className="text-lg font-bold mb-2">Collaboration</h3>
              <p className="text-gray-600 text-sm">
                Travail conjoint pour promouvoir les objectifs communs et renforcer les liens.
              </p>
            </div>

            <div className="card-elevated p-6 text-center">
              <Building2 className="text-[#007A5E] mx-auto mb-4" size={40} />
              <h3 className="text-lg font-bold mb-2">Ressources</h3>
              <p className="text-gray-600 text-sm">
                Accès à des ressources, des services et des opportunités de développement.
              </p>
            </div>

            <div className="card-elevated p-6 text-center">
              <Globe className="text-[#FCD116] mx-auto mb-4" size={40} />
              <h3 className="text-lg font-bold mb-2">Visibilité</h3>
              <p className="text-gray-600 text-sm">
                Augmentation de la visibilité et du rayonnement des organisations partenaires.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Partnership Opportunities */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="section-title text-center">Devenir Partenaire</h2>
            <div className="accent-line mx-auto mb-8"></div>

            <div className="card-elevated p-8">
              <p className="text-gray-700 mb-6 leading-relaxed">
                Vous représentez une institution, une association ou une entreprise intéressée par un partenariat avec la Communauté Burkinabè du CESAG ? Nous serions ravis de collaborer avec vous.
              </p>

              <div className="space-y-4 mb-8">
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">Nos Domaines de Collaboration</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-3">
                      <span className="text-[#CE1126] font-bold">•</span>
                      <span>Événements culturels et académiques</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-[#CE1126] font-bold">•</span>
                      <span>Développement professionnel et mentorat</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-[#CE1126] font-bold">•</span>
                      <span>Échanges académiques et culturels</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-[#CE1126] font-bold">•</span>
                      <span>Initiatives de solidarité et d'entraide</span>
                    </li>
                  </ul>
                </div>
              </div>

              <p className="text-gray-700 mb-6">
                Pour discuter d'une opportunité de partenariat, veuillez nous contacter à l'adresse email ci-dessous.
              </p>

              <a
                href="/contact"
                className="inline-block px-8 py-3 bg-[#CE1126] text-white font-bold rounded-lg hover:bg-[#A00D1A] transition-colors"
              >
                Nous Contacter
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-[#CE1126] text-white py-16">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ensemble, Nous Sommes Plus Forts</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Rejoignez notre réseau de partenaires et contribuez au succès de la communauté.
          </p>
          <a href="/members" className="inline-block px-8 py-3 bg-white text-[#CE1126] font-bold rounded-lg hover:bg-gray-100 transition-colors">
            Rejoindre la Communauté
          </a>
        </div>
      </section>
    </div>
  );
}
