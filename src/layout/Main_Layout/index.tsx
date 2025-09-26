import { Perfil, Search, TargetCursor } from "@/components";
import colors from "@/constants/colors";
import { Outlet } from "react-router-dom";

const Main_Layout = () => {
  return (
    <main className="grid grid-cols-[1fr_3fr_1fr] min-h-screen">
      <TargetCursor spinDuration={3} hideDefaultCursor={true} />

      <section className="h-screen sticky top-0">
        <Perfil />
      </section>
      <section
        className=" px-8 py-8"
        style={{ backgroundColor: colors.dark[200], color: colors.white }}
      >
        <Outlet />

        <p className="text-center pt-4 text-sm text-zinc-600 font-sans mt-auto border-t-[1px] border-zinc-700">
          © 2025 <span className="text-white">Duck_developer</span>. Alguns
          direitos reservados.
        </p>
      </section>

      <section className="h-screen sticky top-0">
        <Search />
      </section>
    </main>
  );
};

export default Main_Layout;
