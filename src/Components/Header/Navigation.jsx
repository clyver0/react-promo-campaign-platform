import { Button } from "../Button";
import { publicLinks } from "../../LinksNavigation";
import { useContext } from "react";
import { AppContext } from "../../data/AppContext";

export const Navigation = ({ onToggle, onClick }) => {
  const { bgPrimaryTop } = useContext(AppContext);
  return (
    <div className="header-navigation">
      {publicLinks.map((item) => {
        const words = item.name.trim().split(/\s+/);
        const label = words.length === 2 ? words.join("\n") : item.name;

        return (
          <div className="w-full md:w-auto" key={item.name}>
            <Button
              link={item.link}
              onClick={onClick}
              fill="transparent"
              childrenClass="w-full"
              color={bgPrimaryTop ? "primary" : "secondary"}
              className="header-navigation-btn"
            >
              {label}
            </Button>
          </div>
        );
      })}
    </div>
  );
};
