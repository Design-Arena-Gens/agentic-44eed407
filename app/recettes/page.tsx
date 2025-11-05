"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

export default function RecettesPage() {
  const [selectedCategory, setSelectedCategory] = useState("Toutes");

  const categories = ["Toutes", "Entrées", "Plats", "Végétarien"];

  const recipes = [
    {
      name: "Poêlée de Pleurotes à l'Ail",
      category: "Entrées",
      time: "15 min",
      difficulty: "Facile",
      servings: "4 personnes",
      image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=800&q=80",
      ingredients: [
        "400g de pleurotes gris",
        "3 gousses d'ail",
        "2 cuillères à soupe d'huile d'olive",
        "Persil frais",
        "Sel et poivre"
      ],
      steps: [
        "Nettoyer les pleurotes et les couper en morceaux",
        "Faire chauffer l'huile d'olive dans une poêle",
        "Ajouter l'ail émincé et faire revenir 1 minute",
        "Ajouter les champignons et cuire 8-10 minutes",
        "Assaisonner, parsemer de persil et servir"
      ]
    },
    {
      name: "Risotto aux Crinières de Lion",
      category: "Plats",
      time: "40 min",
      difficulty: "Moyen",
      servings: "4 personnes",
      image: "https://images.unsplash.com/photo-1476124369491-f423624ffbb6?w=800&q=80",
      ingredients: [
        "300g de crinière de lion",
        "300g de riz arborio",
        "1L de bouillon de légumes",
        "100ml de vin blanc",
        "50g de parmesan",
        "1 oignon",
        "Beurre et huile d'olive"
      ],
      steps: [
        "Faire suer l'oignon émincé dans beurre et huile",
        "Ajouter le riz et nacrer pendant 2 minutes",
        "Déglacer au vin blanc",
        "Ajouter le bouillon louche par louche en remuant",
        "Faire revenir la crinière de lion à part",
        "Incorporer les champignons et le parmesan en fin de cuisson"
      ]
    },
    {
      name: "Steaks de King Oyster Grillés",
      category: "Plats",
      time: "20 min",
      difficulty: "Facile",
      servings: "2 personnes",
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80",
      ingredients: [
        "4 gros pleurotes du panicaut",
        "3 cuillères à soupe de sauce soja",
        "2 cuillères à soupe d'huile de sésame",
        "1 cuillère à café de miel",
        "Gingembre frais râpé",
        "Graines de sésame"
      ],
      steps: [
        "Couper les champignons en tranches épaisses",
        "Mélanger sauce soja, huile, miel et gingembre",
        "Mariner les champignons 10 minutes",
        "Griller à feu vif 3-4 minutes de chaque côté",
        "Parsemer de graines de sésame et servir"
      ]
    },
    {
      name: "Soupe Miso aux Shiitakes",
      category: "Entrées",
      time: "25 min",
      difficulty: "Facile",
      servings: "4 personnes",
      image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&q=80",
      ingredients: [
        "200g de shiitakes",
        "4 cuillères à soupe de pâte miso",
        "1L d'eau ou dashi",
        "200g de tofu soyeux",
        "2 oignons verts",
        "Algue wakame"
      ],
      steps: [
        "Faire tremper l'algue wakame",
        "Chauffer le dashi et ajouter les shiitakes émincés",
        "Cuire 5 minutes",
        "Diluer le miso dans un peu de bouillon",
        "Ajouter le tofu en cubes, le miso et l'algue",
        "Ne pas faire bouillir, garnir d'oignons verts"
      ]
    },
    {
      name: "Tarte aux Pleurotes et Fromage de Chèvre",
      category: "Végétarien",
      time: "45 min",
      difficulty: "Moyen",
      servings: "6 personnes",
      image: "https://images.unsplash.com/photo-1619096252214-ef06c45683e3?w=800&q=80",
      ingredients: [
        "1 pâte brisée",
        "400g de pleurotes mélangés",
        "200g de fromage de chèvre",
        "3 œufs",
        "200ml de crème fraîche",
        "Thym frais",
        "Noix concassées"
      ],
      steps: [
        "Faire revenir les champignons jusqu'à évaporation de l'eau",
        "Étaler la pâte dans un moule",
        "Disposer les champignons et le chèvre émietté",
        "Battre œufs et crème, assaisonner",
        "Verser sur la garniture",
        "Cuire 35 min à 180°C, parsemer de thym et noix"
      ]
    },
    {
      name: "Salade de Pleurotes Jaunes Croquants",
      category: "Entrées",
      time: "15 min",
      difficulty: "Facile",
      servings: "4 personnes",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80",
      ingredients: [
        "300g de pleurotes jaunes",
        "Mesclun de salade",
        "Tomates cerises",
        "Parmesan en copeaux",
        "Huile d'olive et vinaigre balsamique",
        "Pignons de pin torréfiés"
      ],
      steps: [
        "Faire sauter les pleurotes rapidement pour les garder croquants",
        "Préparer la salade avec le mesclun et les tomates",
        "Ajouter les champignons encore tièdes",
        "Assaisonner avec huile et vinaigre",
        "Garnir de parmesan et pignons"
      ]
    }
  ];

  const filteredRecipes = selectedCategory === "Toutes"
    ? recipes
    : recipes.filter(recipe => recipe.category === selectedCategory);

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1547592180-85f173990554?w=1920&q=80"
            alt="Recettes"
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
            Nos Recettes
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl"
          >
            Inspirez-vous avec nos champignons
          </motion.p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  selectedCategory === category
                    ? "bg-primary text-white shadow-lg"
                    : "bg-earth-cream text-gray-700 hover:bg-primary hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Recipes Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredRecipes.map((recipe, idx) => (
              <motion.article
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white rounded-lg overflow-hidden shadow-lg card-hover"
              >
                <div className="relative h-64">
                  <Image
                    src={recipe.image}
                    alt={recipe.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-sm font-semibold text-forest-green">
                    {recipe.time}
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-gray-500">{recipe.category}</span>
                    <span className="text-sm text-gray-500">{recipe.difficulty}</span>
                  </div>

                  <h3 className="font-serif text-2xl text-forest-green mb-2">
                    {recipe.name}
                  </h3>

                  <p className="text-sm text-gray-600 mb-4">
                    🍽️ {recipe.servings}
                  </p>

                  <div className="border-t pt-4">
                    <h4 className="font-semibold text-forest-green mb-2">Ingrédients:</h4>
                    <ul className="text-sm text-gray-700 space-y-1 mb-4">
                      {recipe.ingredients.slice(0, 3).map((ingredient, iidx) => (
                        <li key={iidx}>• {ingredient}</li>
                      ))}
                      {recipe.ingredients.length > 3 && (
                        <li className="text-primary">+ {recipe.ingredients.length - 3} ingrédients</li>
                      )}
                    </ul>

                    <h4 className="font-semibold text-forest-green mb-2">Préparation:</h4>
                    <ol className="text-sm text-gray-700 space-y-1">
                      {recipe.steps.slice(0, 2).map((step, sidx) => (
                        <li key={sidx}>{sidx + 1}. {step}</li>
                      ))}
                      {recipe.steps.length > 2 && (
                        <li className="text-primary">+ {recipe.steps.length - 2} étapes</li>
                      )}
                    </ol>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Tips Section */}
      <section className="section-padding bg-earth-cream">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="heading-secondary text-center mb-12">
              Conseils de Préparation
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  title: "Nettoyage",
                  icon: "💧",
                  tip: "Évitez de laver vos champignons sous l'eau. Utilisez plutôt un pinceau doux ou un chiffon humide pour enlever les impuretés."
                },
                {
                  title: "Conservation",
                  icon: "🧊",
                  tip: "Conservez vos champignons au réfrigérateur dans un sac en papier. Ils se conservent 5-7 jours après réception."
                },
                {
                  title: "Cuisson",
                  icon: "🔥",
                  tip: "Cuisez vos champignons à feu vif pour une belle coloration. Évitez de les entasser dans la poêle."
                },
                {
                  title: "Marinade",
                  icon: "✨",
                  tip: "Les champignons absorbent bien les saveurs. N'hésitez pas à les mariner avant cuisson pour plus de goût."
                }
              ].map((tip, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="bg-white p-6 rounded-lg shadow-md"
                >
                  <div className="flex items-start gap-4">
                    <div className="text-4xl">{tip.icon}</div>
                    <div>
                      <h3 className="font-semibold text-xl text-forest-green mb-2">
                        {tip.title}
                      </h3>
                      <p className="text-gray-700">{tip.tip}</p>
                    </div>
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
              Essayez Nos Champignons
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Commandez dès maintenant pour réaliser ces délicieuses recettes
            </p>
            <a
              href="/contact"
              className="bg-white text-forest-green hover:bg-earth-cream font-semibold py-3 px-8 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl inline-block"
            >
              Commander
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
