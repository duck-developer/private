import { Image_teste } from "@/assets";
import { IconsUi } from "@/components";
import { FaRegCalendar, FaRegFolderOpen } from "react-icons/fa6";
const Home = () => {
  return (
    <>
      <section className=" mb-[2rem]">
        <p>Home</p>

        <div className="mt-8 flex flex-col items-center">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className=" cursor-target flex mb-6 rounded-md border border-zinc-900 hover:bg-zinc-800 ease-in transition-all duration-300"
            >
              <div className="py-8 px-8">
                <div>
                  <h1 className=" text-[1.2rem] font-bold">
                    17 Equações que mudaram o mundo
                  </h1>
                  <p className=" line-clamp-2 text-md mt-2 text-zinc-500">
                    Certamente, as equações podem inicialmente parecer áridas e
                    complexas, mas essa percepção muitas vezes decorre da
                    maneira como são apresentadas: monotonamente e sem contexto.
                    Meu objetivo não é apenas ensinar a fazer cálculos, mas sim
                    destacar a beleza e a importância subjacentes a elas,
                    independentemente de saber como resolvê-las. A chave está em
                    situá-las em seu contexto cultural e humano, desvendando os
                    véus que ocultam seus efeitos na história. As equações são
                    mais do que meros símbolos matemáticos; são expressões
                    vitais de nossa cultura e conhecimento. Explorar as
                    histórias por trás delas — as pessoas que as descobriram ou
                    inventaram e os períodos em que viveram — revela uma
                    fascinante tapeçaria de ideias e descobertas. Muitas das
                    tecnologias que hoje consideramos fundamentais não teriam
                    sido possíveis sem o insight proporcionado por algumas
                    dessas equações, um fato que se tornará evidente à medida
                    que explorarmos mais adiante.
                  </p>
                </div>
                <div className="flex flex-row gap-9 text-zinc-500 text-sm mt-4">
                  <div className="flex flex-row items-center gap-2">
                    <IconsUi icon={FaRegCalendar} className=" font-bold " />
                    <p>01/05/2025</p>
                  </div>
                  <div className="flex flex-row items-center gap-2">
                    <IconsUi icon={FaRegFolderOpen} className=" font-bold " />
                    <p>duck developer, Matemática</p>
                  </div>
                </div>
              </div>
              <img src={Image_teste} alt="" width={290} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Home;
