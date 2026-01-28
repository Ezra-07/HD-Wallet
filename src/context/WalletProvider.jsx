import React, { useState,useEffect } from 'react'
import { WalletContext } from './walletContext';
export const WalletProvider=({children})=>{
    const [theme,setTheme]=useState(
        ()=>{
        return localStorage.getItem("theme")||"light";
        }
    )
    useEffect(()=>{
        document.documentElement.classList.toggle(
        "dark",
        theme==="dark"
        )
        localStorage.setItem("theme",theme)
    },[theme])
    const [generated, setGenerated] = useState(() => {
        return localStorage.getItem("generated")??"false";
    });
    useEffect(()=>{
        localStorage.setItem("generated", generated);
    }, [generated]);
    const [mnemonic, setMnemonic] = useState("");
    return(
        <WalletContext.Provider
            value={{
                generated,
                setGenerated,
                theme,
                setTheme,
                mnemonic,
                setMnemonic
            }}
        >
            {children}
        </WalletContext.Provider>
    );
};
