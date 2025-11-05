import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-forest-green text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="font-serif text-2xl mb-4">Champisphère</h3>
            <p className="text-sm opacity-90">
              Ferme de champignons artisanale à Forbach, cultivant des champignons frais
              et de qualité depuis le cœur de la France.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Liens Rapides</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/produits" className="text-sm hover:text-primary transition-colors">
                  Nos Produits
                </Link>
              </li>
              <li>
                <Link href="/a-propos" className="text-sm hover:text-primary transition-colors">
                  À Propos
                </Link>
              </li>
              <li>
                <Link href="/recettes" className="text-sm hover:text-primary transition-colors">
                  Recettes
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact</h4>
            <ul className="space-y-2 text-sm opacity-90">
              <li>📍 Forbach, France</li>
              <li>📧 contact@champisphere.fr</li>
              <li>📞 +33 (0)1 23 45 67 89</li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Horaires</h4>
            <ul className="space-y-2 text-sm opacity-90">
              <li>Lundi - Vendredi: 9h - 18h</li>
              <li>Samedi: 9h - 13h</li>
              <li>Dimanche: Fermé</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-8 text-center text-sm opacity-80">
          <p>&copy; {new Date().getFullYear()} Champisphère. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
