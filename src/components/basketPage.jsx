import React from 'react'
import {useContext} from 'react'
import Counter from './counter'
import { BasketContext } from './BasketContext'
import { Link } from 'react-router'


function BasketPage() {

  const { basket, setBasket } = useContext(BasketContext)

  function RemoveFn(id) {
    setBasket(prev => prev.filter(item => item.id !== id))
  }

  function TotalPriceFn() {
    var sum = 0
    for (var i = 0; i < basket.length; i++) {
      sum = sum + (basket[i].count * basket[i].price)
    }
    return(
      <div className='w-fit h-fit p-3 border border-yellow-500 rounded-2xl flex flex-row gap-2 justify-center items-center'>
        <p className='text-blue-200'>Amount Payable :</p>
        <p className='font-bold text-red-700 text-2xl underline'>{`${sum} $`}</p>
      </div>
    )
  }

  return (
    <div className='w-full min-h-screen h-full bg-black pt-5'>
      <div className='border border-blue-500 rounded-xl p-2 flex flex-col gap-2'>
        {basket.length > 0 ? (
        basket.map((item , index)=>{
          return(
            <div key={index} className='border border-blue-500 p-2 pr-5 pl-5 w-full h-full flex flex-row justify-between rounded-2xl'>
              <div className='flex flex-row'>
                <div className='flex flex-col gap-2 items-center w-24 pr-5 border-r border-blue-500'>
                  <p className='text-green-500 text-xl'>{`${item.price} $`}</p>
                  <p className='text-red-300 text-xs underline'>for each one</p>
                </div>
                <div className='flex flex-col pl-5 pr-5 items-center gap-2'>
                  <p className='text-green-500 text-xl'>{`${item.price * item.count} $`}</p>
                  <p className='text-red-300 text-xs underline'>{`for all ${item.count} item/s`}</p>
                </div>
                <div className='flex pl-5 pr-5 border-l border-blue-500 items-center'>
                  <button className='text-red-500 hover:underline' onClick={()=>RemoveFn(item.id)}>Delete</button>
                </div>
                <div className='flex pl-5 border-l border-blue-500 items-center pr-5'>
                  <Counter count={item.count} id={item.id}/>
                </div>
              </div>
              <div className='flex flex-row gap-7 items-center'>
                <p className='text-blue-200 text-[18px]'>{`${item.title}`}</p>
                <img src={item.image} alt={item.id} className='h-15' />
              </div>
            </div>
          )
        })) : (
          <div className='w-full h-full flex flex-col items-center justify-center gap-2'>
            <p className='text-3xl text-blue-500'>Your Basket is empty</p>
            <Link to={"/"} className='text-xs text-amber-400 underline hover:text-amber-700 duration-300'>Click here to start Shopping now</Link>
          </div>
        )}
        <div>
          {TotalPriceFn()}
        </div>
      </div>
    </div>
  )
}

export default BasketPage