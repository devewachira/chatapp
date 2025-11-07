import React from 'react'
import ZurimintyLogo from '../components/ZurimintyLogo'

const AuthLayouts = ({children}) => {
  return (
    <>
        <header className='flex justify-center items-center gap-3 py-3 h-20 shadow-md bg-white'>
            <ZurimintyLogo size={50} />
            <span className='text-3xl font-bold text-primary'>Zuriminty</span>
        </header>

        { children }
    </>
  )
}

export default AuthLayouts
