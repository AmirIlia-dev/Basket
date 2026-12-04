import React, { useState,useContext } from 'react'
import { BasketContext } from './BasketContext'


function Counter({id,count}) {

    const { basket, setBasket } = useContext(BasketContext)
    const [disable,setDisable]=useState(false)

    function increase(count) {
        if (count < 5) {
           setBasket(prev =>
                prev.map(item =>
                    item.id === id
                        ? { ...item, count: item.count + 1 }
                        : item
                )
            )
        }else {
            setDisable(true)
        }
    }

    function decrease(id,count) {
        if (count>1) {
            setBasket(prev =>
                prev.map(item =>
                    item.id === id
                        ? { ...item, count: item.count - 1 }
                        : item
                )
            )
        }else{
            setBasket(prev => prev.filter(item => item.id !== id))
        }
    }

  return (
    <div className='flex flex-row items-center gap-3 '>
        <button className='bg-red-500 w-8 h-8 rounded-full text-5xl flex justify-center items-end pt-9' onClick={()=>decrease(id,count)}>-</button>
        <span className={`${disable ? "text-red-500" : "text-white"} font-bold`}>{count}</span>
        <button className={`w-8 h-8 rounded-full text-4xl flex justify-center items-end pt-8.5 bg-blue-500 ${disable ? "opacity-30" : "bg-blue-500"}`} onClick={()=>increase(count)}>+</button>
    </div>
  )
}

export default Counter