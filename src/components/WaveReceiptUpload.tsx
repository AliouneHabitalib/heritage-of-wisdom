import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2, Upload } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp", "application/pdf"];

const WaveReceiptUpload = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [receipt, setReceipt] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!receipt) {
      setError("Sélectionnez votre reçu Wave.");
      return;
    }

    if (!ACCEPTED_TYPES.includes(receipt.type) || receipt.size > MAX_FILE_SIZE) {
      setError("Utilisez une image JPG, PNG, WebP ou un PDF de 5 Mo maximum.");
      return;
    }

    setIsSubmitting(true);

    try {
      const body = new FormData();
      body.append("email", email);
      body.append("receipt", receipt);

      const { data, error: invokeError } = await supabase.functions.invoke("submit-wave-receipt", {
        body,
      });

      if (invokeError || !data?.order_id) {
        throw new Error("Receipt submission failed");
      }

      navigate(`/paiement-succes?ref=${data.order_id}&provider=wave`);
    } catch {
      setError("Le reçu n’a pas pu être envoyé. Vérifiez le fichier et réessayez.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-xl border border-primary/20 bg-background/60 p-5 space-y-4">
      <div>
        <h4 className="font-display text-xl text-foreground">Vous avez payé ? Déposez votre reçu</h4>
        <p className="text-sm text-muted-foreground mt-1">
          Le téléchargement sera débloqué après confirmation de votre paiement.
        </p>
      </div>

      <div className="space-y-2 text-left">
        <Label htmlFor="receipt-email">Votre adresse email</Label>
        <Input
          id="receipt-email"
          type="email"
          autoComplete="email"
          required
          maxLength={255}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="vous@exemple.com"
        />
      </div>

      <div className="space-y-2 text-left">
        <Label htmlFor="wave-receipt">Reçu Wave</Label>
        <Input
          id="wave-receipt"
          type="file"
          required
          accept="image/jpeg,image/png,image/webp,application/pdf"
          onChange={(event) => {
            setReceipt(event.target.files?.[0] ?? null);
            setError(null);
          }}
          className="h-auto cursor-pointer py-2 file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-primary/10 file:px-3 file:py-2 file:text-primary"
        />
        <p className="text-xs text-muted-foreground">JPG, PNG, WebP ou PDF · 5 Mo maximum</p>
      </div>

      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-3 px-6 font-display font-semibold bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg transition-all flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Upload className="w-5 h-5" />}
        {isSubmitting ? "Envoi du reçu..." : "Envoyer mon reçu"}
      </button>

      <p className="text-center text-muted-foreground text-xs">
        Votre reçu reste privé et sert uniquement à vérifier votre paiement.
      </p>
    </form>
  );
};

export default WaveReceiptUpload;
