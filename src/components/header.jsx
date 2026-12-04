import React from 'react'
import { Link } from 'react-router'
import { BasketContext } from './BasketContext'
import {useContext } from 'react'

function Header() {

  const { basket, setBasket } = useContext(BasketContext)
  

  function totalCount() {
    var sum = 0
    for (var i = 0; i < basket.length; i++) {
      sum = sum + basket[i].count
    }
    if (sum > 0) {
      return sum
    }else{
      return 0
    }
  }


  return (
    <div className='w-full h-10 border border-blue-500 rounded-3xl flex justify-between p-7 pr-5 pl-5 items-center '>
        <div>
            <h2 className='text-white text-2xl font-bold'>Tomato Market</h2>
        </div>
        <div className='flex flex-row'>
            <Link to={"/basket"} className='border border-blue-500 rounded-2xl p-2 font-bold text-white flex justify-center items-center'>Basket</Link>
            <span className='bg-red-500 w-6 h-6 flex justify-center font-bold items-center rounded-full absolute top-8 right-29'>{totalCount()}</span>
        </div>
    </div>
  )
}

export default Header