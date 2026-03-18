import { CheckCircle } from 'lucide-react';
import { trpc } from '@/lib/trpc';

export default function About() {
  const { data: settings } = trpc.settings.getAll.useQuery();
  const s = (key: string, fallback: string) => {
    if (!settings) return fallback;
    const found = (settings as any[]).find((x: any) => x.key === key);
    return found?.value || fallback;
  };

  const values = [
    {
      title: 'Solidarité',
      description: 'Nous nous entraidons et nous soutenons mutuellement dans nos parcours académiques et personnels.'
    },
    {
      title: 'Intégrité',
      description: 'Nous agissons avec honnêteté et transparence dans toutes nos initiatives et décisions.'
    },
    {
      title: 'Excellence',
      description: 'Nous aspirons à l\'excellence académique et personnelle pour chacun de nos membres.'
    },
    {
      title: 'Inclusivité',
      description: 'Nous accueillons tous les burkinabè avec respect et sans discrimination.'
    },
    {
      title: 'Respect Culturel',
      description: 'Nous valorisons et promouvons notre riche héritage culturel burkinabè.'
    },
    {
      title: 'Engagement',
      description: 'Nous nous engageons activement dans la vie du CESAG et de la communauté.'
    },
  ];

  const objectives = [
    'Fédérer tous les étudiants et anciens étudiants burkinabè du CESAG',
    'Faciliter l\'intégration des nouveaux arrivants burkinabè',
    'Promouvoir la solidarité et l\'entraide au sein de la communauté',
    'Valoriser la culture et les traditions burkinabè',
    'Soutenir l\'excellence académique de nos membres',
    'Renforcer les liens entre le CESAG et le Burkina Faso',
    'Créer des opportunités de réseautage et de développement professionnel',
    'Organiser des événements culturels, académiques et sociaux',
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#CE1126] to-[#007A5E] text-white py-16 md:py-24">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            {s('about_hero_title', 'À Propos de Nous')}
          </h1>
          <p className="text-lg md:text-xl opacity-95 max-w-2xl">
            {s('about_hero_subtitle', "Découvrez l'histoire, la mission et les valeurs de la Communauté Burkinabè du Sénégal au CESAG.")}
          </p>
        </div>
      </section>

      {/* History Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="section-title">{s('about_history_title', 'Notre Histoire')}</h2>
            <div className="accent-line mb-8"></div>

            <div className="space-y-6 text-gray-700 leading-relaxed">
              {s('about_history_text', "La Communauté Burkinabè du Sénégal au CESAG a été fondée il y a plus de 15 ans par un groupe d'étudiants burkinabè déterminés à créer un espace d'accueil, de solidarité et d'entraide au sein du CESAG.\n\nDepuis sa création, la communauté a grandi pour devenir une force importante au sein de l'institution, avec plus de 500 membres actifs et des centaines d'anciens qui ont contribué au succès de l'organisation.\n\nAujourd'hui, la Communauté Burkinabè du CESAG reste un pilier de la vie étudiante, un symbole de fierté burkinabè et un exemple de ce que peut accomplir une communauté unie autour de valeurs communes.")
                .split('\n\n').filter(Boolean).map((para: string, i: number) => (
                  <p key={i}>{para}</p>
                ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold mb-4 text-[#CE1126]">Notre Mission</h2>
              <div className="accent-line mb-6"></div>
              <p className="text-gray-700 leading-relaxed">
                {s('about_mission_text', "Fédérer, intégrer et valoriser la communauté burkinabè du Sénégal au CESAG en promouvant la solidarité, l'entraide, l'excellence académique et la préservation de notre identité culturelle.")}
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4 text-[#007A5E]">Notre Vision</h2>
              <div className="accent-line mb-6"></div>
              <p className="text-gray-700 leading-relaxed">
                {s('about_vision_text', "Être une communauté respectée, organisée et unie, reconnue comme un modèle d'excellence et de solidarité au sein du CESAG et au-delà.")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Nos Valeurs</h2>
            <div className="accent-line mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="card-elevated p-6">
                <div className="flex items-start gap-4">
                  <CheckCircle className="text-[#CE1126] flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="text-lg font-bold mb-2 text-gray-900">{value.title}</h3>
                    <p className="text-gray-600">{value.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Objectives */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Nos Objectifs</h2>
            <div className="accent-line mx-auto"></div>
          </div>

          <div className="max-w-3xl mx-auto">
            <ul className="space-y-4">
              {objectives.map((objective, index) => (
                <li key={index} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#CE1126] text-white flex items-center justify-center font-bold text-sm">
                    {index + 1}
                  </div>
                  <span className="text-gray-700 pt-1">{objective}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-[#007A5E] text-white py-16">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Rejoignez Notre Communauté</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Partagez nos valeurs et contribuez à la réussite collective de la communauté burkinabè au CESAG.
          </p>
          <a href="/members" className="inline-block px-8 py-3 bg-white text-[#007A5E] font-bold rounded-lg hover:bg-gray-100 transition-colors">
            Devenir Membre
          </a>
        </div>
      </section>
    </div>
  );
}
