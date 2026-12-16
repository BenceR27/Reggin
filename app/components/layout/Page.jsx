import { Navbar } from "../nav/Navbar";
import { Footer } from "../footer/Footer";

export function Page({ children }) {
  return (
    <>
      <Navbar />
      <main className="pt-16">{children}</main>
      <Footer />
    </>
  );
}
