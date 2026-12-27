import Navbar from "./Navbar";

const links = [
  { title: "Sobre a Casa", path: "/casalellit" },
  { title: "Seu Dia de Noiva", path: "#dia-da-noiva" },
  { title: "Galeria", path: "#noivasgaleria" },
];

const NavNoivas = () => <Navbar links={links} />;

export default NavNoivas;
