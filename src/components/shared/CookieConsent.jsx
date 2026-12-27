import React, { useState, useEffect } from "react";

const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Função para verificar o status do cookie
  const checkCookieConsent = () => {
    const cookieConsent = document.cookie.split("; ").find(row => row.startsWith("cookieConsent="));
    return cookieConsent ? cookieConsent.split("=")[1] : null;
  };

  useEffect(() => {
    const consentStatus = checkCookieConsent();
    if (consentStatus !== "true" && consentStatus !== "false") {
      setIsVisible(true); // Exibir o banner se não houver consentimento
    }
  }, []);

  const acceptCookies = () => {
    document.cookie = "cookieConsent=true; max-age=" + 60 * 60 * 24 * 30; // 30 dias
    setIsVisible(false); // Ocultar o banner
  };

  const declineCookies = () => {
    document.cookie = "cookieConsent=false; max-age=" + 60 * 60 * 24 * 30; // 30 dias
    setIsVisible(false); // Ocultar o banner
  };

  if (!isVisible) return null; // Não renderiza nada se o banner não for visível

  return (
    <div className="fixed inset-x-3 bottom-3 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:w-[min(92vw,720px)] rounded-2xl bg-[#1c1c1c]/90 backdrop-blur-md text-white p-4 z-[100] shadow-xl">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
        <p className="text-sm text-white/90 text-center sm:text-left m-0">
          Este site utiliza cookies para melhorar sua experiência. Você aceita o uso de cookies?
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            onClick={acceptCookies}
            className="rounded-full bg-[#c1a192] px-5 py-2 text-sm text-[#1c1c1c] hover:bg-white transition-colors"
          >
            Aceitar
          </button>
          <button
            onClick={declineCookies}
            className="rounded-full border border-white/40 px-5 py-2 text-sm text-white hover:bg-white/10 transition-colors"
          >
            Recusar
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
