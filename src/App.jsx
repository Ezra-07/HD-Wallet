import {Buffer} from "buffer/";
import { Toaster } from "sonner";
import WalletGenerator from "./components/WalletGenerator";
import Navbar from "./components/Navbar";
import { Navigate, Route, Routes } from "react-router-dom";
import Wallet from "./components/Wallet";
import { useWallet } from "./context/walletContext";

//for working of bip39 
if(!window.Buffer){
  window.Buffer=Buffer;
}
function App() {
  const {generated,theme}=useWallet();
  
  return (
    <>
        <Toaster
          theme={theme}
          position="top-right"
        />
        <Navbar/>
        <Routes>
          <Route path="/" element={<Navigate to="/generate-wallet" replace />} />

          <Route
            path="/generate-wallet"
            element={
              generated === "true"
                ? <Navigate to="/wallet" replace />
                : <WalletGenerator />
            }
          />

          <Route
            path="/wallet"
            element={
              generated === "true"
                ? <Wallet />
                : <Navigate to="/generate-wallet" replace />
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    </>
  )
}

export default App
