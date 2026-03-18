import { useState } from 'react';
import React from 'react';
import { useAuth } from '@/_core/hooks/useAuth';
import { useLocation } from 'wouter';
import { BarChart3, FileText, Calendar, Users, Building2, Image, Settings, Eye, EyeOff, Layout } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';
import AdminAnnouncements from '@/components/admin/AdminAnnouncements';
import AdminEvents from '@/components/admin/AdminEvents';
import AdminExecutive from '@/components/admin/AdminExecutive';
import AdminPartners from '@/components/admin/AdminPartners';
import AdminMembers from '@/components/admin/AdminMembers';
import AdminGallery from '@/components/admin/AdminGallery';
import AdminPageContent from '@/components/admin/AdminPageContent';

type AdminTab = 'dashboard' | 'announcements' | 'events' | 'executive' | 'partners' | 'members' | 'gallery' | 'pages' | 'settings';

export default function Admin() {
  const { user, loading } = useAuth();
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#CE1126] mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement...</p>
        </div>
      </div>
    );
  }

  if (!user || user.role !== 'admin') {
    setLocation("/admin/login");
    return null;
  }

  const tabs = [
    { id: 'dashboard' as AdminTab, label: 'Tableau de Bord', icon: BarChart3 },
    { id: 'announcements' as AdminTab, label: 'Annonces', icon: FileText },
    { id: 'events' as AdminTab, label: 'Événements', icon: Calendar },
    { id: 'executive' as AdminTab, label: 'Bureau Exécutif', icon: Users },
    { id: 'partners' as AdminTab, label: 'Partenaires', icon: Building2 },
    { id: 'members' as AdminTab, label: 'Membres', icon: Users },
    { id: 'gallery' as AdminTab, label: 'Galerie', icon: Image },
    { id: 'pages' as AdminTab, label: 'Contenu des Pages', icon: Layout },
    { id: 'settings' as AdminTab, label: 'Paramètres', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="container py-4">
          <h1 className="text-3xl font-bold text-gray-900">Panneau d'Administration</h1>
          <p className="text-gray-600 text-sm mt-1">Bienvenue, {user.name}</p>
        </div>
      </div>

      <div className="container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-4 sticky top-24">
              <nav className="space-y-2">
                {tabs.map(tab => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-left ${
                        activeTab === tab.id
                          ? 'bg-[#CE1126] text-white'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <Icon size={20} />
                      <span className="font-medium">{tab.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-sm p-6">
              {activeTab === 'dashboard' && <AdminDashboard />}
              {activeTab === 'announcements' && <AdminAnnouncements />}
              {activeTab === 'events' && <AdminEvents />}
              {activeTab === 'executive' && <AdminExecutive />}
              {activeTab === 'partners' && <AdminPartners />}
              {activeTab === 'members' && <AdminMembers />}
              {activeTab === 'gallery' && <AdminGallery />}
              {activeTab === 'pages' && <AdminPageContent />}
              {activeTab === 'settings' && <AdminSettings />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AdminDashboard() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-900">Tableau de Bord</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-gradient-to-br from-[#CE1126] to-[#A00D1A] text-white p-6 rounded-lg">
          <div className="text-3xl font-bold mb-2">500+</div>
          <p className="text-sm opacity-90">Membres Actifs</p>
        </div>
        <div className="bg-gradient-to-br from-[#007A5E] to-[#005A47] text-white p-6 rounded-lg">
          <div className="text-3xl font-bold mb-2">50+</div>
          <p className="text-sm opacity-90">Événements</p>
        </div>
        <div className="bg-gradient-to-br from-[#FCD116] to-[#E5B800] text-gray-900 p-6 rounded-lg">
          <div className="text-3xl font-bold mb-2">10+</div>
          <p className="text-sm opacity-90">Annonces</p>
        </div>
        <div className="bg-gradient-to-br from-gray-600 to-gray-800 text-white p-6 rounded-lg">
          <div className="text-3xl font-bold mb-2">15</div>
          <p className="text-sm opacity-90">Partenaires</p>
        </div>
      </div>

      <div className="bg-gray-50 p-6 rounded-lg">
        <h3 className="text-lg font-bold mb-4 text-gray-900">Actions Rapides</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-white border border-gray-200 rounded-lg hover:border-[#CE1126] hover:shadow-md transition-all text-left cursor-pointer">
            <div className="font-bold text-gray-900 mb-1">Nouvelle Annonce</div>
            <p className="text-sm text-gray-600">Ajouter une annonce importante</p>
          </div>
          <div className="p-4 bg-white border border-gray-200 rounded-lg hover:border-[#CE1126] hover:shadow-md transition-all text-left cursor-pointer">
            <div className="font-bold text-gray-900 mb-1">Nouvel Événement</div>
            <p className="text-sm text-gray-600">Créer un événement</p>
          </div>
          <div className="p-4 bg-white border border-gray-200 rounded-lg hover:border-[#CE1126] hover:shadow-md transition-all text-left cursor-pointer">
            <div className="font-bold text-gray-900 mb-1">Gérer les Membres</div>
            <p className="text-sm text-gray-600">Consulter les adhésions</p>
          </div>
          <div className="p-4 bg-white border border-gray-200 rounded-lg hover:border-[#CE1126] hover:shadow-md transition-all text-left cursor-pointer">
            <div className="font-bold text-gray-900 mb-1">Voir les Statistiques</div>
            <p className="text-sm text-gray-600">Analyser l'activité</p>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <h3 className="text-lg font-bold mb-4 text-gray-900">Activité Récente</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <div className="w-2 h-2 bg-[#CE1126] rounded-full"></div>
            <div className="flex-1">
              <p className="text-sm text-gray-900"><strong>Nouvelle inscription</strong> - Jean Dupont</p>
              <p className="text-xs text-gray-500">Il y a 2 heures</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <div className="w-2 h-2 bg-[#007A5E] rounded-full"></div>
            <div className="flex-1">
              <p className="text-sm text-gray-900"><strong>Événement créé</strong> - Soirée culturelle</p>
              <p className="text-xs text-gray-500">Il y a 4 heures</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <div className="w-2 h-2 bg-[#FCD116] rounded-full"></div>
            <div className="flex-1">
              <p className="text-sm text-gray-900"><strong>Annonce publiée</strong> - Informations importantes</p>
              <p className="text-xs text-gray-500">Il y a 6 heures</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


function AdminSettings() {
  const [siteName, setSiteName] = useState('');
  const [siteDescription, setSiteDescription] = useState('');
  const [officialEmail, setOfficialEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [siteLocation, setSiteLocation] = useState('');
  const [settingsLoaded, setSettingsLoaded] = useState(false);

  // Admin credentials state
  const [adminEmail, setAdminEmail] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);

  const { data: settings } = trpc.settings.getAll.useQuery();
  const { data: credInfo } = trpc.adminCredentials.hasCredentials.useQuery();

  React.useEffect(() => {
    if (settings && !settingsLoaded) {
      setSiteName((settings as any).site_name || 'Communauté Burkinabè du CESAG');
      setSiteDescription((settings as any).site_description || '');
      setOfficialEmail((settings as any).official_email || 'jeanilboudo@cesag.edu.sn');
      setPhone((settings as any).phone || '+221 78 539 77 78');
      setSiteLocation((settings as any).location || 'CESAG, Dakar');
      setSettingsLoaded(true);
    }
  }, [settings, settingsLoaded]);

  React.useEffect(() => {
    if (credInfo?.email) setAdminEmail(credInfo.email);
  }, [credInfo]);

  const updateMutation = trpc.settings.update.useMutation({
    onSuccess: () => toast.success('Paramètres enregistrés'),
    onError: (e) => toast.error('Erreur : ' + e.message),
  });

  const updateCredsMutation = trpc.adminCredentials.update.useMutation({
    onSuccess: (data) => {
      toast.success(`Identifiants admin mis à jour. Nouvel email : ${data.email}`);
      setCurrentPassword(''); setNewPassword(''); setConfirmNewPassword('');
    },
    onError: (e) => toast.error('Erreur : ' + e.message),
  });

  const handleSaveInfo = () => {
    updateMutation.mutate({ key: 'site_name', value: siteName });
    updateMutation.mutate({ key: 'site_description', value: siteDescription });
  };

  const handleSaveContacts = () => {
    updateMutation.mutate({ key: 'official_email', value: officialEmail });
    updateMutation.mutate({ key: 'phone', value: phone });
    updateMutation.mutate({ key: 'location', value: siteLocation });
  };

  const handleSaveCreds = () => {
    if (!adminEmail) { toast.error('L\'email est requis.'); return; }
    if (newPassword.length < 8) { toast.error('Le mot de passe doit comporter au moins 8 caractères.'); return; }
    if (newPassword !== confirmNewPassword) { toast.error('Les mots de passe ne correspondent pas.'); return; }
    updateCredsMutation.mutate({ email: adminEmail, newPassword, currentPassword: currentPassword || undefined });
  };

  if (!settingsLoaded && !settings) {
    return <div className="text-center py-8"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#CE1126] mx-auto" /></div>;
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-900">Paramètres</h2>
      <div className="space-y-8">

        {/* Site Info */}
        <div className="p-6 bg-gray-50 rounded-xl">
          <h3 className="text-lg font-bold mb-4 text-gray-900">Informations du Site</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Nom du Site</label>
              <input type="text" value={siteName} onChange={e => setSiteName(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126]" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
              <textarea value={siteDescription} onChange={e => setSiteDescription(e.target.value)} rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126]" />
            </div>
            <button onClick={handleSaveInfo} disabled={updateMutation.isPending}
              className="px-6 py-2 bg-[#CE1126] text-white rounded-lg hover:bg-[#A00D1A] font-semibold disabled:opacity-50">
              {updateMutation.isPending ? 'Enregistrement...' : 'Enregistrer'}
            </button>
          </div>
        </div>

        {/* Contacts */}
        <div className="p-6 bg-gray-50 rounded-xl">
          <h3 className="text-lg font-bold mb-4 text-gray-900">Contacts</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email Officiel</label>
              <input type="email" value={officialEmail} onChange={e => setOfficialEmail(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126]" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Téléphone</label>
              <input type="tel" value={phone} onChange={e => setPhone(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126]" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Localisation</label>
              <input type="text" value={siteLocation} onChange={e => setSiteLocation(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126]" placeholder="CESAG, Dakar" />
            </div>
            <button onClick={handleSaveContacts} disabled={updateMutation.isPending}
              className="px-6 py-2 bg-[#CE1126] text-white rounded-lg hover:bg-[#A00D1A] font-semibold disabled:opacity-50">
              {updateMutation.isPending ? 'Enregistrement...' : 'Enregistrer'}
            </button>
          </div>
        </div>

        {/* Admin Credentials */}
        <div className="p-6 bg-red-50 border border-red-200 rounded-xl">
          <h3 className="text-lg font-bold mb-1 text-gray-900">🔐 Identifiants Administrateur</h3>
          <p className="text-sm text-gray-600 mb-4">Modifiez l'email et le mot de passe de connexion au panneau d'administration.</p>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Nouvel email admin</label>
              <input type="email" value={adminEmail} onChange={e => setAdminEmail(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126]"
                placeholder="admin@cesag.sn" />
            </div>
            {credInfo?.hasCredentials && (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Mot de passe actuel</label>
                <input type="password" value={currentPassword} onChange={e => setCurrentPassword(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126]"
                  placeholder="Votre mot de passe actuel" />
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Nouveau mot de passe <span className="text-gray-400">(min. 8 car.)</span></label>
                <div className="relative">
                  <input type={showPwd ? 'text' : 'password'} value={newPassword} onChange={e => setNewPassword(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126] pr-10"
                    placeholder="••••••••" />
                  <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                    {showPwd ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Confirmer le nouveau mot de passe</label>
                <input type="password" value={confirmNewPassword} onChange={e => setConfirmNewPassword(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126]"
                  placeholder="••••••••" />
              </div>
            </div>
            <button onClick={handleSaveCreds} disabled={updateCredsMutation.isPending}
              className="px-6 py-2 bg-[#CE1126] text-white rounded-lg hover:bg-[#A00D1A] font-semibold disabled:opacity-50">
              {updateCredsMutation.isPending ? 'Mise à jour...' : 'Mettre à Jour les Identifiants'}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
