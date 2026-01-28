import React from 'react';
import {generateMnemonic} from "bip39";
import { useState } from "react";
import { toast } from "sonner";
import { useWallet } from '@/context/walletContext';

const WalletGenerator = () => {
  const {setMnemonic,setGenerated} =useWallet();

  const [inputPhrase, setInputPhrase] = useState("");

  const handleCreate=()=>{
    const phrase=inputPhrase.trim()||generateMnemonic();
    setMnemonic(phrase);
    toast.success(`Wallet ${inputPhrase?"imported successfully":"created successfully"} `);
    setGenerated("true");
  }
  return (
    <>
        <div className="font-mono flex justify-center items-center flex-col gap-50">
            <h1 className="m-5 text-5xl">
                Create/Import your Solana Wallet
            </h1>
            <div>
            <input className="w-3xl m-5 p-3 border-2" 
                    type="text" 
                    placeholder='Enter your pass-phrase or keep empty to create new'
                    value={inputPhrase}
                    onChange={(e)=>
                        {
                            setInputPhrase(e.target.value)
                        }
                    }
            />
            <button onClick={handleCreate} className="text-black px-4 py-2 rounded-lg bg-emerald-200">
                {inputPhrase?"Import wallet":"Create Wallet"}
            </button>
            </div>
            <div>
            </div>
        </div>
    </>
  )
}

export default WalletGenerator