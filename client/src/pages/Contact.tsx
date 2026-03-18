import { useState } from 'react';
import { Link } from 'wouter';
import { Mail, Phone, MapPin, MessageCircle, Facebook, Instagram, Linkedin } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const { data: settings } = trpc.settings.getAll.useQuery();
  const s = (key: string, fallback: string) => {
    if (!settings) return fallback;
    const found = (settings as any[]).find((x: any) => x.key === key);
    return found?.value || fallback;
  };

  const submitContact = trpc.contact.submit.useMutation({
    onSuccess: () => {
      toast.success('Votre message a été envoyé avec succès. Nous vous répondrons bientôt.');
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
    },
    onError: (error) => {
      toast.error('Erreur lors de l\'envoi du message. Veuillez réessayer.');
      console.error(error);
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      toast.error('Veuillez remplir tous les champs.');
      return;
    }
    submitContact.mutate(formData);
  };

  const officialEmail = s('official_email', 'jeanilboudo@cesag.edu.sn');
  const officialPhone = s('phone', '+221 78 539 77 78');
  const officialLocation = s('location', 'Campus CESAG, Dakar, Sénégal');
  const schedule = s('contact_schedule', 'Lundi - Vendredi, 9h00 - 17h00');

  const contactMethods = [
    {
      icon: <Mail className="text-[#CE1126]" size={32} />,
      title: 'Email',
      value: officialEmail,
      link: `mailto:${officialEmail}`,
    },
    {
      icon: <Phone className="text-[#007A5E]" size={32} />,
      title: 'Téléphone',
      value: officialPhone,
      link: `tel:${officialPhone.replace(/\s/g, '')}`,
    },
    {
      icon: <MapPin className="text-[#FCD116]" size={32} />,
      title: 'Localisation',
      value: officialLocation,
      link: null,
    },
  ];

  const socialLinks = [
    {
      icon: <MessageCircle size={24} />,
      name: 'WhatsApp',
      url: `https://wa.me/${officialPhone.replace(/\s|\+/g, '')}`,
      color: 'hover:text-[#25D366]',
    },
    {
      icon: <Facebook size={24} />,
      name: 'Facebook',
      url: 'https://facebook.com',
      color: 'hover:text-[#1877F2]',
    },
    {
      icon: <Instagram size={24} />,
      name: 'Instagram',
      url: 'https://instagram.com',
      color: 'hover:text-[#E4405F]',
    },
    {
      icon: <Linkedin size={24} />,
      name: 'LinkedIn',
      url: 'https://linkedin.com',
      color: 'hover:text-[#0A66C2]',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#CE1126] to-[#007A5E] text-white py-16 md:py-24">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            {s('contact_hero_title', 'Nous Contacter')}
          </h1>
          <p className="text-lg md:text-xl opacity-95 max-w-2xl">
            {s('contact_hero_subtitle', "Avez-vous des questions ? Nous sommes là pour vous aider. Contactez-nous par n'importe quel moyen.")}
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {contactMethods.map((method, index) => (
              <div key={index} className="card-elevated p-8 text-center">
                <div className="flex justify-center mb-4">{method.icon}</div>
                <h3 className="text-lg font-bold mb-2">{method.title}</h3>
                {method.link ? (
                  <a
                    href={method.link}
                    className="text-[#CE1126] hover:text-[#A00D1A] transition-colors font-semibold"
                  >
                    {method.value}
                  </a>
                ) : (
                  <p className="text-gray-600">{method.value}</p>
                )}
              </div>
            ))}
          </div>

          {/* Horaires */}
          <div className="max-w-2xl mx-auto bg-blue-50 rounded-lg p-6 border border-blue-200 mb-12">
            <h3 className="font-bold text-lg mb-3 text-gray-900">Horaires d'Ouverture</h3>
            <p className="text-gray-700">{schedule}</p>
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <h2 className="text-2xl font-bold mb-6 text-gray-900">Envoyez-nous un Message</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Nom Complet *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126] focus:border-transparent"
                    placeholder="Votre nom"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126] focus:border-transparent"
                    placeholder="votre.email@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Sujet *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126] focus:border-transparent"
                    placeholder="Objet de votre message"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CE1126] focus:border-transparent"
                    placeholder="Votre message..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitContact.isPending}
                  className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitContact.isPending ? 'Envoi en cours...' : 'Envoyer le Message'}
                </button>
              </form>
            </div>

            {/* Info & Social */}
            <div>
              <h2 className="text-2xl font-bold mb-6 text-gray-900">Autres Moyens de Contact</h2>

              <div className="card-elevated p-8 mb-8">
                <h3 className="font-bold text-lg mb-4 text-[#CE1126]">Réseaux Sociaux</h3>
                <p className="text-gray-600 mb-6">
                  Suivez-nous sur les réseaux sociaux pour les dernières actualités et événements.
                </p>
                <div className="flex gap-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={social.name}
                      className={`text-gray-600 ${social.color} transition-colors`}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>

              <div className="card-elevated p-8">
                <h3 className="font-bold text-lg mb-4 text-[#CE1126]">Besoin d'Aide Rapide ?</h3>
                <ul className="space-y-4 text-gray-700">
                  <li className="flex items-start gap-3">
                    <span className="text-[#007A5E] font-bold">•</span>
                    <span>Questions sur l'adhésion ? Consultez notre page <Link href="/members"><span className="text-[#CE1126] hover:underline cursor-pointer inline">Membres</span></Link></span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#007A5E] font-bold">•</span>
                    <span>Besoin de conseils d'intégration ? Visitez notre page <Link href="/culture"><span className="text-[#CE1126] hover:underline cursor-pointer inline">Culture</span></Link></span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#007A5E] font-bold">•</span>
                    <span>Cherchez un événement ? Consultez notre <Link href="/events"><span className="text-[#CE1126] hover:underline cursor-pointer inline">Calendrier</span></Link></span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#007A5E] font-bold">•</span>
                    <span>Questions générales ? Consultez notre page <Link href="/about"><span className="text-[#CE1126] hover:underline cursor-pointer inline">À propos</span></Link></span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="section-title text-center">Questions Fréquemment Posées</h2>
          <div className="accent-line mx-auto mb-8"></div>

          <div className="max-w-3xl mx-auto space-y-6">
            <div className="card-elevated p-6">
              <h3 className="font-bold text-lg mb-2 text-gray-900">Comment puis-je adhérer à la communauté ?</h3>
              <p className="text-gray-600">
                Vous pouvez vous inscrire en remplissant le formulaire d'adhésion sur notre page <a href="/members" className="text-[#CE1126] hover:underline">Membres</a>. L'adhésion est gratuite pour les étudiants du CESAG.
              </p>
            </div>

            <div className="card-elevated p-6">
              <h3 className="font-bold text-lg mb-2 text-gray-900">Quels sont les avantages de l'adhésion ?</h3>
              <p className="text-gray-600">
                Les membres bénéficient d'accès à nos événements, d'un réseau de soutien, de ressources académiques et d'opportunités de réseautage professionnel.
              </p>
            </div>

            <div className="card-elevated p-6">
              <h3 className="font-bold text-lg mb-2 text-gray-900">Comment puis-je participer aux événements ?</h3>
              <p className="text-gray-600">
                Consultez notre page <a href="/events" className="text-[#CE1126] hover:underline">Événements</a> pour voir les prochaines activités. Vous pouvez vous inscrire directement ou contacter le bureau exécutif.
              </p>
            </div>

            <div className="card-elevated p-6">
              <h3 className="font-bold text-lg mb-2 text-gray-900">Comment puis-je devenir bénévole ?</h3>
              <p className="text-gray-600">
                Nous accueillons toujours de nouveaux bénévoles ! Contactez-nous pour discuter des opportunités de bénévolat au sein de la communauté.
              </p>
            </div>

            <div className="card-elevated p-6">
              <h3 className="font-bold text-lg mb-2 text-gray-900">Comment puis-je proposer un partenariat ?</h3>
              <p className="text-gray-600">
                Si vous représentez une institution ou une entreprise intéressée par un partenariat, veuillez nous contacter à l'adresse email officielle ou consultez notre page <a href="/partners" className="text-[#CE1126] hover:underline">Partenaires</a>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-[#CE1126] text-white py-16">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Prêt à Rejoindre la Communauté ?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Ne tardez pas ! Adhérez dès maintenant et commencez votre voyage avec nous.
          </p>
          <a href="/members" className="inline-block px-8 py-3 bg-white text-[#CE1126] font-bold rounded-lg hover:bg-gray-100 transition-colors">
            Adhérer Maintenant
          </a>
        </div>
      </section>
    </div>
  );
}
