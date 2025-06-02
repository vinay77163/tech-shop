import { useState } from "react";
import Footer from "./Components/Footer/Footer";
// import Navbar from "./components/navbar/Navbar";
import Navbar from "./Components/Navbar/Navbar";
import LoadingManager from "./Components/Pages/LoadingPage/LoadingPage";
import Routers from "./Components/Routes/Routers";
import WelcomePage from "./Components/Pages/WelcomePopUp/PopUp";

function App() {
  const [isLoadingComplete, setIsLoadingComplete] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);

  const handleLoadingComplete = () => {
    setIsLoadingComplete(true);
    setShowWelcome(true);
  };

  const closeWelcome = () => {
    setShowWelcome(false);
  };

  return (
    <>
      {!isLoadingComplete ? (
        <LoadingManager onLoadingComplete={handleLoadingComplete} />
      ) : (
        <>
          <Navbar />
          <main className="min-h-[calc(100vh-120px)]">
            <Routers />
          </main>
          {showWelcome && <WelcomePage onClose={closeWelcome} />}
        </>
      )}
    </>
  );
}

export default App;
