import { useEffect, useState } from "react";
import api from "../../../services/api";

export function embedVideo(url) {
  if (!url) return "";

  try {
    const endereco = new URL(url);
    const host = endereco.hostname.replace(/^www\./, "");

    if (host === "youtu.be") {
      const id = endereco.pathname.split("/").filter(Boolean)[0];
      return id ? `https://www.youtube.com/embed/${id}` : url;
    }

    if (host === "youtube.com" || host === "m.youtube.com") {
      if (endereco.pathname.startsWith("/embed/")) return url;
      const id = endereco.searchParams.get("v");
      return id ? `https://www.youtube.com/embed/${id}` : url;
    }
  } catch {
    return url;
  }

  return url;
}

export function useVideo() {
  const [campanha, setCampanha] = useState(undefined);

  useEffect(() => {
    let vivo = true;

    api
      .get("/campaign")
      .then((data) => {
        if (vivo) setCampanha(data ?? null);
      })
      .catch((err) => {
        console.error("ops! ocorreu um erro" + err);
        if (vivo) setCampanha(null);
      });

    return () => {
      vivo = false;
    };
  }, []);

  const link = campanha?.link_video || "";

  return {
    link,
    embed: embedVideo(link),
    campanha: campanha ?? null,
    pronto: campanha !== undefined,
  };
}
