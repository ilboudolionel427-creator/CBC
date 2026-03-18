import { useState } from 'react';
import { Users, CheckCircle, Award, Heart, Upload, FileText, LogIn, LogOut, Eye, EyeOff } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';

// ─── Member Auth Context ───────────────────────────────────────────────────
function useMemberAuth() {
  const meQuery = trpc.memberAuth.me.useQuery(undefined, {
    retry: false,
    refetchOnWindowFocus: false,
  });
  return {
    member: meQuery.data ?? null,
    loading: meQuery.isLoading,
    refetch: meQuery.refetch,
  };
}

// ─── Member Login Form ─────────────────────────────────────────────────────
function MemberLoginForm({ onSuccess }: { onSuccess: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/member/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Erreur de connexion');
      toast.success('Connexion réussie !');
      onSuccess();
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto card-elevated p-8">
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-[#CE1126] rounded-full flex items-center justify-center mx-auto mb-3">
          <LogIn className="text-white" size={28} />
        </div>
        <h3 className="text-xl font-bold text-gray-900">Espace Membre</h3>
        <p className="text-gray-600 text-sm mt-1">Connectez-vous avec vos identifiants</p>
      </div>
      <form onSubmit={handleLogin} className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126]"
            placeholder="votre.email@cesag.sn" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Mot de passe</label>
          <div className="relative">
            <input type={showPwd ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126] pr-10"
              placeholder="••••••••" />
            <button type="button" onClick={() => setShowPwd(!showPwd)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
              {showPwd ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>
        <button type="submit" disabled={loading}
          className="w-full py-3 bg-[#CE1126] text-white rounded-lg font-semibold hover:bg-[#A00D1A] disabled:opacity-50 transition-colors">
          {loading ? 'Connexion...' : 'Se Connecter'}
        </button>
      </form>
    </div>
  );
}

// ─── File Upload Section ───────────────────────────────────────────────────
function MemberFilesSection({ member }: { member: any }) {
  const [activeTab, setActiveTab] = useState<'browse' | 'upload' | 'myfiles'>('browse');
  const [uploadForm, setUploadForm] = useState({
    title: '', description: '', category: 'academic' as const, accessLevel: 'alumni' as const,
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const utils = trpc.useUtils();

  const filesQuery = trpc.files.list.useQuery(undefined, { retry: false });
  const myFilesQuery = trpc.files.myFiles.useQuery(undefined, { retry: false });

  const handleFileUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) { toast.error('Veuillez sélectionner un fichier.'); return; }
    if (!uploadForm.title) { toast.error('Le titre est requis.'); return; }
    setUploading(true);
    try {
      const reader = new FileReader();
      reader.onload = async () => {
        const base64 = (reader.result as string).split(',')[1];
        try {
          await fetch('/api/trpc/files.upload', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              json: {
                ...uploadForm,
                fileData: base64,
                fileName: selectedFile.name,
                fileType: selectedFile.type,
                fileSize: selectedFile.size,
              }
            }),
          });
          toast.success('Fichier uploadé avec succès !');
          setSelectedFile(null);
          setUploadForm({ title: '', description: '', category: 'academic', accessLevel: 'alumni' });
          utils.files.list.invalidate();
          utils.files.myFiles.invalidate();
          setActiveTab('myfiles');
        } catch (err: any) {
          toast.error('Erreur lors de l\'upload: ' + err.message);
        } finally {
          setUploading(false);
        }
      };
      reader.readAsDataURL(selectedFile);
    } catch (err: any) {
      toast.error('Erreur: ' + err.message);
      setUploading(false);
    }
  };

  const uploadMutation = trpc.files.upload.useMutation({
    onSuccess: () => {
      toast.success('Fichier uploadé avec succès !');
      setSelectedFile(null);
      setUploadForm({ title: '', description: '', category: 'academic', accessLevel: 'alumni' });
      utils.files.list.invalidate();
      utils.files.myFiles.invalidate();
      setActiveTab('myfiles');
    },
    onError: (err) => toast.error('Erreur: ' + err.message),
  });

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) { toast.error('Veuillez sélectionner un fichier.'); return; }
    if (!uploadForm.title) { toast.error('Le titre est requis.'); return; }
    setUploading(true);
    try {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = (reader.result as string).split(',')[1];
        uploadMutation.mutate({
          ...uploadForm,
          fileData: base64,
          fileName: selectedFile.name,
          fileType: selectedFile.type,
          fileSize: selectedFile.size,
        });
        setUploading(false);
      };
      reader.readAsDataURL(selectedFile);
    } catch (err: any) {
      toast.error('Erreur: ' + err.message);
      setUploading(false);
    }
  };

  const categoryLabel: Record<string, string> = {
    academic: 'Académique', cultural: 'Culturel', administrative: 'Administratif', other: 'Autre',
  };

  const isStudent = member?.status === 'active';
  const isAlumni = member?.status === 'alumni' || member?.status === 'active';

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-6 border-b border-gray-200 pb-4">
        <button onClick={() => setActiveTab('browse')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${activeTab === 'browse' ? 'bg-[#CE1126] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
          <FileText size={16} className="inline mr-2" />Parcourir les Fichiers
        </button>
        {isStudent && (
          <button onClick={() => setActiveTab('upload')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${activeTab === 'upload' ? 'bg-[#007A5E] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
            <Upload size={16} className="inline mr-2" />Uploader un Fichier
          </button>
        )}
        <button onClick={() => setActiveTab('myfiles')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${activeTab === 'myfiles' ? 'bg-[#FCD116] text-gray-900' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
          Mes Fichiers
        </button>
      </div>

      {/* Browse */}
      {activeTab === 'browse' && (
        <div>
          {!isAlumni ? (
            <div className="text-center py-12 text-gray-500">
              <FileText size={48} className="mx-auto mb-3 opacity-30" />
              <p>Cette section est réservée aux membres actifs et alumni.</p>
            </div>
          ) : filesQuery.isLoading ? (
            <div className="text-center py-8"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#CE1126] mx-auto" /></div>
          ) : (filesQuery.data ?? []).length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <FileText size={48} className="mx-auto mb-3 opacity-30" />
              <p>Aucun fichier disponible pour le moment.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(filesQuery.data ?? []).map((file: any) => (
                <div key={file.id} className="p-4 border border-gray-200 rounded-lg hover:border-[#CE1126] hover:shadow-sm transition-all">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-[#CE1126]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <FileText size={20} className="text-[#CE1126]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 truncate">{file.title}</p>
                      {file.description && <p className="text-sm text-gray-600 mt-0.5 line-clamp-2">{file.description}</p>}
                      <div className="flex flex-wrap items-center gap-2 mt-2">
                        <span className="text-xs bg-gray-100 px-2 py-0.5 rounded-full text-gray-600">{categoryLabel[file.category] || file.category}</span>
                        {file.uploadedByName && <span className="text-xs text-gray-500">Par {file.uploadedByName}</span>}
                      </div>
                    </div>
                  </div>
                  <a href={file.fileUrl} target="_blank" rel="noopener noreferrer"
                    className="mt-3 flex items-center gap-2 text-sm text-[#CE1126] font-medium hover:underline">
                    <Upload size={14} />Télécharger
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Upload */}
      {activeTab === 'upload' && isStudent && (
        <form onSubmit={handleUploadSubmit} className="space-y-4 max-w-xl">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Titre du fichier *</label>
            <input type="text" value={uploadForm.title} onChange={e => setUploadForm(p => ({ ...p, title: e.target.value }))} required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126]"
              placeholder="Ex: Cours de Finance CESAG 2024" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
            <textarea value={uploadForm.description} onChange={e => setUploadForm(p => ({ ...p, description: e.target.value }))}
              rows={3} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126]"
              placeholder="Décrivez le contenu du fichier..." />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Catégorie</label>
              <select value={uploadForm.category} onChange={e => setUploadForm(p => ({ ...p, category: e.target.value as any }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126]">
                <option value="academic">Académique</option>
                <option value="cultural">Culturel</option>
                <option value="administrative">Administratif</option>
                <option value="other">Autre</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Accès</label>
              <select value={uploadForm.accessLevel} onChange={e => setUploadForm(p => ({ ...p, accessLevel: e.target.value as any }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126]">
                <option value="student">Étudiants uniquement</option>
                <option value="alumni">Alumni + Étudiants</option>
                <option value="public">Public</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Fichier *</label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#CE1126] transition-colors cursor-pointer"
              onClick={() => document.getElementById('file-input')?.click()}>
              {selectedFile ? (
                <div className="text-green-600">
                  <CheckCircle size={32} className="mx-auto mb-2" />
                  <p className="font-medium">{selectedFile.name}</p>
                  <p className="text-sm text-gray-500">{(selectedFile.size / 1024 / 1024).toFixed(2)} Mo</p>
                </div>
              ) : (
                <div className="text-gray-400">
                  <Upload size={32} className="mx-auto mb-2" />
                  <p className="font-medium">Cliquez pour sélectionner un fichier</p>
                  <p className="text-sm">PDF, Word, Excel, ZIP… (max 50 Mo)</p>
                </div>
              )}
              <input id="file-input" type="file" className="hidden"
                onChange={e => setSelectedFile(e.target.files?.[0] ?? null)} />
            </div>
          </div>
          <button type="submit" disabled={uploading || uploadMutation.isPending}
            className="w-full py-3 bg-[#007A5E] text-white rounded-lg font-semibold hover:bg-[#005A47] disabled:opacity-50 transition-colors flex items-center justify-center gap-2">
            <Upload size={18} />
            {uploading || uploadMutation.isPending ? 'Upload en cours...' : 'Uploader le Fichier'}
          </button>
        </form>
      )}

      {/* My Files */}
      {activeTab === 'myfiles' && (
        <div>
          {myFilesQuery.isLoading ? (
            <div className="text-center py-8"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#CE1126] mx-auto" /></div>
          ) : (myFilesQuery.data ?? []).length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <FileText size={48} className="mx-auto mb-3 opacity-30" />
              <p>Vous n'avez pas encore uploadé de fichiers.</p>
              {isStudent && <button onClick={() => setActiveTab('upload')} className="mt-4 px-4 py-2 bg-[#CE1126] text-white rounded-lg text-sm">Uploader un fichier</button>}
            </div>
          ) : (
            <div className="space-y-3">
              {(myFilesQuery.data ?? []).map((file: any) => (
                <div key={file.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-sm">
                  <div className="flex items-center gap-3">
                    <FileText size={20} className="text-[#CE1126]" />
                    <div>
                      <p className="font-medium text-gray-900">{file.title}</p>
                      <p className="text-xs text-gray-500">{categoryLabel[file.category]} · {new Date(file.createdAt).toLocaleDateString('fr-FR')}</p>
                    </div>
                  </div>
                  <a href={file.fileUrl} target="_blank" rel="noopener noreferrer"
                    className="text-sm text-[#CE1126] font-medium hover:underline">Voir</a>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Main Members Page ─────────────────────────────────────────────────────
export default function Members() {
  const { member, loading: memberLoading, refetch } = useMemberAuth();
  const [activeSection, setActiveSection] = useState<'register' | 'login' | 'space'>('register');
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    studentId: '', department: '', enrollmentYear: new Date().getFullYear(), bio: '', password: '', confirmPassword: '',
  });
  const [showPwd, setShowPwd] = useState(false);

  const createMember = trpc.members.create.useMutation({
    onSuccess: () => {
      toast.success('Inscription réussie ! Un email de confirmation vous a été envoyé. Vous pouvez maintenant vous connecter.');
      setFormData({ firstName: '', lastName: '', email: '', phone: '', studentId: '', department: '', enrollmentYear: new Date().getFullYear(), bio: '', password: '', confirmPassword: '' });
      setActiveSection('login');
    },
    onError: (error) => {
      toast.error('Erreur lors de l\'inscription : ' + error.message);
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: name === 'enrollmentYear' ? parseInt(value) : value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.password) {
      toast.error('Veuillez remplir tous les champs obligatoires.'); return;
    }
    if (formData.password !== formData.confirmPassword) {
      toast.error('Les mots de passe ne correspondent pas.'); return;
    }
    if (formData.password.length < 6) {
      toast.error('Le mot de passe doit comporter au moins 6 caractères.'); return;
    }
    const { confirmPassword: _cp, ...data } = formData;
    createMember.mutate(data);
  };

  const handleLogout = async () => {
    await fetch('/api/member/logout', { method: 'POST' });
    toast.success('Déconnexion réussie.');
    refetch();
  };

  const benefits = [
    { icon: <Heart className="text-[#CE1126]" size={32} />, title: 'Solidarité', description: 'Accès à un réseau de soutien et d\'entraide.' },
    { icon: <Award className="text-[#007A5E]" size={32} />, title: 'Événements', description: 'Participation à nos événements culturels et académiques.' },
    { icon: <Users className="text-[#FCD116]" size={32} />, title: 'Réseautage', description: 'Opportunités de développement professionnel.' },
    { icon: <CheckCircle className="text-[#CE1126]" size={32} />, title: 'Ressources', description: 'Accès aux ressources académiques partagées.' },
  ];

  if (memberLoading) {
    return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#CE1126]" /></div>;
  }

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-r from-[#CE1126] to-[#007A5E] text-white py-16 md:py-24">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Adhésion & Espace Membre</h1>
          <p className="text-lg opacity-95 max-w-2xl">Rejoignez la communauté, accédez à vos ressources et partagez avec vos pairs.</p>
        </div>
      </section>

      {/* If logged in as member — show member space */}
      {member ? (
        <section className="py-16">
          <div className="container">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  Bonjour, {member.firstName} {member.lastName} !
                </h2>
                <span className={`text-sm px-3 py-1 rounded-full font-medium mt-1 inline-block ${member.status === 'alumni' ? 'bg-[#FCD116] text-gray-900' : 'bg-[#007A5E] text-white'}`}>
                  {member.status === 'alumni' ? '🎓 Alumni' : '🎒 Étudiant actif'}
                </span>
              </div>
              <button onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
                <LogOut size={18} />Se Déconnecter
              </button>
            </div>
            <MemberFilesSection member={member} />
          </div>
        </section>
      ) : (
        <>
          {/* Benefits */}
          <section className="py-16">
            <div className="container">
              <div className="section-header">
                <h2 className="section-title">Avantages de l'Adhésion</h2>
                <div className="accent-line mx-auto" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {benefits.map((b, i) => (
                  <div key={i} className="card-elevated p-6 text-center">
                    <div className="flex justify-center mb-4">{b.icon}</div>
                    <h3 className="text-lg font-bold mb-2">{b.title}</h3>
                    <p className="text-gray-600 text-sm">{b.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Auth Tabs */}
          <section className="py-16 bg-gray-50">
            <div className="container">
              <div className="max-w-2xl mx-auto">
                <div className="flex gap-2 mb-8 bg-white p-1 rounded-xl shadow-sm">
                  <button onClick={() => setActiveSection('register')}
                    className={`flex-1 py-3 rounded-lg font-semibold transition-colors ${activeSection === 'register' ? 'bg-[#CE1126] text-white' : 'text-gray-600 hover:bg-gray-50'}`}>
                    Inscription
                  </button>
                  <button onClick={() => setActiveSection('login')}
                    className={`flex-1 py-3 rounded-lg font-semibold transition-colors ${activeSection === 'login' ? 'bg-[#CE1126] text-white' : 'text-gray-600 hover:bg-gray-50'}`}>
                    Se Connecter
                  </button>
                </div>

                {activeSection === 'login' && (
                  <MemberLoginForm onSuccess={() => { refetch(); }} />
                )}

                {activeSection === 'register' && (
                  <form onSubmit={handleSubmit} className="card-elevated p-8">
                    <h3 className="text-xl font-bold text-gray-900 mb-6">Formulaire d'Inscription</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Prénom *</label>
                        <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} required
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126]" placeholder="Votre prénom" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Nom *</label>
                        <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} required
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126]" placeholder="Votre nom" />
                      </div>
                    </div>
                    <div className="mb-6">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                      <input type="email" name="email" value={formData.email} onChange={handleChange} required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126]" placeholder="votre.email@cesag.sn" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Téléphone</label>
                        <input type="tel" name="phone" value={formData.phone} onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126]" placeholder="+221 77 123 45 67" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">N° Étudiant</label>
                        <input type="text" name="studentId" value={formData.studentId} onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126]" placeholder="Numéro d'étudiant" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Département</label>
                        <input type="text" name="department" value={formData.department} onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126]" placeholder="Ex: Finance, Management..." />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Année d'Inscription</label>
                        <select name="enrollmentYear" value={formData.enrollmentYear} onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126]">
                          {[2026,2025,2024,2023,2022,2021,2020,2019,2018].map(y => <option key={y} value={y}>{y}</option>)}
                        </select>
                      </div>
                    </div>
                    <div className="mb-6">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Présentation</label>
                      <textarea name="bio" value={formData.bio} onChange={handleChange} rows={3}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126]" placeholder="Parlez-nous un peu de vous..." />
                    </div>
                    <hr className="my-6 border-gray-200" />
                    <h4 className="text-base font-bold text-gray-800 mb-4">Créez votre mot de passe</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Mot de passe * <span className="font-normal text-gray-500">(min. 6 car.)</span></label>
                        <div className="relative">
                          <input type={showPwd ? 'text' : 'password'} name="password" value={formData.password} onChange={handleChange} required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126] pr-10" placeholder="••••••••" />
                          <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                            {showPwd ? <EyeOff size={18} /> : <Eye size={18} />}
                          </button>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Confirmer le mot de passe *</label>
                        <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} required
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126]" placeholder="••••••••" />
                      </div>
                    </div>
                    <button type="submit" disabled={createMember.isPending}
                      className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed">
                      {createMember.isPending ? 'Inscription en cours...' : 'S\'Inscrire'}
                    </button>
                    <p className="text-center text-sm text-gray-500 mt-4">
                      Déjà membre ?{' '}
                      <button type="button" onClick={() => setActiveSection('login')} className="text-[#CE1126] font-semibold hover:underline">
                        Connectez-vous
                      </button>
                    </p>
                  </form>
                )}
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
