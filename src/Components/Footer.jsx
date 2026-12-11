import { Button } from "./Button";
import { Logo } from "./Logo";
import { FaWhatsapp } from "react-icons/fa6";
import { ModalPDF } from "./ModalPDF";
import { useState, useEffect } from "react";
import { useSiteInfo } from "../data/siteInfo.jsx";

export const Footer = () => {
  const [textoLegal, setTextoLegal] = useState("");
  const url = window.location.hostname;

  const { sac, politica, regulamento, socialLinks, isLoading, campaignName, rcSite } = useSiteInfo();

  useEffect(() => {
    if (import.meta.env.VITE_DEMO_MODE === "true") {
      setTextoLegal(
        "Versão de demonstração para portfólio. Os dados exibidos nesta aplicação são fictícios e simulados localmente no navegador."
      );
      return;
    }

    fetch(`https://${url}/public/arquivos/textolegal.txt`)
      .then((res) => res.text())
      .then(setTextoLegal)
      .catch(() => setTextoLegal(""));
  }, []);

  if (isLoading) {
    return null;
  }

  return (
    <footer className="section-home footer">
      <section className="wrapper-home footer-section">
        <div className="footer-duvidas">
          <h3 className="footer-duvidas-title">Ficou com dúvidas?</h3>

          <div className="footer-duvidas-wrapper">
            <div className="footer-faq">
              <p className="footer-suporte-title">
                Tire suas dúvidas em{" "}
                <span className="footer-highlight">nosso FAQ</span>
              </p>

              <Button
                fill="outline"
                color="primary"
                link="/duvidas/"
                target="_blank"
                icon={true}
              >
                Tire suas dúvidas
              </Button>
            </div>

            <div className="footer-suporte">
              <p className="footer-faq-title">
                Ou entre em contato com{" "}
                <span className="footer-highlight">Nosso Suporte!</span>
              </p>

              <p>
                Atendimento de segunda a Sexta-feira das 08:30 às 17h30, exceto
                feriados (horário de Brasília).
              </p>

              {sac.whatsapp && (
                <Button
                className="footer-button-whatsapp"
                  fill="outline"
                  color="primary"
                  link={sac.whatsappLink}
                  target="_blank"
                >
                  <span className="footer-button-whatsapp-span">{sac.whatsapp}</span>
                  <FaWhatsapp />
                </Button>
              )}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-middle">
            <div className="footer-logo">
              <p className="footer-logo">Acesse Nossas Redes</p>

              <div className="footer-social">
                {socialLinks
                  .filter((item) => item.url)
                  .map((item) => {
                    return (
                      <Button
                        key={item.name}
                        className="footer-btn-social"
                        color="secondary"
                        fill="transparent"
                        link={item.url}
                        target="_blank"
                        ariaLabel={item.name}
                      >
                        {item.icon}
                      </Button>
                    );
                  })}
              </div>
            </div>

            <div className="footer-bottom-buttons">
              {regulamento && (
                <ModalPDF
                  title="Regulamento"
                  PdfTitles={["sorteio", "vale-brinde"]}
                  files={[regulamento.sorteio, regulamento.valeBrinde]}
                  color="white"
                />
              )}

              {politica && (
                <ModalPDF
                  title="Política de Privacidade"
                  PdfTitles={["política de privacidade"]}
                  files={[politica]}
                  color="white"
                />
              )}
            </div>

            <div className="footer-logo">
              <p>Reprodução e Realização</p>

              <a
                href="https://apas.com.br/"
                target="_blank"
                rel="noreferrer"
              >
                <Logo primary alt="Logo" />
              </a>
            </div>

            <div className="footer-logo">
              <p>Administração e Realização</p>

              <a
                href={rcSite}
                target="_blank"
                rel="noreferrer"
              >
                <img
                  src="/images/base/logo-rc-trade-mkt.png"
                  alt="Logo Rodapé"
                />
              </a>
            </div>
          </div>

          <p className="footer-texto-legal">{textoLegal}</p>
        </div>
      </section>
    </footer>
  );
};
