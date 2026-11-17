import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";

import api from "../../../src/services/api";
import { AccordionCustom } from "../Accordion/custom";
import { SelectCategoriaFaq } from "../Duvidas/SelectCategoriaFaq";

export const Faq = () => {
  const [selectValue, setSelectValue] = useState("");
  const [openAccordion, setOpenAccordion] = useState(null);

  const {
    data: faqData = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["faq"],
    queryFn: () => api.get("/faq"),
  });

  useEffect(() => {
    if (faqData.length > 0 && !selectValue) {
      setSelectValue(faqData[0].ds_nome_categoria);
    }
  }, [faqData, selectValue]);

  const handleAccordionClick = (index) => {
    setOpenAccordion((prev) =>
      prev === index ? null : index
    );
  };

  const filteredFaq = faqData.filter(
    (question) =>
      question.ds_nome_categoria === selectValue
  );

  const categoryFaq = [
    ...new Set(
      faqData.map((faq) => faq.ds_nome_categoria)
    ),
  ];

  if (isLoading) {
    return <p className="text-pri-text animate-pulse duration-300 ease-in-out">Carregando...</p>;
  }

  if (error) {
    return <p className="text-pri-text">Não foi possível carregar as dúvidas.</p>;
  }

  return (
    <>
      <SelectCategoriaFaq
        value={selectValue}
        onChange={(e) => {
          setSelectValue(e.target.value);
          setOpenAccordion(null);
        }}
        name="faq"
        options={categoryFaq}
        optionDefault="Selecione um assunto"
      />

      {filteredFaq.map((question, index) => {
        const isOtherQuestions =
          question.ds_pergunta.toLowerCase() ===
          "o que eu faço no caso de outras dúvidas?";

        return (
          <AccordionCustom
            key={index}
            titleButton={question.ds_pergunta}
            onClick={() => handleAccordionClick(index)}
            open={index === openAccordion}
            backgroundColor="!bg-none"
            textColor="!text-pri-700"
            className="duvidas-question w-full"
            contentClassName="duvidas-question-answer"
            buttonClass="duvidas-question"
          >
            {isOtherQuestions ? (
              <p className="duvidas-question-answer">
                Em caso de outras dúvida e controvérsias,{" "}
                <a
                  className="transition-all text-pri-900 font-extrabold hover:brightness-105"
                  href="https://wa.me/551126263437?text=Ol%C3%A1%20gostaria%20de%20saber%20sobre%20a%20Promo%C3%A7%C3%A3o%20Marcas%20Campe%C3%A3s%202026"
                  rel="noopener noreferrer"
                >
                  clique aqui
                </a>{" "}
                para entrar em contato com nossa equipe.
              </p>
            ) : (
              <p className="duvidas-question-answer">
                {question.ds_resposta}
              </p>
            )}
          </AccordionCustom>
        );
      })}
    </>
  );
};