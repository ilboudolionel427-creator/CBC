import { useState } from 'react';
import { Trash2, Edit2, Plus } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';

export default function AdminPartners() {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    category: 'institution' as 'institution' | 'association' | 'sponsor' | 'other',
    description: '',
    website: '',
    email: '',
  });

  const { data: partners = [], refetch, isLoading } = trpc.partners.all.useQuery();

  const deleteMutation = trpc.partners.delete.useMutation({
    onSuccess: () => { toast.success('Partenaire supprimé'); refetch(); },
    onError: (e) => toast.error('Erreur: ' + e.message),
  });

  const createMutation = trpc.partners.create.useMutation({
    onSuccess: () => {
      toast.success('Partenaire ajouté avec succès');
      setFormData({
        name: '',
        category: 'institution',
        description: '',
        website: '',
        email: '',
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
    if (!formData.name) {
      toast.error('Veuillez remplir le nom du partenaire');
      return;
    }

    createMutation.mutate({
      name: formData.name,
      category: formData.category,
      description: formData.description || undefined,
      website: formData.website || undefined,
      email: formData.email || undefined,
    });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Gestion des Partenaires</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-4 py-2 bg-[#CE1126] text-white rounded-lg hover:bg-[#A00D1A] transition-colors font-semibold"
        >
          <Plus size={20} />
          Ajouter un Partenaire
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-gray-50 p-6 rounded-lg mb-6 border border-gray-200">
          <h3 className="text-lg font-bold mb-4">Ajouter un Nouveau Partenaire</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Nom *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126] focus:border-transparent"
                  placeholder="Nom du partenaire"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Catégorie</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126] focus:border-transparent"
                >
                  <option value="institution">Institution</option>
                  <option value="association">Association</option>
                  <option value="sponsor">Sponsor</option>
                  <option value="other">Autre</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126] focus:border-transparent"
                placeholder="Description du partenaire"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Site Web</label>
                <input
                  type="url"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126] focus:border-transparent"
                  placeholder="https://example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126] focus:border-transparent"
                  placeholder="contact@example.com"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                disabled={createMutation.isPending}
                className="px-6 py-2 bg-[#CE1126] text-white rounded-lg hover:bg-[#A00D1A] transition-colors font-semibold disabled:opacity-50"
              >
                {createMutation.isPending ? 'Ajout...' : 'Ajouter le Partenaire'}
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
        ) : partners && partners.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {partners.map((partner) => (
              <div key={partner.id} className="bg-gray-50 p-4 rounded-lg border border-gray-200 hover:border-[#CE1126] transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-bold text-gray-900">{partner.name}</h3>
                    <p className="text-xs text-[#CE1126] font-semibold uppercase">{partner.category}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => { if (confirm('Supprimer ce partenaire ?')) deleteMutation.mutate({ id: partner.id }); }}
                      className="p-2 text-[#CE1126] hover:bg-red-100 rounded-lg transition-colors" title="Supprimer">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                {partner.description && (
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">{partner.description}</p>
                )}

                <div className="space-y-1 text-xs text-gray-500">
                  {partner.website && (
                    <p>
                      🌐{' '}
                      <a href={partner.website} target="_blank" rel="noopener noreferrer" className="text-[#007A5E] hover:underline">
                        Visiter le site
                      </a>
                    </p>
                  )}
                  {partner.email && <p>📧 {partner.email}</p>}
                </div>

                {!partner.isActive && (
                  <div className="mt-3 px-2 py-1 bg-gray-200 text-gray-900 text-xs rounded font-semibold">
                    Inactif
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600">Aucun partenaire pour le moment</p>
          </div>
        )}
      </div>
    </div>
  );
}
