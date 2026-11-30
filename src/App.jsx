import { useEffect } from "react";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { MotionProvider, m, EASE, ScrollProgress } from "./component/motion";
import Layout from "./component/Layout";
import ServicesIndex from "./pages/ServicesIndex";
import ServicePage from "./pages/ServicePage";

/** Scroll to top on route change, or to the #hash target once it exists. */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      let tries = 0;
      const tick = () => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        else if (tries++ < 90) requestAnimationFrame(tick);
      };
      tick();
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }
  }, [pathname, hash]);
  return null;
}

// True until the first client render has committed. The server and the very
// first client render both see `false`, so pre-rendered HTML is never hidden
// and hydration matches; every later route change gets an entrance animation.
let hydrated = false;

/** Fade/slide the new page in on client-side navigation. */
function Page({ children }) {
  const { pathname } = useLocation();
  const animateIn = hydrated;
  useEffect(() => {
    hydrated = true;
  }, []);
  return (
    <m.div
      key={pathname}
      initial={animateIn ? { opacity: 0, y: 14 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: EASE }}
    >
      {children}
    </m.div>
  );
}

function AnimatedRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Page><Layout /></Page>} />
      <Route path="/services" element={<Page><ServicesIndex /></Page>} />
      <Route path="/services/:slug" element={<Page><ServicePage /></Page>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <MotionProvider>
      <ScrollManager />
      <div className="starfield" aria-hidden="true">
        <div className="star-layer l1" />
        <div className="star-layer l2" />
      </div>
      <ScrollProgress />
      <AnimatedRoutes />
      <Toaster position="bottom-right" toastOptions={{ style: { borderRadius: "12px", fontWeight: 500 } }} />
    </MotionProvider>
  );
}

export default App;
