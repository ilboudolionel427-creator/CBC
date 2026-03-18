import React, { useState, useEffect } from 'react';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';
import { Save, Home, Info, Globe, Star } from 'lucide-react';

type PageKey = 'home' | 'about' | 'culture' | 'contact';

interface PageField {
  key: string;
  label: string;
  type: 'text' | 'textarea';
  placeholder?: string;
}

const PAGE_FIELDS: Record<PageKey, { title: string; icon: React.ReactNode; fields: PageField[] }> = {
  home: {
    title: 'Page d\'Accueil',
    icon: <Home size={20} />,
    fields: [
      { key: 'home_hero_title', label: 'Titre principal (Hero)', type: 'textarea', placeholder: 'Bienvenue à la Communauté Burkinabè du CESAG' },
      { key: 'home_hero_subtitle', label: 'Sous-titre (Hero)', type: 'textarea', placeholder: 'Ensemble, nous fédérons, intégrons et valorisons...' },
      { key: 'home_stat_members', label: 'Stat : Membres Actifs', type: 'text', placeholder: '500+' },
      { key: 'home_stat_events', label: 'Stat : Événements par An', type: 'text', placeholder: '50+' },
      { key: 'home_stat_partners', label: 'Stat : Partenaires', type: 'text', placeholder: '10+' },
      { key: 'home_stat_years', label: 'Stat : Ans d\'Existence', type: 'text', placeholder: '15' },
      { key: 'home_about_title', label: 'Section À Propos — Titre', type: 'text', placeholder: 'Qui Sommes-Nous ?' },
      { key: 'home_about_text', label: 'Section À Propos — Texte', type: 'textarea', placeholder: 'La Communauté Burkinabè du CESAG est une association...' },
    ],
  },
  about: {
    title: 'Page À Propos',
    icon: <Info size={20} />,
    fields: [
      { key: 'about_hero_title', label: 'Titre de la page', type: 'text', placeholder: 'À Propos de Nous' },
      { key: 'about_hero_subtitle', label: 'Sous-titre de la page', type: 'textarea', placeholder: 'Découvrez l\'histoire, la mission et les valeurs...' },
      { key: 'about_history_title', label: 'Titre section Histoire', type: 'text', placeholder: 'Notre Histoire' },
      { key: 'about_history_text', label: 'Texte de l\'Histoire', type: 'textarea', placeholder: 'La Communauté Burkinabè du CESAG a été fondée...' },
      { key: 'about_mission_text', label: 'Mission', type: 'textarea', placeholder: 'Notre mission est de fédérer...' },
      { key: 'about_vision_text', label: 'Vision', type: 'textarea', placeholder: 'Nous visons à devenir...' },
    ],
  },
  culture: {
    title: 'Page Culture & Intégration',
    icon: <Globe size={20} />,
    fields: [
      { key: 'culture_hero_title', label: 'Titre de la page', type: 'text', placeholder: 'Culture & Intégration' },
      { key: 'culture_hero_subtitle', label: 'Sous-titre', type: 'textarea', placeholder: 'Découvrez la richesse culturelle du Burkina Faso...' },
      { key: 'culture_intro_text', label: 'Texte d\'introduction', type: 'textarea', placeholder: 'Le Burkina Faso, Pays des Hommes Intègres...' },
      { key: 'culture_integration_intro', label: 'Introduction du guide d\'intégration', type: 'textarea', placeholder: 'Bienvenue au Sénégal ! Voici quelques conseils...' },
    ],
  },
  contact: {
    title: 'Page Contact',
    icon: <Star size={20} />,
    fields: [
      { key: 'contact_hero_title', label: 'Titre de la page', type: 'text', placeholder: 'Contactez-Nous' },
      { key: 'contact_hero_subtitle', label: 'Sous-titre', type: 'textarea', placeholder: 'Nous sommes à votre écoute...' },
      { key: 'contact_address', label: 'Adresse', type: 'textarea', placeholder: 'CESAG, Boulevard du Général de Gaulle, Dakar, Sénégal' },
      { key: 'contact_schedule', label: 'Horaires d\'ouverture', type: 'text', placeholder: 'Lundi - Vendredi, 9h00 - 17h00' },
    ],
  },
};

export default function AdminPageContent() {
  const [activePage, setActivePage] = useState<PageKey>('home');
  const [values, setValues] = useState<Record<string, string>>({});
  const [loaded, setLoaded] = useState(false);

  const { data: settings } = trpc.settings.getAll.useQuery();
  const updateMutation = trpc.settings.update.useMutation({
    onSuccess: () => toast.success('Contenu enregistré !'),
    onError: (e) => toast.error('Erreur : ' + e.message),
  });

  useEffect(() => {
    if (settings && !loaded) {
      const initial: Record<string, string> = {};
      (settings as any[]).forEach((s: any) => {
        initial[s.key] = s.value || '';
      });
      setValues(initial);
      setLoaded(true);
    }
  }, [settings, loaded]);

  const handleChange = (key: string, val: string) => {
    setValues(prev => ({ ...prev, [key]: val }));
  };

  const handleSave = () => {
    const fields = PAGE_FIELDS[activePage].fields;
    fields.forEach(field => {
      if (values[field.key] !== undefined) {
        updateMutation.mutate({ key: field.key, value: values[field.key] });
      }
    });
  };

  const pageKeys = Object.keys(PAGE_FIELDS) as PageKey[];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-2 text-gray-900">Contenu des Pages Publiques</h2>
      <p className="text-gray-500 text-sm mb-6">Modifiez les textes affichés sur chaque page du site.</p>

      {/* Page tabs */}
      <div className="flex flex-wrap gap-2 mb-8 border-b border-gray-200 pb-4">
        {pageKeys.map((pk) => (
          <button
            key={pk}
            onClick={() => setActivePage(pk)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors text-sm ${
              activePage === pk
                ? 'bg-[#CE1126] text-white shadow'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {PAGE_FIELDS[pk].icon}
            {PAGE_FIELDS[pk].title}
          </button>
        ))}
      </div>

      {/* Fields */}
      <div className="space-y-6">
        {PAGE_FIELDS[activePage].fields.map((field) => (
          <div key={field.key}>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {field.label}
            </label>
            {field.type === 'textarea' ? (
              <textarea
                value={values[field.key] || ''}
                onChange={(e) => handleChange(field.key, e.target.value)}
                placeholder={field.placeholder}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126] focus:border-transparent text-sm resize-y"
              />
            ) : (
              <input
                type="text"
                value={values[field.key] || ''}
                onChange={(e) => handleChange(field.key, e.target.value)}
                placeholder={field.placeholder}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126] focus:border-transparent text-sm"
              />
            )}
            <p className="text-xs text-gray-400 mt-1">Clé : <code>{field.key}</code></p>
          </div>
        ))}
      </div>

      <div className="mt-8 flex justify-end">
        <button
          onClick={handleSave}
          disabled={updateMutation.isPending}
          className="flex items-center gap-2 px-6 py-3 bg-[#CE1126] text-white rounded-lg hover:bg-[#A00D1A] font-semibold disabled:opacity-50 transition-colors"
        >
          <Save size={18} />
          {updateMutation.isPending ? 'Enregistrement...' : 'Enregistrer les modifications'}
        </button>
      </div>
    </div>
  );
}
