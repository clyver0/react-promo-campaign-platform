import { routeLinks } from "./Routes";

export const linksInterno = routeLinks
  .filter((i) => i.menu === "logged")
  .map((i) => ({
    name: i.name,
    link: i.path,
    logged: i.logged,
    internal: i.internal,
    home: i.home,
    menu: i.menu,
  }));
  
export const publicLinks = routeLinks
  .filter((i) => i.menu === "public")
  .map((i) => ({
    name: i.name,
    link: i.path,
    logged: i.logged,
    internal: i.internal,
    home: i.home,
    menu: i.menu,
  }));

