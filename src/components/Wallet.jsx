import { useWallet } from '@/context/walletContext';
import React from 'react';
import SecretPhrase from './SecretPhrase';

const Wallet = () => {
    const {mnemonic} =useWallet();
    const len=mnemonic.length
  return (
    <>
      {len===0?<></>:<SecretPhrase/>}
      <div className='m-5'>
        <h1 className='text-4xl'>Solana Wallet</h1>
      </div>
    </>
  )
}

export default Wallet