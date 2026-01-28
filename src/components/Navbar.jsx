import React from 'react'
import { Button } from './ui/button'
import { Sun,Moon,Wallet } from 'lucide-react'
import { useWallet } from '@/context/walletContext'
const Navbar=() => {
    const {theme, setTheme}=useWallet();
  return (
    <>
        <nav className='p-4 border-b flex justify-around items-center space-x-270'>
            <div className='flex gap-1.5'>
                <h2>
                    HD wallet
                </h2>
                <Wallet/>
            </div>
            <Button variant='outline'
                size='icon'
                onClick={()=>{
                    setTheme(theme==="dark"?"light":"dark");
                }}
            >
                {theme==="dark"?<Sun/>:<Moon/>}
            </Button>
        </nav>
    </>
  )
}

export default Navbar