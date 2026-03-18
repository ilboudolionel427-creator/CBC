import { useState } from 'react';
import { Trash2, Edit2, Plus, X, Check } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';

type MemberStatus = 'active' | 'inactive' | 'alumni';

export default function AdminMembers() {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editStatus, setEditStatus] = useState<MemberStatus>('active');
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    studentId: '', department: '', enrollmentYear: new Date().getFullYear(), bio: '',
    password: '',
  });

  const { data: members = [], refetch, isLoading } = trpc.members.list.useQuery();

  const createMutation = trpc.members.create.useMutation({
    onSuccess: () => {
      toast.success('Membre ajouté avec succès');
      setFormData({ firstName: '', lastName: '', email: '', phone: '', studentId: '', department: '', enrollmentYear: new Date().getFullYear(), bio: '', password: '' });
      setShowForm(false);
      refetch();
    },
    onError: (e) => toast.error('Erreur : ' + e.message),
  });

  const updateMutation = trpc.members.update.useMutation({
    onSuccess: () => { toast.success('Statut mis à jour'); setEditingId(null); refetch(); },
    onError: (e) => toast.error('Erreur : ' + e.message),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.password) {
      toast.error('Veuillez remplir les champs obligatoires'); return;
    }
    createMutation.mutate({
      firstName: formData.firstName, lastName: formData.lastName,
      email: formData.email, phone: formData.phone || undefined,
      studentId: formData.studentId || undefined, department: formData.department || undefined,
      enrollmentYear: formData.enrollmentYear || undefined, bio: formData.bio || undefined,
      password: formData.password,
    });
  };

  const startEdit = (member: any) => {
    setEditingId(member.id);
    setEditStatus(member.status as MemberStatus);
  };

  const confirmEdit = (id: number) => {
    updateMutation.mutate({ id, status: editStatus });
  };

  const statusLabels: Record<MemberStatus, string> = {
    active: 'Actif', inactive: 'Inactif', alumni: 'Alumni',
  };
  const statusColors: Record<MemberStatus, string> = {
    active: 'bg-green-100 text-green-800',
    inactive: 'bg-gray-100 text-gray-700',
    alumni: 'bg-yellow-100 text-yellow-800',
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Gestion des Membres</h2>
        <button onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-4 py-2 bg-[#CE1126] text-white rounded-lg hover:bg-[#A00D1A] transition-colors font-semibold">
          <Plus size={20} />Ajouter un Membre
        </button>
      </div>

      {showForm && (
        <div className="bg-gray-50 p-6 rounded-lg mb-6 border border-gray-200">
          <h3 className="text-lg font-bold mb-4">Ajouter un Nouveau Membre</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Prénom *</label>
                <input type="text" value={formData.firstName}
                  onChange={e => setFormData({ ...formData, firstName: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126]" placeholder="Prénom" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Nom *</label>
                <input type="text" value={formData.lastName}
                  onChange={e => setFormData({ ...formData, lastName: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126]" placeholder="Nom" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                <input type="email" value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126]" placeholder="email@example.com" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Mot de passe *</label>
                <input type="password" value={formData.password}
                  onChange={e => setFormData({ ...formData, password: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126]" placeholder="Min. 6 caractères" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Téléphone</label>
                <input type="tel" value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126]" placeholder="+221 77 123 45 67" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Département</label>
                <input type="text" value={formData.department}
                  onChange={e => setFormData({ ...formData, department: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126]" placeholder="Ex: Finance" />
              </div>
            </div>
            <div className="flex gap-3">
              <button type="submit" disabled={createMutation.isPending}
                className="px-6 py-2 bg-[#CE1126] text-white rounded-lg hover:bg-[#A00D1A] font-semibold disabled:opacity-50">
                {createMutation.isPending ? 'Ajout...' : 'Ajouter le Membre'}
              </button>
              <button type="button" onClick={() => setShowForm(false)}
                className="px-6 py-2 bg-gray-300 text-gray-900 rounded-lg hover:bg-gray-400 font-semibold">Annuler</button>
            </div>
          </form>
        </div>
      )}

      <div className="space-y-4">
        {isLoading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#CE1126] mx-auto" />
            <p className="text-gray-600 mt-2">Chargement...</p>
          </div>
        ) : members.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Nom</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Email</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Département</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Statut</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody>
                {members.map((member: any) => (
                  <tr key={member.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm text-gray-900 font-medium">{member.firstName} {member.lastName}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{member.email}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{member.department || '-'}</td>
                    <td className="px-4 py-3 text-sm">
                      {editingId === member.id ? (
                        <select value={editStatus} onChange={e => setEditStatus(e.target.value as MemberStatus)}
                          className="px-2 py-1 border border-gray-300 rounded text-xs focus:ring-2 focus:ring-[#CE1126]">
                          <option value="active">Actif</option>
                          <option value="inactive">Inactif</option>
                          <option value="alumni">Alumni</option>
                        </select>
                      ) : (
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${statusColors[member.status as MemberStatus] || 'bg-gray-100 text-gray-700'}`}>
                          {statusLabels[member.status as MemberStatus] || member.status}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <div className="flex gap-2">
                        {editingId === member.id ? (
                          <>
                            <button onClick={() => confirmEdit(member.id)} disabled={updateMutation.isPending}
                              className="p-2 text-[#007A5E] hover:bg-green-100 rounded transition-colors" title="Confirmer">
                              <Check size={16} />
                            </button>
                            <button onClick={() => setEditingId(null)}
                              className="p-2 text-gray-500 hover:bg-gray-100 rounded transition-colors" title="Annuler">
                              <X size={16} />
                            </button>
                          </>
                        ) : (
                          <button onClick={() => startEdit(member)}
                            className="p-2 text-[#007A5E] hover:bg-green-100 rounded transition-colors" title="Modifier le statut">
                            <Edit2 size={16} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600">Aucun membre pour le moment</p>
          </div>
        )}
      </div>
    </div>
  );
}
