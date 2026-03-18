import { useState } from 'react';
import { Trash2, Plus, Upload, Image as ImageIcon } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';

export default function AdminGallery() {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    eventId: '',
    mediaType: 'image' as 'image' | 'video',
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const { data: galleryItems = [], refetch, isLoading } = trpc.gallery.all.useQuery();
  const { data: events = [] } = trpc.events.list.useQuery();

  const deleteMutation = trpc.gallery.delete.useMutation({
    onSuccess: () => { toast.success('Photo supprimée'); refetch(); },
    onError: (e) => toast.error('Erreur: ' + e.message),
  });

  const createMutation = trpc.gallery.create.useMutation({
    onSuccess: () => {
      toast.success('Photo ajoutée avec succès');
      setFormData({
        title: '',
        description: '',
        eventId: '',
        mediaType: 'image',
      });
      setSelectedFile(null);
      setShowForm(false);
      refetch();
    },
    onError: (error) => {
      toast.error('Erreur : ' + error.message);
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Vérifier le type de fichier
      if (!file.type.startsWith('image/') && !file.type.startsWith('video/')) {
        toast.error('Veuillez sélectionner une image ou une vidéo');
        return;
      }
      // Vérifier la taille (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        toast.error('Le fichier ne doit pas dépasser 10MB');
        return;
      }
      setSelectedFile(file);
      setFormData({
        ...formData,
        mediaType: file.type.startsWith('image/') ? 'image' : 'video',
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !selectedFile) {
      toast.error('Veuillez remplir le titre et sélectionner un fichier');
      return;
    }

    setUploading(true);
    try {
      // Simuler l'upload (en production, il faudrait utiliser S3)
      const reader = new FileReader();
      reader.onload = () => {
        const mediaUrl = reader.result as string;
        createMutation.mutate({
          title: formData.title,
          description: formData.description || undefined,
          eventId: formData.eventId ? parseInt(formData.eventId) : undefined,
          mediaUrl: mediaUrl,
          mediaType: formData.mediaType,
          uploadedBy: 'Admin',
        });
        setUploading(false);
      };
      reader.readAsDataURL(selectedFile);
    } catch (error) {
      toast.error('Erreur lors de l\'upload');
      setUploading(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Gestion de la Galerie</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-4 py-2 bg-[#CE1126] text-white rounded-lg hover:bg-[#A00D1A] transition-colors font-semibold"
        >
          <Plus size={20} />
          Ajouter des Photos
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-gray-50 p-6 rounded-lg mb-6 border border-gray-200">
          <h3 className="text-lg font-bold mb-4">Ajouter une Photo ou Vidéo</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Titre *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126] focus:border-transparent"
                  placeholder="Titre de la photo"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Événement</label>
                <select
                  value={formData.eventId}
                  onChange={(e) => setFormData({ ...formData, eventId: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126] focus:border-transparent"
                >
                  <option value="">Sélectionner un événement</option>
                  {events?.map((event) => (
                    <option key={event.id} value={event.id}>
                      {event.title}
                    </option>
                  ))}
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
                placeholder="Description de la photo"
              />
            </div>

            {/* File Upload */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Fichier (Image ou Vidéo) *</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#CE1126] transition-colors cursor-pointer">
                <input
                  type="file"
                  onChange={handleFileChange}
                  accept="image/*,video/*"
                  className="hidden"
                  id="file-input"
                />
                <label htmlFor="file-input" className="cursor-pointer">
                  <div className="flex flex-col items-center gap-2">
                    <Upload size={32} className="text-gray-400" />
                    <p className="font-semibold text-gray-900">
                      {selectedFile ? selectedFile.name : 'Cliquez pour sélectionner un fichier'}
                    </p>
                    <p className="text-xs text-gray-500">ou glissez-déposez une image ou vidéo</p>
                    <p className="text-xs text-gray-500">Max 10MB</p>
                  </div>
                </label>
              </div>
            </div>

            {selectedFile && (
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-900">
                  <strong>Fichier sélectionné :</strong> {selectedFile.name} ({(selectedFile.size / 1024 / 1024).toFixed(2)}MB)
                </p>
              </div>
            )}

            <div className="flex gap-3">
              <button
                type="submit"
                disabled={uploading || createMutation.isPending}
                className="px-6 py-2 bg-[#CE1126] text-white rounded-lg hover:bg-[#A00D1A] transition-colors font-semibold disabled:opacity-50"
              >
                {uploading || createMutation.isPending ? 'Upload...' : 'Ajouter le Fichier'}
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
        ) : galleryItems && galleryItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {galleryItems.map((item) => (
              <div key={item.id} className="bg-gray-50 rounded-lg border border-gray-200 overflow-hidden hover:border-[#CE1126] transition-colors">
                {/* Thumbnail */}
                <div className="relative bg-gray-200 h-40 flex items-center justify-center overflow-hidden">
                  {item.mediaType === 'image' && item.mediaUrl ? (
                    <img
                      src={item.mediaUrl}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-gray-500">
                      {item.mediaType === 'video' ? (
                        <>
                          <div className="text-3xl">🎥</div>
                          <span className="text-xs">Vidéo</span>
                        </>
                      ) : (
                        <>
                          <ImageIcon size={32} />
                          <span className="text-xs">Image</span>
                        </>
                      )}
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="p-4">
                  <h3 className="font-bold text-gray-900 mb-1 line-clamp-1">{item.title}</h3>
                  {item.description && (
                    <p className="text-xs text-gray-600 mb-2 line-clamp-2">{item.description}</p>
                  )}
                  <p className="text-xs text-gray-500 mb-3">
                    Ajouté le {new Date(item.uploadedAt).toLocaleDateString('fr-FR')}
                  </p>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => { if (confirm('Supprimer cette photo ?')) deleteMutation.mutate({ id: item.id }); }}
                      className="flex-1 px-3 py-2 text-[#CE1126] hover:bg-red-100 rounded transition-colors text-sm font-semibold flex items-center justify-center gap-1">
                      <Trash2 size={14} />
                      Supprimer
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600">Aucune photo pour le moment</p>
          </div>
        )}
      </div>
    </div>
  );
}
