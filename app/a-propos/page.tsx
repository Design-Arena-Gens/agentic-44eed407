"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function AProposPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=1920&q=80"
            alt="Notre ferme"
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
            À Propos
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl"
          >
            Notre histoire, notre passion
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="heading-secondary text-center mb-12">Notre Histoire</h2>

            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed mb-6">
                Champisphère est née en 2020 d'une passion profonde pour les champignons et d'un
                engagement sincère envers l'agriculture locale et durable. Implantée au cœur de
                Forbach, en Moselle, notre ferme mycicole combine savoir-faire traditionnel et
                techniques modernes de culture.
              </p>

              <p className="text-gray-700 leading-relaxed mb-6">
                Tout a commencé par une simple fascination pour ces organismes extraordinaires
                que sont les champignons. Leur capacité à transformer des matières organiques en
                aliments nutritifs et délicieux nous a inspirés à créer une ferme où la qualité
                prime sur la quantité, où chaque champignon est cultivé avec le soin et l'attention
                qu'il mérite.
              </p>

              <p className="text-gray-700 leading-relaxed mb-6">
                Aujourd'hui, Champisphère est reconnue pour la qualité exceptionnelle de ses
                champignons, fournis aux restaurants locaux, aux marchés de producteurs et
                directement aux particuliers qui recherchent authenticité et fraîcheur.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-earth-cream">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="heading-secondary text-center mb-12"
          >
            Nos Valeurs
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: "🌱",
                title: "Durabilité",
                description: "Nous utilisons des substrats naturels et recyclons tous nos déchets de culture pour minimiser notre impact environnemental."
              },
              {
                icon: "🤝",
                title: "Local",
                description: "Produire et vendre localement pour réduire notre empreinte carbone et soutenir l'économie régionale."
              },
              {
                icon: "💚",
                title: "Qualité",
                description: "Chaque champignon est soigneusement surveillé et récolté à maturité optimale pour garantir saveur et fraîcheur."
              },
              {
                icon: "🎓",
                title: "Transmission",
                description: "Nous organisons des ateliers et visites pour partager notre passion et éduquer sur la culture des champignons."
              },
              {
                icon: "🔬",
                title: "Innovation",
                description: "Nous testons constamment de nouvelles variétés et techniques pour offrir le meilleur à nos clients."
              },
              {
                icon: "🌍",
                title: "Respect",
                description: "Respect de la nature, des cycles naturels et de la biodiversité dans toutes nos pratiques."
              }
            ].map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white p-8 rounded-lg shadow-lg text-center"
              >
                <div className="text-6xl mb-4">{value.icon}</div>
                <h3 className="font-serif text-2xl text-forest-green mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="heading-secondary text-center mb-12">Notre Méthode de Culture</h2>

            <div className="space-y-12">
              {[
                {
                  step: "01",
                  title: "Préparation du Substrat",
                  description: "Nous préparons un substrat nutritif à base de paille, de sciure et de matières organiques locales, soigneusement stérilisé pour garantir la pureté de nos cultures."
                },
                {
                  step: "02",
                  title: "Inoculation",
                  description: "Le substrat est ensemencé avec du mycélium de qualité premium, sélectionné pour sa vigueur et ses caractéristiques gustatives exceptionnelles."
                },
                {
                  step: "03",
                  title: "Incubation",
                  description: "Les sacs de culture sont placés dans nos chambres d'incubation où température, humidité et ventilation sont contrôlées avec précision pour favoriser la colonisation."
                },
                {
                  step: "04",
                  title: "Fructification",
                  description: "Une fois le substrat entièrement colonisé, nous déclenchons la fructification en ajustant les conditions environnementales. Les champignons commencent alors à pousser."
                },
                {
                  step: "05",
                  title: "Récolte",
                  description: "Chaque champignon est récolté à la main au moment optimal de maturité, garantissant texture parfaite et saveur maximale."
                },
                {
                  step: "06",
                  title: "Distribution",
                  description: "Nos champignons sont conditionnés et livrés dans les 24 heures suivant la récolte pour une fraîcheur incomparable."
                }
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="flex gap-6 items-start"
                >
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl">
                      {item.step}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-serif text-2xl text-forest-green mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-earth-cream">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="heading-secondary mb-6">Notre Équipe</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-12">
              Champisphère, c'est avant tout une équipe passionnée et dévouée, unie par
              l'amour des champignons et le désir de partager des produits d'exception avec
              notre communauté.
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  name: "Marie Dubois",
                  role: "Fondatrice & Mycicultrice",
                  image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80"
                },
                {
                  name: "Pierre Laurent",
                  role: "Expert en Culture",
                  image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80"
                },
                {
                  name: "Sophie Martin",
                  role: "Responsable Qualité",
                  image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80"
                }
              ].map((member, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="bg-white rounded-lg overflow-hidden shadow-lg"
                >
                  <div className="relative h-64">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-xl text-forest-green mb-1">
                      {member.name}
                    </h3>
                    <p className="text-gray-600">{member.role}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-serif text-4xl mb-6">
              Visitez Notre Ferme
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Nous organisons des visites guidées pour découvrir notre méthode de culture
            </p>
            <a
              href="/contact"
              className="bg-white text-forest-green hover:bg-earth-cream font-semibold py-3 px-8 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl inline-block"
            >
              Réserver une Visite
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
