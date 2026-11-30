import Header from "./Header";
import Home from "./Home";
import About from "./About";
import Skills from "./Skills";
import Services from "./Services";
import Process from "./Process";
import Projects from "./Projects";
import Contact from "./Contact";
import Footer from "./Footer";
import Gototop from "./Gototop";
import Seo from "./Seo";
import { HOME_META } from "../data/meta";
import { absoluteUrl } from "../data/site";

function Layout() {
  return (
    <div className="min-h-screen bg-white dark:bg-transparent text-slate-900 dark:text-white selection:bg-orange-500/30">
      <Seo title={HOME_META.title} description={HOME_META.description} canonical={absoluteUrl("/")} />
      <Header />
      <main>
        <Home />
        <About />
        <Skills />
        <Services />
        <Process />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <Gototop />
    </div>
  );
}

export default Layout;
