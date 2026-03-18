import { Globe, Utensils, Music, BookOpen } from 'lucide-react';
import { trpc } from '@/lib/trpc';

export default function Culture() {
  const { data: settings } = trpc.settings.getAll.useQuery();
  const s = (key: string, fallback: string) => {
    if (!settings) return fallback;
    const found = (settings as any[]).find((x: any) => x.key === key);
    return found?.value || fallback;
  };

  const culturalAspects = [
    {
      icon: <Music size={40} className="text-[#CE1126]" />,
      title: 'Musique & Danse',
      description: 'Le Burkina Faso est connu pour sa riche tradition musicale avec des genres comme le balafon, la kora et les danses traditionnelles du Mossi.'
    },
    {
      icon: <Utensils size={40} className="text-[#007A5E]" />,
      title: 'Gastronomie',
      description: 'Découvrez les saveurs authentiques de la cuisine burkinabè : le riz gras, le tô, les brochettes et autres délices culinaires.'
    },
    {
      icon: <BookOpen size={40} className="text-[#FCD116]" />,
      title: 'Traditions & Coutumes',
      description: 'Explorez les traditions burkinabè, les valeurs de respect, d\'hospitalité et de solidarité qui caractérisent notre peuple.'
    },
    {
      icon: <Globe size={40} className="text-[#CE1126]" />,
      title: 'Histoire & Patrimoine',
      description: 'Apprenez l\'histoire riche du Burkina Faso, de ses royaumes anciens à son indépendance et son développement moderne.'
    },
  ];

  const integrationTips = [
    {
      title: 'Avant votre Arrivée',
      items: [
        'Préparez vos documents administratifs (passeport, visa, etc.)',
        'Renseignez-vous sur le climat et la culture sénégalaise',
        'Contactez d\'autres membres de la communauté pour des conseils',
        'Organisez votre transport et votre logement',
      ]
    },
    {
      title: 'À Votre Arrivée',
      items: [
        'Assistez à la réunion d\'intégration de la communauté',
        'Inscrivez-vous auprès du CESAG',
        'Explorez le campus et la ville de Dakar',
        'Établissez des liens avec d\'autres étudiants',
      ]
    },
    {
      title: 'Pendant Vos Études',
      items: [
        'Participez aux événements de la communauté',
        'Engagez-vous dans les activités académiques',
        'Explorez Dakar et ses attractions',
        'Maintenez le contact avec votre famille au Burkina',
      ]
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#CE1126] to-[#007A5E] text-white py-16 md:py-24">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            {s('culture_hero_title', 'Culture & Intégration')}
          </h1>
          <p className="text-lg md:text-xl opacity-95 max-w-2xl">
            {s('culture_hero_subtitle', 'Découvrez la richesse de la culture burkinabè et les conseils pour une intégration réussie au CESAG.')}
          </p>
        </div>
      </section>

      {/* Cultural Aspects */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Notre Patrimoine Culturel</h2>
            <div className="accent-line mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {culturalAspects.map((aspect, index) => (
              <div key={index} className="card-elevated p-8">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">{aspect.icon}</div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2 text-gray-900">{aspect.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{aspect.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Burkina Faso Facts */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container">
          <h2 className="section-title text-center">Le Burkina Faso en Chiffres</h2>
          <div className="accent-line mx-auto mb-8"></div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            <div className="card-elevated p-6 text-center">
              <div className="text-3xl font-bold text-[#CE1126] mb-2">22M+</div>
              <p className="text-gray-600 text-sm">Population</p>
            </div>
            <div className="card-elevated p-6 text-center">
              <div className="text-3xl font-bold text-[#007A5E] mb-2">60+</div>
              <p className="text-gray-600 text-sm">Groupes Ethniques</p>
            </div>
            <div className="card-elevated p-6 text-center">
              <div className="text-3xl font-bold text-[#FCD116] mb-2">1960</div>
              <p className="text-gray-600 text-sm">Indépendance</p>
            </div>
            <div className="card-elevated p-6 text-center">
              <div className="text-3xl font-bold text-[#CE1126] mb-2">274K</div>
              <p className="text-gray-600 text-sm">Superficie (km²)</p>
            </div>
          </div>
        </div>
      </section>

      {/* Integration Guide */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Guide d'Intégration pour Nouveaux Étudiants</h2>
            <div className="accent-line mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {integrationTips.map((section, index) => (
              <div key={index} className="card-elevated p-6">
                <h3 className="text-xl font-bold mb-6 text-[#CE1126] text-center">{section.title}</h3>
                <ul className="space-y-4">
                  {section.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#007A5E] text-white flex items-center justify-center text-xs font-bold">
                        {itemIndex + 1}
                      </div>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Practical Information */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container">
          <h2 className="section-title">Conseils Pratiques pour Vivre à Dakar</h2>
          <div className="accent-line mb-8"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="card-elevated p-6">
              <h3 className="text-lg font-bold mb-4 text-[#CE1126]">Transport</h3>
              <ul className="space-y-3 text-gray-700">
                <li>• Les taxis jaunes sont le moyen de transport principal</li>
                <li>• Les bus (Ndiaga Ndiaye) sont économiques et populaires</li>
                <li>• Négociez les tarifs avant de monter dans un taxi</li>
                <li>• Utilisez les applications de transport (Uber, Bolt)</li>
              </ul>
            </div>

            <div className="card-elevated p-6">
              <h3 className="text-lg font-bold mb-4 text-[#CE1126]">Santé & Sécurité</h3>
              <ul className="space-y-3 text-gray-700">
                <li>• Consultez un médecin avant votre départ</li>
                <li>• Souscrivez une assurance maladie internationale</li>
                <li>• Restez vigilant dans les zones touristiques</li>
                <li>• Gardez vos documents importants en sécurité</li>
              </ul>
            </div>

            <div className="card-elevated p-6">
              <h3 className="text-lg font-bold mb-4 text-[#CE1126]">Finances</h3>
              <ul className="space-y-3 text-gray-700">
                <li>• Ouvrez un compte bancaire au Sénégal</li>
                <li>• Utilisez les distributeurs automatiques (DAB)</li>
                <li>• Gardez de l'argent liquide pour les petits achats</li>
                <li>• Informez votre banque de votre voyage</li>
              </ul>
            </div>

            <div className="card-elevated p-6">
              <h3 className="text-lg font-bold mb-4 text-[#CE1126]">Communication</h3>
              <ul className="space-y-3 text-gray-700">
                <li>• Achetez une carte SIM locale (Orange, Tigo, Sonatel)</li>
                <li>• L'internet haut débit est disponible partout</li>
                <li>• Utilisez WhatsApp et les réseaux sociaux</li>
                <li>• Restez en contact avec votre famille</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Cultural Events */}
      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="section-title">Événements Culturels Importants</h2>
          <div className="accent-line mb-8"></div>

          <div className="space-y-6">
            <div className="card-elevated p-6 border-l-4 border-[#CE1126]">
              <h3 className="text-lg font-bold mb-2 text-gray-900">Fête de l'Indépendance (5 Août)</h3>
              <p className="text-gray-600">Célébration de l'indépendance du Burkina Faso avec des événements culturels, des défilés et des festivités.</p>
            </div>

            <div className="card-elevated p-6 border-l-4 border-[#007A5E]">
              <h3 className="text-lg font-bold mb-2 text-gray-900">Fête de la Moisson</h3>
              <p className="text-gray-600">Célébration traditionnelle marquant la fin de la saison des récoltes avec des danses et des festivités.</p>
            </div>

            <div className="card-elevated p-6 border-l-4 border-[#FCD116]">
              <h3 className="text-lg font-bold mb-2 text-gray-900">Festival Panafricain du Cinéma</h3>
              <p className="text-gray-600">Événement cinématographique majeur en Afrique de l'Ouest célébrant le cinéma africain.</p>
            </div>

            <div className="card-elevated p-6 border-l-4 border-[#CE1126]">
              <h3 className="text-lg font-bold mb-2 text-gray-900">Fêtes Religieuses</h3>
              <p className="text-gray-600">Tabaski (Aïd el-Adha) et Korité (Aïd el-Fitr) sont des occasions importantes de célébration et de partage.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-[#007A5E] text-white py-16">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Prêt à Rejoindre Notre Communauté ?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Découvrez comment nous pouvons vous aider à intégrer le CESAG et à vivre une expérience inoubliable.
          </p>
          <a href="/members" className="inline-block px-8 py-3 bg-white text-[#007A5E] font-bold rounded-lg hover:bg-gray-100 transition-colors">
            Rejoindre Maintenant
          </a>
        </div>
      </section>
    </div>
  );
}
