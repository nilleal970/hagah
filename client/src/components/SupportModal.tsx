import React, { useState } from 'react';
import {
  Heart,
  Copy,
  Check,
  QrCode,
  Sparkles,
  BookOpen,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { ReaderTheme } from '../BibleReader';

interface SupportModalProps {
  isOpen: boolean;
  onClose: () => void;
  readerTheme?: ReaderTheme;
}

const PIX_KEY = 'hagahbiblia@gmail.com';
const PIX_BENEFICIARY = 'Projeto Ministerial Hagah Bíblia';

function generatePixPayload(
  key: string,
  name = 'HAGAH BIBLIA',
  city = 'BRASIL',
  txId = 'HAGAH'
): string {
  const gui = '0014br.gov.bcb.pix';
  const keyField = `01${String(key.length).padStart(2, '0')}${key}`;
  const merchantAccount = `26${String(gui.length + keyField.length).padStart(2, '0')}${gui}${keyField}`;
  const merchantName = `59${String(name.length).padStart(2, '0')}${name}`;
  const merchantCity = `60${String(city.length).padStart(2, '0')}${city}`;
  const txIdField = `05${String(txId.length).padStart(2, '0')}${txId}`;
  const additionalData = `62${String(txIdField.length).padStart(2, '0')}${txIdField}`;

  const payloadWithoutCrc =
    '000201' +
    merchantAccount +
    '52040000' +
    '5303986' +
    '5802BR' +
    merchantName +
    merchantCity +
    additionalData +
    '6304';

  let crc = 0xffff;
  for (let i = 0; i < payloadWithoutCrc.length; i++) {
    crc ^= payloadWithoutCrc.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      if ((crc & 0x8000) !== 0) {
        crc = ((crc << 1) ^ 0x1021) & 0xffff;
      } else {
        crc = (crc << 1) & 0xffff;
      }
    }
  }

  const crcHex = crc.toString(16).toUpperCase().padStart(4, '0');
  return payloadWithoutCrc + crcHex;
}

const PIX_PAYLOAD = generatePixPayload(PIX_KEY);

export const SupportModal: React.FC<SupportModalProps> = ({
  isOpen,
  onClose,
  readerTheme = 'light',
}) => {
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const [isPayloadCopied, setIsPayloadCopied] = useState<boolean>(false);
  const [showQrCode, setShowQrCode] = useState<boolean>(false);
  const [qrImageError, setQrImageError] = useState<boolean>(false);

  if (!isOpen) return null;

  const isDark = readerTheme === 'dark';
  const isSepia = readerTheme === 'sepia';

  const handleCopyPix = async () => {
    try {
      await navigator.clipboard.writeText(PIX_KEY);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PIX_KEY;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 3000);
  };

  const handleCopyPayload = async () => {
    try {
      await navigator.clipboard.writeText(PIX_PAYLOAD);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PIX_PAYLOAD;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setIsPayloadCopied(true);
    setTimeout(() => setIsPayloadCopied(false), 3000);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-xs animate-in fade-in duration-200 font-sans"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-lg rounded-3xl border shadow-2xl overflow-hidden flex flex-col max-h-[90vh] transition-colors duration-300 animate-in zoom-in-95 duration-200 ${
          isDark
            ? 'bg-slate-900 border-slate-700 text-slate-100'
            : isSepia
            ? 'bg-[#F6EFE2] border-[#D4C3A3] text-[#2C2013]'
            : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        {/* Cabeçalho Ministerial */}
        <div
          className={`px-6 py-5 border-b flex items-center justify-between gap-3 ${
            isDark
              ? 'bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border-slate-800'
              : isSepia
              ? 'bg-gradient-to-r from-[#EFE4CE] via-[#F4EBD9] to-[#EFE4CE] border-[#DFD1B8]'
              : 'bg-gradient-to-r from-[#0B1E32] via-[#132C47] to-[#0B1E32] border-slate-200 text-white'
          }`}
        >
          <div className="flex items-center gap-3">
            <div
              className={`w-11 h-11 rounded-2xl flex items-center justify-center border shadow-xs ${
                isDark
                  ? 'bg-rose-500/20 border-rose-400/40 text-rose-400'
                  : isSepia
                  ? 'bg-rose-800/15 border-rose-800/30 text-rose-800'
                  : 'bg-rose-500/20 border-rose-400/40 text-rose-300'
              }`}
            >
              <Heart className="w-5 h-5 fill-current" />
            </div>
            <div>
              <span
                className={`text-[10px] font-bold uppercase tracking-widest block ${
                  isDark
                    ? 'text-amber-300'
                    : isSepia
                    ? 'text-amber-900'
                    : 'text-amber-300'
                }`}
              >
                Missão & Mordomia Cristã
              </span>
              <h3
                className={`font-serif-bible font-bold text-xl leading-tight ${
                  isDark
                    ? 'text-white'
                    : isSepia
                    ? 'text-[#2C2013]'
                    : 'text-white'
                }`}
              >
                Apoiar o Hagah Bíblia
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className={`p-2 rounded-xl transition-colors cursor-pointer ${
              isDark
                ? 'text-slate-400 hover:text-white hover:bg-slate-800'
                : isSepia
                ? 'text-[#6E583D] hover:text-[#2C2013] hover:bg-[#E5D7BE]'
                : 'text-slate-300 hover:text-white hover:bg-white/10'
            }`}
            aria-label="Fechar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Corpo do Modal */}
        <div className="p-6 overflow-y-auto space-y-5">
          {/* Propósito Ministerial */}
          <div
            className={`p-4 rounded-2xl border space-y-2 ${
              isDark
                ? 'bg-slate-800/70 border-slate-700/80 text-slate-200'
                : isSepia
                ? 'bg-[#FAF5EB] border-[#DFD1B8] text-[#3B2E1E]'
                : 'bg-slate-50 border-slate-200/80 text-slate-700'
            }`}
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>100% Gratuito, Sem Anúncios e Aberto a Todos</span>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed">
              O <strong>Hagah Bíblia</strong> nasceu com a vocação ministerial de oferecer
              estudo bíblico expositivo profundo, léxico original (Hebraico e Grego),
              comparação de versões e atlas geográfico de forma{' '}
              <strong>totalmente gratuita</strong> para todo o Corpo de Cristo.
            </p>
            <p className="text-xs sm:text-sm leading-relaxed opacity-90">
              Se esta ferramenta tem edificado sua vida devocional e o seu ministério,
              você pode cooperar voluntariamente com a manutenção dos servidores e a
              expansão contínua dos estudos bíblicos.
            </p>
          </div>

          {/* Citação Bíblica */}
          <blockquote
            className={`border-l-3 border-amber-500 pl-3.5 py-1.5 text-xs sm:text-sm italic font-serif-bible rounded-r-xl ${
              isDark
                ? 'bg-amber-950/25 text-slate-300'
                : isSepia
                ? 'bg-[#E9DEC8]/60 text-[#3B2E1E]'
                : 'bg-amber-50/70 text-slate-700'
            }`}
          >
            "Cada um contribua segundo propôs no seu coração; não com tristeza, ou por
            necessidade; porque Deus ama ao que dá com alegria." — 2 Coríntios 9:7
          </blockquote>

          {/* Área de Chave Pix */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-1">
              <label className="text-xs font-bold tracking-wide">
                Chave Pix (E-mail): <span className="font-mono text-amber-600 dark:text-amber-400">{PIX_KEY}</span>
              </label>
              <span className="text-[11px] opacity-65">{PIX_BENEFICIARY}</span>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              <input
                type="text"
                readOnly
                value={PIX_KEY}
                onClick={(e) => (e.target as HTMLInputElement).select()}
                className={`flex-1 px-4 py-3 rounded-xl border font-mono text-xs sm:text-sm font-bold select-all focus:outline-none ${
                  isDark
                    ? 'bg-slate-950 border-slate-700 text-amber-300'
                    : isSepia
                    ? 'bg-[#FAF5EB] border-[#C8B594] text-[#2C2013]'
                    : 'bg-slate-100 border-slate-200 text-slate-900'
                }`}
              />

              <button
                type="button"
                onClick={handleCopyPix}
                className={`px-4 py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm whitespace-nowrap ${
                  isCopied
                    ? 'bg-emerald-600 text-white'
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
              >
                {isCopied ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Chave Pix Copiada!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copiar Chave Pix</span>
                  </>
                )}
              </button>
            </div>

            {isCopied && (
              <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 animate-in fade-in duration-150">
                <Check className="w-3.5 h-3.5" />
                <span>
                  Chave Pix ({PIX_KEY}) copiada com sucesso! Abra o aplicativo do seu banco para concluir.
                </span>
              </p>
            )}
          </div>

          {/* Alternador de QR Code Pix */}
          <div className="pt-1">
            <button
              type="button"
              onClick={() => setShowQrCode((prev) => !prev)}
              className={`w-full py-2.5 px-4 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                isDark
                  ? 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200'
                  : isSepia
                  ? 'bg-[#E9DEC8] hover:bg-[#DECDB0] border-[#D4C3A3] text-[#2C2013]'
                  : 'bg-slate-100 hover:bg-slate-200/80 border-slate-200 text-slate-800'
              }`}
            >
              <QrCode className="w-4 h-4 text-amber-600" />
              <span>{showQrCode ? 'Ocultar QR Code Pix' : 'Exibir QR Code Pix'}</span>
            </button>

            {showQrCode && (
              <div
                className={`mt-3 p-5 rounded-2xl border flex flex-col items-center text-center space-y-3 animate-in fade-in duration-200 ${
                  isDark
                    ? 'bg-slate-950/80 border-slate-800'
                    : isSepia
                    ? 'bg-[#FAF5EB] border-[#DFD1B8]'
                    : 'bg-slate-50 border-slate-200'
                }`}
              >
                {/* QR Code Dinâmico/Estático para a chave hagahbiblia@gmail.com */}
                <div className="p-3 bg-white rounded-2xl border border-slate-200 shadow-sm">
                  {!qrImageError ? (
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&margin=6&data=${encodeURIComponent(
                        PIX_PAYLOAD
                      )}`}
                      alt={`QR Code Pix para ${PIX_KEY}`}
                      className="w-40 h-40 object-contain"
                      onError={() => setQrImageError(true)}
                    />
                  ) : (
                    <svg
                      viewBox="0 0 120 120"
                      className="w-40 h-40 text-slate-900"
                      fill="currentColor"
                      role="img"
                      aria-label="QR Code Pix Hagah Bíblia"
                    >
                      <path d="M10 10h30v30H10V10zm5 5v20h20V15H15zm5 5h10v10H20V20z" />
                      <path d="M80 10h30v30H80V10zm5 5v20h20V15H85zm5 5h10v10H90V20z" />
                      <path d="M10 80h30v30H10V80zm5 5v20h20V85H15zm5 5h10v10H20V90z" />
                      <rect x="48" y="12" width="6" height="6" />
                      <rect x="60" y="12" width="12" height="6" />
                      <rect x="48" y="24" width="12" height="6" />
                      <rect x="66" y="24" width="6" height="12" />
                      <rect x="48" y="36" width="6" height="12" />
                      <rect x="12" y="48" width="12" height="6" />
                      <rect x="30" y="48" width="12" height="6" />
                      <rect x="12" y="60" width="6" height="12" />
                      <rect x="24" y="58" width="12" height="6" />
                      <rect x="36" y="66" width="12" height="6" />
                      <rect x="52" y="52" width="16" height="16" rx="3" fill="#2563EB" />
                      <rect x="57" y="57" width="6" height="6" fill="#FFFFFF" />
                      <rect x="76" y="48" width="12" height="6" />
                      <rect x="94" y="48" width="14" height="6" />
                      <rect x="82" y="60" width="6" height="12" />
                      <rect x="94" y="60" width="12" height="6" />
                      <rect x="48" y="76" width="12" height="6" />
                      <rect x="66" y="76" width="6" height="12" />
                      <rect x="78" y="78" width="18" height="6" />
                      <rect x="48" y="90" width="6" height="18" />
                      <rect x="60" y="96" width="12" height="12" />
                      <rect x="78" y="90" width="12" height="6" />
                      <rect x="96" y="84" width="12" height="12" />
                      <rect x="84" y="102" width="24" height="6" />
                    </svg>
                  )}
                </div>

                <div className="space-y-1 w-full">
                  <p className="text-xs font-bold">
                    Chave Pix (E-mail): {PIX_KEY}
                  </p>
                  <p className="text-[11px] opacity-70">
                    Escaneie o QR Code no aplicativo do seu banco ou utilize o código Pix Copia e Cola abaixo:
                  </p>
                </div>

                {/* Payload Formatado Padrão Pix (EMVCo BRCode) */}
                <div className="w-full space-y-1.5 text-left">
                  <span className="text-[10px] font-bold uppercase tracking-wider opacity-70 block">
                    Payload Pix Copia e Cola (Padrão BCB)
                  </span>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="text"
                      readOnly
                      value={PIX_PAYLOAD}
                      onClick={(e) => (e.target as HTMLInputElement).select()}
                      className={`flex-1 px-2.5 py-2 rounded-lg border font-mono text-[10px] select-all focus:outline-none ${
                        isDark
                          ? 'bg-slate-900 border-slate-700 text-slate-300'
                          : isSepia
                          ? 'bg-[#F3E9D8] border-[#C8B594] text-[#3B2E1E]'
                          : 'bg-white border-slate-200 text-slate-700'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={handleCopyPayload}
                      className={`px-3 py-2 rounded-lg text-[11px] font-bold flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap ${
                        isPayloadCopied
                          ? 'bg-emerald-600 text-white'
                          : isDark
                          ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                          : isSepia
                          ? 'bg-[#E5D7BE] hover:bg-[#D8C5A4] text-[#2C2013]'
                          : 'bg-slate-200 hover:bg-slate-300 text-slate-800'
                      }`}
                    >
                      {isPayloadCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copiar Código</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Rodapé de Gratidão */}
        <div
          className={`px-6 py-3.5 border-t flex items-center justify-between text-[11px] opacity-80 ${
            isDark
              ? 'bg-slate-950/60 border-slate-800'
              : isSepia
              ? 'bg-[#EFE4CE]/70 border-[#DFD1B8]'
              : 'bg-slate-50 border-slate-200/80'
          }`}
        >
          <span className="flex items-center gap-1.5 font-medium">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>Doação espontânea e 100% destinada ao projeto</span>
          </span>
          <span className="flex items-center gap-1 font-serif-bible italic">
            <BookOpen className="w-3.5 h-3.5" /> Soli Deo Gloria
          </span>
        </div>
      </div>
    </div>
  );
};

