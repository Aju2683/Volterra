import { Routes, Route } from "react-router-dom";

import TopNav from "./components/TopNav.jsx";
import GlowToast from "./components/GlowToast.jsx";
import FooterWave from "./components/FooterWave.jsx";

import Landing from "./pages/Landing.jsx";
import GadgetStore from "./pages/GadgetStore.jsx";
import GadgetDetails from "./pages/GadgetDetails.jsx";
import BrandStory from "./pages/BrandStory.jsx";
import Support from "./pages/Support.jsx";
import SignIn from "./pages/SignIn.jsx";
import CreateAccount from "./pages/CreateAccount.jsx";
import Page404 from "./pages/Page404.jsx";

function App() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-950 transition duration-300 dark:bg-[#050816] dark:text-white">
      <TopNav />
      <GlowToast />

      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/gadgets" element={<GadgetStore />} />
        <Route path="/gadgets/:id" element={<GadgetDetails />} />
        <Route path="/brand" element={<BrandStory />} />
        <Route path="/support" element={<Support />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/create-account" element={<CreateAccount />} />
        <Route path="*" element={<Page404 />} />
      </Routes>

      <FooterWave />
    </div>
  );
}

export default App;
