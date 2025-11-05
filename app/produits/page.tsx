"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function ProduitsPage() {
  const products = [
    {
      name: "Pleurote Gris",
      latin: "Pleurotus ostreatus",
      image: "https://images.unsplash.com/photo-1618164435735-413d3b066c9a?w=800&q=80",
      description: "Le pleurote gris est notre champignon phare. Avec sa texture tendre et sa saveur délicate légèrement anisée, il se marie parfaitement avec tous types de plats.",
      benefits: [
        "Riche en protéines et fibres",
        "Source de vitamines B",
        "Faible en calories",
        "Texture fondante"
      ],
      uses: "Poêlées, soupes, risottos, grillades"
    },
    {
      name: "Crinière de Lion",
      latin: "Hericium erinaceus",
      image: "https://images.unsplash.com/photo-1615485290161-1b8f261c9a26?w=800&q=80",
      description: "Champignon spectaculaire au goût unique rappelant les fruits de mer. Apprécié en gastronomie et pour ses propriétés nutritionnelles exceptionnelles.",
      benefits: [
        "Soutient la santé cognitive",
        "Texture de homard",
        "Riche en antioxydants",
        "Saveur umami prononcée"
      ],
      uses: "Grillé, en steak, sautés, substitut de fruits de mer"
    },
    {
      name: "Pleurote du Panicaut (King Oyster)",
      latin: "Pleurotus eryngii",
      image: "https://images.unsplash.com/photo-1509421388411-e7bc2b520753?w=800&q=80",
      description: "Le roi des pleurotes ! Avec son pied charnu et ferme, il offre une texture incomparable et une saveur riche qui ravit les chefs cuisiniers.",
      benefits: [
        "Texture charnue et ferme",
        "Excellent rôti ou grillé",
        "Riche en ergothionéine",
        "Se conserve bien"
      ],
      uses: "Grillé entier, tranché en médaillons, poêlé, brochettes"
    },
    {
      name: "Pleurote Jaune",
      latin: "Pleurotus citrinopileatus",
      image: "https://images.unsplash.com/photo-1618164436241-4473940d1f5c?w=800&q=80",
      description: "Variété éclatante et élégante, le pleurote jaune séduit par sa couleur vive et sa saveur douce. Parfait pour apporter couleur et raffinement à vos plats.",
      benefits: [
        "Couleur éclatante",
        "Saveur délicate et douce",
        "Riche en caroténoïdes",
        "Aspect visuel unique"
      ],
      uses: "Salades, garnitures, sautés, plats asiatiques"
    },
    {
      name: "Pleurote Rose",
      latin: "Pleurotus djamor",
      image: "https://images.unsplash.com/photo-1622921136084-e90d682ca2ec?w=800&q=80",
      description: "Champignon exotique aux teintes roses magnifiques. Sa saveur est douce avec une note légèrement sucrée, idéal pour surprendre vos convives.",
      benefits: [
        "Couleur rose naturelle",
        "Saveur douce unique",
        "Haute teneur en nutriments",
        "Visuellement spectaculaire"
      ],
      uses: "Plats raffinés, garnitures décoratives, sautés légers"
    },
    {
      name: "Shiitake",
      latin: "Lentinula edodes",
      image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=800&q=80",
      description: "Champignon asiatique emblématique, le shiitake est réputé pour sa saveur umami intense et ses nombreux bienfaits pour la santé.",
      benefits: [
        "Saveur umami puissante",
        "Propriétés immunitaires",
        "Riche en vitamine D",
        "Texture charnue"
      ],
      uses: "Soupes, ramen, wok, sauces, séché pour bouillons"
    }
  ];

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1615486511262-bebe876c4573?w=1920&q=80"
            alt="Nos champignons"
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
            Nos Produits
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl"
          >
            Une sélection de champignons cultivés avec passion
          </motion.p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section-padding bg-earth-cream">
        <div className="max-w-7xl mx-auto">
          <div className="grid gap-12">
            {products.map((product, idx) => (
              <motion.article
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`grid md:grid-cols-2 gap-8 bg-white rounded-lg overflow-hidden shadow-xl ${
                  idx % 2 === 1 ? "md:direction-rtl" : ""
                }`}
              >
                <div className={`relative h-80 md:h-auto ${idx % 2 === 1 ? "md:order-2" : ""}`}>
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className={`p-8 md:p-12 flex flex-col justify-center ${idx % 2 === 1 ? "md:order-1" : ""}`}>
                  <h2 className="font-serif text-3xl md:text-4xl text-forest-green mb-2">
                    {product.name}
                  </h2>
                  <p className="text-sm italic text-gray-500 mb-4">
                    {product.latin}
                  </p>
                  <p className="text-gray-700 mb-6 leading-relaxed">
                    {product.description}
                  </p>

                  <div className="mb-6">
                    <h3 className="font-semibold text-lg text-forest-green mb-3">
                      Bienfaits
                    </h3>
                    <ul className="space-y-2">
                      {product.benefits.map((benefit, bidx) => (
                        <li key={bidx} className="flex items-start">
                          <span className="text-primary mr-2">✓</span>
                          <span className="text-gray-700">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t pt-4">
                    <p className="text-sm text-gray-600">
                      <span className="font-semibold">Utilisations :</span> {product.uses}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Section */}
      <section className="section-padding bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="heading-secondary mb-8">Notre Garantie Qualité</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <div className="text-5xl mb-4">🌿</div>
                <h3 className="font-semibold text-xl mb-2 text-forest-green">100% Naturel</h3>
                <p className="text-gray-700">
                  Cultivés sans pesticides ni produits chimiques
                </p>
              </div>
              <div>
                <div className="text-5xl mb-4">🚚</div>
                <h3 className="font-semibold text-xl mb-2 text-forest-green">Fraîcheur Garantie</h3>
                <p className="text-gray-700">
                  Récoltés et livrés dans les 24 heures
                </p>
              </div>
              <div>
                <div className="text-5xl mb-4">🏆</div>
                <h3 className="font-semibold text-xl mb-2 text-forest-green">Qualité Premium</h3>
                <p className="text-gray-700">
                  Sélection rigoureuse et contrôle qualité constant
                </p>
              </div>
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
              Commandez Nos Champignons Frais
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Contactez-nous pour passer commande ou obtenir plus d'informations
            </p>
            <a
              href="/contact"
              className="bg-white text-forest-green hover:bg-earth-cream font-semibold py-3 px-8 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl inline-block"
            >
              Nous Contacter
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
