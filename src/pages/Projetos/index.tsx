import { IconsUi } from "@/components";
import { useState } from "react";
import { FaAngleRight, FaRegFolderOpen } from "react-icons/fa6";
import { FiChevronDown, FiFolder } from "react-icons/fi";
import { Link } from "react-router-dom";

const Projetos = () => {
  const [open, setOpen] = useState(true);
  const categories = [
    {
      name: "duck_developer",
      posts: 9,
      subItems: [
        { name: "Eletrônica Digital", posts: 1 },
        { name: "Graduação", posts: 1 },
        { name: "Hacking", posts: 2 },
        { name: "Malware", posts: 1 },
        { name: "Matemática", posts: 1 },
        { name: "Privacidade Digital", posts: 3 },
      ],
    },
  ];

  return (
    <section>
      <nav className="flex items-center gap-2 mb-4">
        <Link
          to="/"
          className="text-zinc-200 cursor-none hover:underline cursor-target"
        >
          Home
        </Link>
        <IconsUi icon={FaAngleRight} size={12} />
        <p className="text-zinc-500">Projetos</p>
      </nav>

      <h1 className="text-4xl font-medium mb-6 mt-16">Projetos</h1>

      <div className="p-4 bg-zinc-950 min-h-[28rem]">
        {categories.map((category, index) => (
          <div
            key={index}
            className="bg-zinc-900 border border-zinc-700 rounded-md mb-2"
          >
            <button
              className="w-full flex justify-between items-center px-4 py-2 text-left bg-zinc-800 transition cursor-target cursor-none"
              onClick={() => setOpen(!open)}
            >
              <div className="flex items-center gap-2">
                {open ? <FaRegFolderOpen /> : <FiFolder />}

                <span>{category.name}</span>
                <span className="text-gray-400 text-sm">
                  {category.subItems.length}{" "}
                  {category.subItems.length > 1 ? "posts" : "post"}
                </span>
                <span className="text-gray-400 text-sm">
                  {category.posts} {category.posts > 1 ? "posts" : "post"}
                </span>
              </div>

              <FiChevronDown
                className={`transition-transform ${
                  open ? "rotate-0" : "rotate-[-90deg]"
                }`}
              />
            </button>

            {/* animação de abrir/fechar */}
            <div
              className="overflow-hidden transition-all duration-300 "
              style={{
                maxHeight: open ? `${category.subItems.length * 48}px` : "0px",
              }}
            >
              {category.subItems.map((sub, idx) => (
                <div
                  key={idx}
                  className="flex pl-8 border-b border-zinc-700 w-full justify-between items-center px-4 py-2 hover:bg-zinc-800 transition cursor-target hover:outline"
                >
                  <div className="flex items-center gap-2">
                    <FiFolder />
                    <span>{sub.name}</span>
                  </div>
                  <span className="text-gray-400 text-sm">
                    {sub.posts} {sub.posts > 1 ? "posts" : "post"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projetos;
