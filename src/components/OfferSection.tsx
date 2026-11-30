import { motion } from "framer-motion";
import { Download, Gift, BookOpen, Waves, ExternalLink, MessageCircle } from "lucide-react";
import bookBanner from "@/assets/oumy-banner2.jpeg";

const WAVE_PAYMENT_URL = "https://pay.wave.com/m/M_sn_Aix0xKrbNhnP/c/sn/";
const WHATSAPP_DELIVERY_URL = `https://wa.me/221772292392?text=${encodeURIComponent(
  "Bonjour, je viens de payer 5 000 FCFA pour le livre La Sagesse d'une Mère. Je vous envoie mon reçu Wave pour recevoir mon PDF.",
)}`;

const OfferSection = () => {
  return (
    <section id="offre" className="py-24 lg:py-32 bg-gradient-warm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-primary tracking-[0.2em] uppercase text-sm mb-4">
            Offre spéciale
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl">
            Obtenez votre <span className="italic text-primary">exemplaire</span> aujourd'hui
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="rounded-2xl border border-primary/20 bg-card p-8 lg:p-12 shadow-gold">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div className="flex justify-center">
                <img
                  src={bookBanner}
                  alt="Couverture du livre La Sagesse d'une Mère, l'Héritage d'une Vie"
                  className="w-full rounded-lg shadow-xl"
                />
              </div>

              <div className="space-y-6">
                <h3 className="text-2xl lg:text-3xl font-display">
                  La Sagesse d'une Mère, l'Héritage d'une Vie
                </h3>

                <ul className="space-y-3">
                  {[
                    { icon: Download, text: "Livre numérique au format PDF" },
                    { icon: Gift, text: "Message exclusif de l'auteur inclus" },
                    { icon: BookOpen, text: "Version physique disponible sur demande" },
                  ].map((item) => (
                    <li key={item.text} className="flex items-center gap-3 text-muted-foreground">
                      <item.icon className="w-5 h-5 text-primary flex-shrink-0" />
                      {item.text}
                    </li>
                  ))}
                </ul>

                <div className="pt-4 space-y-4">
                  <div className="flex items-baseline gap-3 mb-2 flex-wrap">
                    <span className="text-4xl font-display font-bold text-primary">5 000 FCFA</span>
                  </div>

                  <motion.a
                    href={WAVE_PAYMENT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full py-4 px-8 text-lg font-display font-semibold bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg shadow-gold transition-all flex items-center justify-center gap-3"
                    aria-label="Payer 5 000 FCFA avec Wave"
                  >
                    <Waves className="w-6 h-6" />
                    Payer avec Wave
                    <ExternalLink className="w-4 h-4" />
                  </motion.a>

                  <p className="text-center text-muted-foreground text-sm mt-3">
                    Après votre paiement, revenez sur cette page pour récupérer votre livre.
                  </p>

                  <a
                    href={WHATSAPP_DELIVERY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-6 font-display font-semibold border border-primary/30 text-primary hover:bg-primary/5 rounded-lg transition-all flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-5 h-5" />
                    J’ai payé : recevoir mon livre
                  </a>

                  <p className="text-center text-muted-foreground text-xs">
                    Envoyez votre reçu Wave sur WhatsApp pour recevoir le PDF.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default OfferSection;
