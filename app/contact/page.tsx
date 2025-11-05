"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, you would send this data to a backend
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1596524430615-b46475ddff6e?w=1920&q=80"
            alt="Contact"
            fill
            className="object-cover brightness-50"
          />
        </div>
        <div className="relative z-10 text-center text-white">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-serif text-5xl md:text-6xl mb-4"
          >
            Contactez-Nous
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl"
          >
            Nous sommes là pour répondre à vos questions
          </motion.p>
        </div>
      </section>

      {/* Contact Info & Form Section */}
      <section className="section-padding bg-earth-cream">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="heading-secondary mb-8">Nos Coordonnées</h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="text-3xl">📍</div>
                  <div>
                    <h3 className="font-semibold text-lg text-forest-green mb-1">Adresse</h3>
                    <p className="text-gray-700">
                      123 Rue des Champignons<br />
                      57600 Forbach<br />
                      France
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-3xl">📞</div>
                  <div>
                    <h3 className="font-semibold text-lg text-forest-green mb-1">Téléphone</h3>
                    <p className="text-gray-700">+33 (0)1 23 45 67 89</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-3xl">📧</div>
                  <div>
                    <h3 className="font-semibold text-lg text-forest-green mb-1">Email</h3>
                    <p className="text-gray-700">contact@champisphere.fr</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-3xl">🕐</div>
                  <div>
                    <h3 className="font-semibold text-lg text-forest-green mb-1">Horaires d'ouverture</h3>
                    <p className="text-gray-700">
                      Lundi - Vendredi : 9h00 - 18h00<br />
                      Samedi : 9h00 - 13h00<br />
                      Dimanche : Fermé
                    </p>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="mt-8 bg-white rounded-lg overflow-hidden shadow-lg h-64 relative">
                <Image
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80"
                  alt="Localisation Forbach"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <p className="text-white font-semibold text-lg">📍 Forbach, France</p>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-white rounded-lg shadow-xl p-8"
            >
              <h2 className="heading-secondary mb-6">Envoyez-nous un message</h2>

              {submitted ? (
                <div className="bg-primary/10 border border-primary rounded-lg p-6 text-center">
                  <div className="text-5xl mb-4">✓</div>
                  <h3 className="font-semibold text-xl text-forest-green mb-2">
                    Message envoyé !
                  </h3>
                  <p className="text-gray-700">
                    Nous vous répondrons dans les plus brefs délais.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                      Nom complet *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition"
                      placeholder="Votre nom"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition"
                      placeholder="votre@email.fr"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                      Téléphone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition"
                      placeholder="+33 X XX XX XX XX"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">
                      Sujet *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition"
                    >
                      <option value="">Sélectionnez un sujet</option>
                      <option value="commande">Passer une commande</option>
                      <option value="visite">Réserver une visite</option>
                      <option value="information">Demande d'information</option>
                      <option value="partenariat">Partenariat</option>
                      <option value="autre">Autre</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition resize-none"
                      placeholder="Votre message..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full btn-primary"
                  >
                    Envoyer le message
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="heading-secondary text-center mb-12">
              Questions Fréquentes
            </h2>

            <div className="space-y-6">
              {[
                {
                  question: "Comment passer commande ?",
                  answer: "Vous pouvez passer commande par téléphone, email, ou via notre formulaire de contact. Nous vous recontacterons pour confirmer votre commande et organiser la livraison."
                },
                {
                  question: "Livrez-vous dans toute la région ?",
                  answer: "Nous livrons dans un rayon de 50km autour de Forbach. Pour les commandes plus éloignées, contactez-nous pour étudier les possibilités."
                },
                {
                  question: "Peut-on visiter la ferme ?",
                  answer: "Absolument ! Nous organisons des visites guidées sur rendez-vous. C'est l'occasion de découvrir notre méthode de culture et de déguster nos champignons."
                },
                {
                  question: "Quelle est la quantité minimum de commande ?",
                  answer: "Il n'y a pas de quantité minimum. Que vous souhaitiez 200g ou 10kg, nous nous adaptons à vos besoins."
                },
                {
                  question: "Vos champignons sont-ils certifiés bio ?",
                  answer: "Nous sommes en cours de certification bio. Nos champignons sont cultivés sans pesticides ni produits chimiques, dans le respect total de l'environnement."
                }
              ].map((faq, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="bg-earth-cream rounded-lg p-6"
                >
                  <h3 className="font-serif text-xl text-forest-green mb-3">
                    {faq.question}
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    {faq.answer}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Social Section */}
      <section className="section-padding bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-serif text-4xl mb-6">
              Suivez-nous sur les Réseaux Sociaux
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Découvrez nos nouveautés, recettes et coulisses de la ferme
            </p>
            <div className="flex justify-center gap-6 text-4xl">
              <a href="#" className="hover:scale-110 transition-transform" aria-label="Facebook">
                📘
              </a>
              <a href="#" className="hover:scale-110 transition-transform" aria-label="Instagram">
                📷
              </a>
              <a href="#" className="hover:scale-110 transition-transform" aria-label="Twitter">
                🐦
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
