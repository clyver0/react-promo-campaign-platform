import { FaFacebook, FaYoutube, FaInstagram } from "react-icons/fa6";
import { useQuery } from "@tanstack/react-query";
import api from "../services/api";

export const useSiteInfo = () => {
  const {
    data: campaignData,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["campaignData"],
    queryFn: async () => {
      const data = await api.get("/campaign");
      return data;
    },
  });

  const url = window.location.hostname;

  const videoLinktoEmbed = (link) => {
    if (!link) return "";
    let result = "https://www.youtube.com/embed/";

    // Embed	https://www.youtube.com/embed/dQw4w9WgXcQ
    const isEmbed = link.includes("embed");
    isEmbed && (result = link);

    // URL normal	https://www.youtube.com/watch?v=dQw4w9WgXcQ
    const isCommon = link.includes("watch?v=");
    isCommon && (result += link.split("watch?v=")[1]);

    // URL curta	https://youtu.be/dQw4w9WgXcQ
    const isShortened = link.includes("youtu.be/");
    isShortened && (result += link.split("youtu.be/")[1]);

    return result.trim();
  };

  const isLink = (link) => {
    if (!link) return "";
    const isLink = link.includes("https://") || link.includes("http://");
    if (isLink) return link;
    else return "";
  };

  const whatsappNumber = campaignData?.wpp_atendimento;
  const whatsappDigits = whatsappNumber?.replace(/\D/g, "") || "";
  const whatsappFullNumber =
    whatsappDigits && !whatsappDigits.startsWith("55")
      ? `55${whatsappDigits}`
      : whatsappDigits;
  const videoFormatted = videoLinktoEmbed(campaignData?.link_video);
  const campaignNameFormatted = campaignData?.nome_campanha?.trim() || "";
  const rcFormatted = isLink(campaignData?.rede_rc);
  const instaFormatted = isLink(campaignData?.rede_instagram);
  const faceFormatted = isLink(campaignData?.rede_facebook);
  const ytFormatted = isLink(campaignData?.rede_youtube);

  const isDemoMode = import.meta.env.VITE_DEMO_MODE === "true";
  const baseArquivos = isDemoMode ? "/arquivos" : `https://${url}/public/arquivos`;

  return {
    campaignName: campaignNameFormatted,
    rcSite: rcFormatted,
    sac: {
      email: campaignData?.email_sac,
      whatsapp: whatsappNumber,
      whatsappLink: whatsappFullNumber
        ? `https://wa.me/${whatsappFullNumber}?text=${encodeURIComponent(`Olá, gostaria de saber mais sobre a promoção ${campaignNameFormatted}`)}`
        : null,
    },
    video: videoFormatted,
    clientWebsite: campaignData?.site_cliente,
    politica: `${baseArquivos}/politica-de-privacidade.pdf`,
    regulamento: {
      sorteio: `${baseArquivos}/regulamento-sorteio.pdf`,
      valeBrinde: `${baseArquivos}/regulamento-vale-brinde.pdf`,
    },
    socialLinks: [
      campaignData?.rede_instagram && {
        name: "Instagram",
        url: instaFormatted,
        icon: <FaInstagram />,
      },

      campaignData?.rede_facebook && {
        name: "Facebook",
        url: faceFormatted,
        icon: <FaFacebook />,
      },

      campaignData?.rede_youtube && {
        name: "Youtube",
        url: ytFormatted,
        icon: <FaYoutube />,
      },
    ].filter(Boolean),

    isLoading,
    error,
  };
};
