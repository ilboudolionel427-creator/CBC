import { useState } from 'react';
import { Trash2, Edit2, Plus } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';

export default function AdminExecutive() {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    position: '',
    email: '',
    phone: '',
    bio: '',
    startDate: new Date().toISOString().split('T')[0],
    endDate: '',
  });

  const { data: executives = [], refetch, isLoading } = trpc.executiveBoard.all.useQuery();

  const deleteMutation = trpc.executiveBoard.delete.useMutation({
    onSuccess: () => { toast.success('Membre du bureau supprimé'); refetch(); },
    onError: (e) => toast.error('Erreur: ' + e.message),
  });

  const createMutation = trpc.executiveBoard.create.useMutation({
    onSuccess: () => {
      toast.success('Membre du bureau ajouté avec succès');
      setFormData({
        name: '',
        position: '',
        email: '',
        phone: '',
        bio: '',
        startDate: new Date().toISOString().split('T')[0],
        endDate: '',
      });
      setShowForm(false);
      refetch();
    },
    onError: (error) => {
      toast.error('Erreur : ' + error.message);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.position) {
      toast.error('Veuillez remplir les champs obligatoires');
      return;
    }

    createMutation.mutate({
      name: formData.name,
      position: formData.position,
      email: formData.email || undefined,
      phone: formData.phone || undefined,
      bio: formData.bio || undefined,
      startDate: formData.startDate ? new Date(formData.startDate) : undefined,
      endDate: formData.endDate ? new Date(formData.endDate) : undefined,
    });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Bureau Exécutif</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-4 py-2 bg-[#CE1126] text-white rounded-lg hover:bg-[#A00D1A] transition-colors font-semibold"
        >
          <Plus size={20} />
          Ajouter un Membre
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-gray-50 p-6 rounded-lg mb-6 border border-gray-200">
          <h3 className="text-lg font-bold mb-4">Ajouter un Membre du Bureau</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Nom *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126] focus:border-transparent"
                  placeholder="Nom complet"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Position *</label>
                <input
                  type="text"
                  value={formData.position}
                  onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126] focus:border-transparent"
                  placeholder="ex: Président, Secrétaire Général"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126] focus:border-transparent"
                  placeholder="email@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Téléphone</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126] focus:border-transparent"
                  placeholder="+221 77 123 45 67"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Biographie</label>
              <textarea
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126] focus:border-transparent"
                placeholder="Courte biographie"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Date de Début</label>
                <input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Date de Fin</label>
                <input
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126] focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                disabled={createMutation.isPending}
                className="px-6 py-2 bg-[#CE1126] text-white rounded-lg hover:bg-[#A00D1A] transition-colors font-semibold disabled:opacity-50"
              >
                {createMutation.isPending ? 'Ajout...' : 'Ajouter le Membre'}
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-6 py-2 bg-gray-300 text-gray-900 rounded-lg hover:bg-gray-400 transition-colors font-semibold"
              >
                Annuler
              </button>
            </div>
          </form>
        </div>
      )}

      {/* List */}
      <div className="space-y-4">
        {isLoading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#CE1126] mx-auto"></div>
            <p className="text-gray-600 mt-2">Chargement...</p>
          </div>
        ) : executives && executives.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {executives.map((executive) => (
              <div key={executive.id} className="bg-gray-50 p-4 rounded-lg border border-gray-200 hover:border-[#CE1126] transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-bold text-gray-900">{executive.name}</h3>
                    <p className="text-sm text-[#CE1126] font-semibold">{executive.position}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => { if (confirm('Supprimer ce membre du bureau ?')) deleteMutation.mutate({ id: executive.id }); }}
                      className="p-2 text-[#CE1126] hover:bg-red-100 rounded-lg transition-colors" title="Supprimer">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                {executive.bio && (
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">{executive.bio}</p>
                )}

                <div className="space-y-1 text-xs text-gray-500">
                  {executive.email && <p>📧 {executive.email}</p>}
                  {executive.phone && <p>📱 {executive.phone}</p>}
                  {executive.startDate && (
                    <p>📅 Depuis {new Date(executive.startDate).toLocaleDateString('fr-FR')}</p>
                  )}
                </div>

                {!executive.isActive && (
                  <div className="mt-3 px-2 py-1 bg-gray-200 text-gray-900 text-xs rounded font-semibold">
                    Inactif
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600">Aucun membre du bureau pour le moment</p>
          </div>
        )}
      </div>
    </div>
  );
}
