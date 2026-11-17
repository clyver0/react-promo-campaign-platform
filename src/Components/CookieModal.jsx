import React, { useState } from "react";
import { useCookies } from "react-cookie";
import { MdInfoOutline } from "react-icons/md";
import { Button } from "./Button";
import Container from "./Container";
import { useContext } from "react";
import { AppContext } from "../data/AppContext";
import { useSiteInfo } from "../data/siteInfo.jsx";

export const CookieModal = () => {
  const { politica } = useSiteInfo();
  const { bgPrimaryTop, setBgPrimaryTop } = useContext(AppContext);
  const [cookies, setCookie] = useCookies(["cookieConsent"]);
  const [showModal, setShowModal] = useState(!cookies.cookieConsent);
  const url = window.location.hostname;

  const handleAcceptCookies = () => {
    setCookie("cookieConsent", true, { path: "/" });
    setShowModal(false);
  };

  // const handleRejectCookies = () => {
  //   setCookie('cookieConsent', false, { path: '/' });
  //   setShowModal(false);
  // };

  return (
    <>
      {showModal && (
        <div className="cookie-wrapper">
          <Container delay={3} className=" cookie-container  " secondary>
            <h2 className="cookie-h2">
              {" "}
              <MdInfoOutline className="cookie-icon" />
              Nós utilizamos cookies
            </h2>
            <p className="cookie-p ">
              Nosso site usa cookies essenciais para garantir um bom
              funcionamento e cookies de rastreamento para entender como você
              interage com ele.
            </p>
            <Button
              link={politica}
              className="cookie-button-lermais "
              target="_blank"
              fill="transparent"
            >
              Ler mais...
            </Button>
            <Button
              icon={true}
              className="cookie-button-accept"
              onClick={handleAcceptCookies}
            >
              Aceitar
            </Button>
          </Container>
        </div>
      )}
    </>
  );
};
