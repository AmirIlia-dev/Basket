import React, { useEffect, useState, useContext } from 'react'
import AddButton from './addButton'
import Counter from './counter'
import { BasketContext } from './BasketContext'
function Products() {

    const [product , setProduct]=useState([])
    const { basket, setBasket } = useContext(BasketContext)
    async function FetchPro() {
        const Products = await fetch("https://fakestoreapi.com/products")
        const Data = await Products.json()
        setProduct(Data)
    }
    
    useEffect(() => {
        FetchPro()
    }, [])

    function chouseFn(id,image,title,price) {
        if (basket.some(item => item.id === id)) {
            const BasketItem = basket.find(item => item.id === id)
            return <Counter setBasket={setBasket} id={id} count={BasketItem.count}/>
        }
        return <AddButton setBasket={setBasket} basket={basket} id={id} image={image} title={title} price={price}/>
    }
    

  return (
    <div className='w-full h-auto border border-blue-500 rounded-2xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 auto-rows-auto gap-3 p-3'>
        {product.map((item,index) => {
            return(
            <div key={item.id} className='w-full h-full flex flex-col gap-1 p-2 border border-blue-500 rounded-2xl justify-between'>
                <div>
                    <img src={item.image} alt={item.title} className='w-auto h-40 mx-auto' />
                </div>
                <div className='flex flex-col gap-2'>
                    <h3 className='text-white text-xl'>{item.title}</h3>
                    <p className='text-green-600 text-sm font-bold border-t border-b border-gray-700'>{`${item.price} $`}</p>
                    <span className='text-black text-xs bg-amber-300 p-1.5 w-fit rounded-full'>{item.rating.rate}</span>
                    <div className='flex w-full justify-end'>
                        {chouseFn(item.id , item.image , item.title , item.price)}
                    </div>
                </div>
                
            </div>
        )})}
    </div>
  )
}

export default Products