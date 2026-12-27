import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

interface CopyButtonProps {
  value: string;
  label: string;
}

export function CopyButton({ value, label }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* Буфер обмена может быть ограничен политикой браузера */
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      title={copied ? 'Скопировано' : `Скопировать ${label}`}
      aria-label={copied ? 'Скопировано' : `Скопировать ${label}`}
      className="inline-flex items-center gap-1 rounded-full border border-white/14 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-[#98AEB9] transition-colors duration-300 hover:border-white/35 hover:text-white"
    >
      {copied ? (
        <>
          <Check className="h-3 w-3 text-[#6CECEC]" aria-hidden="true" />
          <span className="text-[#6CECEC]">Скопировано</span>
        </>
      ) : (
        <>
          <Copy className="h-3 w-3" aria-hidden="true" />
          <span>Копировать</span>
        </>
      )}
    </button>
  );
}
