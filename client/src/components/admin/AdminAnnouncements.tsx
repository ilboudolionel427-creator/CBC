import { useState } from 'react';
import { Trash2, Edit2, Plus } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';

export default function AdminAnnouncements() {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: 'general' as 'official' | 'practical' | 'urgent' | 'general',
    isPinned: false,
  });

  const { data: announcements = [], refetch, isLoading } = trpc.announcements.list.useQuery();
  
  const createMutation = trpc.announcements.create.useMutation({
    onSuccess: () => {
      toast.success('Annonce créée avec succès');
      setFormData({ title: '', content: '', category: 'general', isPinned: false });
      setShowForm(false);
      refetch();
    },
    onError: (error) => {
      toast.error('Erreur : ' + error.message);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.content) {
      toast.error('Veuillez remplir tous les champs');
      return;
    }
    createMutation.mutate(formData);
  };

  const deleteMutation = trpc.announcements.delete.useMutation({
    onSuccess: () => { toast.success('Annonce supprimée'); refetch(); },
    onError: (e) => toast.error('Erreur: ' + e.message),
  });

  const handleDelete = (id: number) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette annonce ?')) {
      deleteMutation.mutate({ id });
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Gestion des Annonces</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-4 py-2 bg-[#CE1126] text-white rounded-lg hover:bg-[#A00D1A] transition-colors font-semibold"
        >
          <Plus size={20} />
          Nouvelle Annonce
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-gray-50 p-6 rounded-lg mb-6 border border-gray-200">
          <h3 className="text-lg font-bold mb-4">Ajouter une Annonce</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Titre</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126] focus:border-transparent"
                placeholder="Titre de l'annonce"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Contenu</label>
              <textarea
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                rows={5}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126] focus:border-transparent"
                placeholder="Contenu de l'annonce"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Catégorie</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126] focus:border-transparent"
                >
                  <option value="general">Général</option>
                  <option value="official">Officiel</option>
                  <option value="practical">Pratique</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>

              <div className="flex items-end">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isPinned}
                    onChange={(e) => setFormData({ ...formData, isPinned: e.target.checked })}
                    className="w-4 h-4 rounded border-gray-300"
                  />
                  <span className="text-sm font-semibold text-gray-700">Épingler l'annonce</span>
                </label>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                disabled={createMutation.isPending}
                className="px-6 py-2 bg-[#CE1126] text-white rounded-lg hover:bg-[#A00D1A] transition-colors font-semibold disabled:opacity-50"
              >
                {createMutation.isPending ? 'Création...' : 'Créer l\'Annonce'}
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
        ) : announcements && announcements.length > 0 ? (
          announcements.map((announcement) => (
            <div key={announcement.id} className="bg-gray-50 p-4 rounded-lg border border-gray-200 hover:border-[#CE1126] transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-bold text-gray-900">{announcement.title}</h3>
                    {announcement.isPinned && <span className="text-xs bg-yellow-200 text-yellow-900 px-2 py-1 rounded">📌 Épinglé</span>}
                    <span className="text-xs bg-gray-200 text-gray-900 px-2 py-1 rounded">{announcement.category}</span>
                  </div>
                  <p className="text-sm text-gray-600 line-clamp-2">{announcement.content}</p>
                  <p className="text-xs text-gray-500 mt-2">
                    Créé le {new Date(announcement.createdAt).toLocaleDateString('fr-FR')}
                  </p>
                </div>

                <div className="flex gap-2 ml-4">
                  <button
                    className="p-2 text-[#007A5E] hover:bg-green-100 rounded-lg transition-colors"
                    title="Modifier"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(announcement.id)}
                    className="p-2 text-[#CE1126] hover:bg-red-100 rounded-lg transition-colors"
                    title="Supprimer"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600">Aucune annonce pour le moment</p>
          </div>
        )}
      </div>
    </div>
  );
}
