import { useState } from 'react';
import { Trash2, Edit2, Plus } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';

export default function AdminEvents() {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'cultural' as 'cultural' | 'academic' | 'social' | 'sports' | 'other',
    startDate: new Date().toISOString().split('T')[0],
    endDate: '',
    location: '',
    organizer: '',
    maxAttendees: '',
  });

  const { data: events = [], refetch, isLoading } = trpc.events.list.useQuery();

  const deleteMutation = trpc.events.delete.useMutation({
    onSuccess: () => { toast.success('Événement supprimé'); refetch(); },
    onError: (e) => toast.error('Erreur: ' + e.message),
  });

  const createMutation = trpc.events.create.useMutation({
    onSuccess: () => {
      toast.success('Événement créé avec succès');
      setFormData({
        title: '',
        description: '',
        category: 'cultural',
        startDate: new Date().toISOString().split('T')[0],
        endDate: '',
        location: '',
        organizer: '',
        maxAttendees: '',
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
    if (!formData.title || !formData.startDate) {
      toast.error('Veuillez remplir les champs obligatoires');
      return;
    }

    createMutation.mutate({
      title: formData.title,
      description: formData.description || undefined,
      category: formData.category,
      startDate: new Date(formData.startDate),
      endDate: formData.endDate ? new Date(formData.endDate) : undefined,
      location: formData.location || undefined,
      organizer: formData.organizer || undefined,
      maxAttendees: formData.maxAttendees ? parseInt(formData.maxAttendees) : undefined,
    });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Gestion des Événements</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-4 py-2 bg-[#CE1126] text-white rounded-lg hover:bg-[#A00D1A] transition-colors font-semibold"
        >
          <Plus size={20} />
          Nouvel Événement
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-gray-50 p-6 rounded-lg mb-6 border border-gray-200">
          <h3 className="text-lg font-bold mb-4">Créer un Nouvel Événement</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Titre *</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126] focus:border-transparent"
                placeholder="Titre de l'événement"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126] focus:border-transparent"
                placeholder="Description de l'événement"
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
                  <option value="cultural">Culturel</option>
                  <option value="academic">Académique</option>
                  <option value="social">Social</option>
                  <option value="sports">Sports</option>
                  <option value="other">Autre</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Lieu</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126] focus:border-transparent"
                  placeholder="Lieu de l'événement"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Date de Début *</label>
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

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Organisateur</label>
                <input
                  type="text"
                  value={formData.organizer}
                  onChange={(e) => setFormData({ ...formData, organizer: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126] focus:border-transparent"
                  placeholder="Nom de l'organisateur"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Nombre Max de Participants</label>
                <input
                  type="number"
                  value={formData.maxAttendees}
                  onChange={(e) => setFormData({ ...formData, maxAttendees: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126] focus:border-transparent"
                  placeholder="Nombre"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                disabled={createMutation.isPending}
                className="px-6 py-2 bg-[#CE1126] text-white rounded-lg hover:bg-[#A00D1A] transition-colors font-semibold disabled:opacity-50"
              >
                {createMutation.isPending ? 'Création...' : 'Créer l\'Événement'}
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
        ) : events && events.length > 0 ? (
          events.map((event) => (
            <div key={event.id} className="bg-gray-50 p-4 rounded-lg border border-gray-200 hover:border-[#CE1126] transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-bold text-gray-900">{event.title}</h3>
                    <span className="text-xs bg-gray-200 text-gray-900 px-2 py-1 rounded">{event.category}</span>
                    <span className={`text-xs px-2 py-1 rounded ${
                      event.status === 'upcoming' ? 'bg-blue-100 text-blue-900' :
                      event.status === 'ongoing' ? 'bg-green-100 text-green-900' :
                      event.status === 'completed' ? 'bg-gray-100 text-gray-900' :
                      'bg-red-100 text-red-900'
                    }`}>
                      {event.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 line-clamp-2">{event.description}</p>
                  <div className="flex gap-4 mt-2 text-xs text-gray-500">
                    <span>📅 {new Date(event.startDate).toLocaleDateString('fr-FR')}</span>
                    <span>📍 {event.location || 'Non spécifié'}</span>
                  </div>
                </div>

                <div className="flex gap-2 ml-4">
                  <button
                    onClick={() => { if (confirm('Supprimer cet événement ?')) deleteMutation.mutate({ id: event.id }); }}
                    className="p-2 text-[#CE1126] hover:bg-red-100 rounded-lg transition-colors" title="Supprimer">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600">Aucun événement pour le moment</p>
          </div>
        )}
      </div>
    </div>
  );
}
