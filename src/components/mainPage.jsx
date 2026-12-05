import React from 'react'
import Header from './header'
import Products from './products'

function MainPage() {
  return (
    <div className='min-h-screen h-full w-full bg-black flex flex-col pt-7 sm:pl-10 sm:pr-10 pr-2 pl-2 gap-y-10'>
        <div>
            <Header/>
        </div>
        <div>
            <h1 className='text-white text-3xl font-bold'>Visit our products :</h1>
        </div>
        <div>
            <Products/>
        </div>
    </div>
  )
}

export default MainPage