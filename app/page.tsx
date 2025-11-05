"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  const mushrooms = [
    {
      name: "Pleurote",
      latin: "Pleurotus ostreatus",
      image: "https://images.unsplash.com/photo-1618164435735-413d3b066c9a?w=800&q=80",
      description: "Savoureux et polyvalent, idéal pour tous vos plats"
    },
    {
      name: "Crinière de Lion",
      latin: "Hericium erinaceus",
      image: "https://images.unsplash.com/photo-1615485290161-1b8f261c9a26?w=800&q=80",
      description: "Texture unique rappelant les fruits de mer"
    },
    {
      name: "Pleurote du Panicaut",
      latin: "Pleurotus eryngii",
      image: "https://images.unsplash.com/photo-1509421388411-e7bc2b520753?w=800&q=80",
      description: "Le roi des pleurotes, charnu et délicieux"
    },
    {
      name: "Pleurote Jaune",
      latin: "Pleurotus citrinopileatus",
      image: "https://images.unsplash.com/photo-1618164436241-4473940d1f5c?w=800&q=80",
      description: "Couleur éclatante et saveur délicate"
    }
  ];

  return (
    <main>
      {/* Hero Section with Parallax */}
      <section ref={heroRef} className="relative h-screen overflow-hidden">
        <motion.div
          style={{ y }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-earth-cream z-10" />
          <Image
            src="https://images.unsplash.com/photo-1602252662498-64b3b4c4e9c9?w=1920&q=80"
            alt="Champignons Champisphère"
            fill
            className="object-cover"
            priority
          />
        </motion.div>

        <motion.div
          style={{ opacity }}
          className="relative z-20 flex flex-col items-center justify-center h-full text-center px-6"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl text-white mb-6 drop-shadow-2xl"
          >
            Champisphère
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-white mb-8 max-w-2xl drop-shadow-lg"
          >
            Champignons frais cultivés avec passion à Forbach
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link href="/produits" className="btn-primary text-lg">
              Découvrez Nos Champignons
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Introduction Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="heading-primary">
              Bienvenue chez Champisphère
            </h2>
            <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Nichée au cœur de Forbach, notre ferme artisanale cultive des champignons d'exception
              dans le respect de la nature et des traditions. Chaque champignon est cultivé avec soin
              pour vous offrir fraîcheur et qualité incomparables.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Local & Frais", icon: "🌱", desc: "Cultivés à Forbach et livrés en 24h" },
              { title: "100% Naturel", icon: "🍄", desc: "Sans pesticides ni produits chimiques" },
              { title: "Artisanal", icon: "👨‍🌾", desc: "Savoir-faire traditionnel et passion" }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className="bg-earth-cream p-8 rounded-lg text-center card-hover"
              >
                <div className="text-6xl mb-4">{item.icon}</div>
                <h3 className="font-serif text-2xl text-forest-green mb-3">{item.title}</h3>
                <p className="text-gray-700">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mushrooms Grid */}
      <section className="section-padding bg-earth-cream">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="heading-primary">Nos Champignons</h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Découvrez notre sélection de champignons cultivés avec expertise
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {mushrooms.map((mushroom, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white rounded-lg overflow-hidden shadow-lg card-hover"
              >
                <div className="relative h-64">
                  <Image
                    src={mushroom.image}
                    alt={mushroom.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-2xl text-forest-green mb-2">
                    {mushroom.name}
                  </h3>
                  <p className="text-sm italic text-gray-500 mb-3">
                    {mushroom.latin}
                  </p>
                  <p className="text-gray-700">
                    {mushroom.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-center mt-12"
          >
            <Link href="/produits" className="btn-primary">
              Voir Tous Nos Produits
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Farm Story Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="heading-secondary">Notre Histoire</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Champisphère est née d'une passion pour les champignons et d'un engagement
                profond envers l'agriculture locale et durable. Située à Forbach, notre ferme
                combine techniques modernes et respect des cycles naturels.
              </p>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Nous cultivons nos champignons dans des conditions optimales, en utilisant
                des substrats naturels et en maintenant un environnement parfaitement contrôlé
                pour garantir qualité et saveur exceptionnelles.
              </p>
              <Link href="/a-propos" className="text-primary hover:text-forest-green font-semibold text-lg">
                En savoir plus →
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-96 rounded-lg overflow-hidden shadow-2xl"
            >
              <Image
                src="https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=800&q=80"
                alt="Notre ferme"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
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
            <h2 className="font-serif text-4xl md:text-5xl mb-6">
              Prêt à Découvrir Nos Champignons ?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Contactez-nous pour passer commande ou visiter notre ferme
            </p>
            <Link href="/contact" className="bg-white text-forest-green hover:bg-earth-cream font-semibold py-3 px-8 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl inline-block">
              Nous Contacter
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
