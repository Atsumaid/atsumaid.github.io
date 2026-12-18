import "./App.css";
import { Footer } from "./components/Footer";
// import { NavBar } from "./components/NavBar";
import { SocialBar } from "./components/SocialBar";
import { Index } from "./pages/Index";

function App() {
  return (
    <>
      {/* <NavBar /> */}
      <SocialBar />
      <Index />
      <Footer />
    </>
  );
}

export default App;
