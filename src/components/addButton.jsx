import React from 'react'
import { BasketContext } from './BasketContext'
import { useContext } from 'react'

function AddButton({id , image , title , price}) {

  const { basket, setBasket } = useContext(BasketContext)

  const AddToBasket = (id,image,title,price)=>{
    const BasketItem ={
      id:id,
      count:1,
      image:image,
      title:title,
      price:price
    }
    setBasket(prev=>[...prev, BasketItem])
  }

  return (
    <button className='bg-blue-600 rounded-2xl text-white p-1 pl-3 pr-3 hover:bg-blue-900 duration-300' onClick={()=>AddToBasket(id,image,title,price)}>Add To Basket</button>

  )
}

export default AddButton