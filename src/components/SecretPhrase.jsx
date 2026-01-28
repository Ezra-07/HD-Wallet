import { useWallet } from "@/context/walletContext";
import { toast } from "sonner";
import { Copy } from "lucide-react";
export default function SecretPhrase() {
  const {mnemonic}=useWallet(); 
  const words = mnemonic.split(" ");

  const handleCopy = async () => {
    await navigator.clipboard.writeText(mnemonic);
    toast.success("Secret phrase copied to clipboard");
  };

  return (
    <div
      onClick={handleCopy}
      className="relative cursor-pointer rounded-2xl border border-border bg-background p-6"
    >
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-semibold">Your Secret Phrase</h2>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {words.map((word, index) => (
          <div
            key={index}
            className="rounded-xl bg-muted px-4 py-3 text-sm font-medium"
          >
            {word}
          </div>
        ))}
      </div>
      <p className="flex items-center gap-1.5 mt-4 text-xs text-muted-foreground">
        <Copy/>Click anywhere to copy (copy it and save it at safe place, once lost it cannot be recovered)
      </p>
    </div>
  );
}
