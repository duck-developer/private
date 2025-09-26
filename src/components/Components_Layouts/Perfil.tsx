import {
  FaCircleExclamation,
  FaGithub,
  FaHouse,
  FaInstagram,
  FaLightbulb,
  FaLinesLeaning,
  FaLinkedinIn,
  FaNetworkWired,
  FaTags,
} from "react-icons/fa6";

import { Perfil_Image } from "@/assets";
import colors from "@/constants/colors";
import { IconsUi } from "@/components";
import { Link, NavLink } from "react-router-dom";

const Perfil = () => {
  const options = [
    { name: "Home", icon: FaHouse, path: "/" },
    { name: "Projetos", icon: FaNetworkWired, path: "/Projetos" },
    { name: "Tags", icon: FaTags, path: "/tags" },
    { name: "Curiosidade", icon: FaLightbulb, path: "/curiosidade" },
    { name: "Sobre", icon: FaCircleExclamation, path: "/sobre" },
  ];

  const footerOptions = [
    { icon: FaGithub, link: "https://github.com/duck-developer/" },
    { icon: FaInstagram, link: "https://www.instagram.com/_icaro_dev/" },
    {
      icon: FaLinkedinIn,
      link: "https://www.linkedin.com/in/ikaro-assis-sousa-b27b26344/",
    },
  ];

  return (
    <>
      <section
        style={{ backgroundColor: colors.dark[100] }}
        className={` flex flex-col items-center pt-10 px-5 min-h-screen`}
      >
        {/* Perfil */}
        <Link
          to="/"
          cursor-target
          className="border-zinc-200 cursor-none  border-2 rounded-full overflow-hidden mb-4"
        >
          <img
            src={Perfil_Image}
            alt="duck developer"
            width={140}
            className="hover:scale-110 transition-transform duration-300 "
          />
        </Link>
        <h1 className="text-white font-bold text-lg mb-2">Duck Developer</h1>
        <p className="text-white text-sm italic mb-6 text-center">
          "Explorar o desconhecido não é quebrar barreiras, é entender o vasto
          universo"
        </p>
        {/* Navegação */}
        <nav className="flex flex-col w-full gap-4 flex-1">
          {options.map((item, index) => (
            <NavLink
              key={index}
              to={item.path}
              className={({ isActive }) =>
                `flex cursor-none cursor-target items-center gap-3 px-8 py-2 rounded transition-all ease-in duration-300 ${
                  isActive ? "bg-zinc-800" : "hover:bg-zinc-800"
                }`
              }
            >
              <IconsUi icon={item.icon} color="white" size={20} />
              <span className="text-white">{item.name}</span>
            </NavLink>
          ))}
        </nav>
        {/* Footer */}
        <footer className="flex gap-3 mt-auto mb-8">
          {footerOptions.map((item, index) => (
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              key={index}
              className="bg-zinc-800 p-2 cursor-target cursor-none text-zinc-600 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-zinc-600 hover:text-zinc-50 hover:scale-110"
            >
              <IconsUi icon={item.icon} size={18} />
            </a>
          ))}
        </footer>
      </section>
    </>
  );
};

export default Perfil;
