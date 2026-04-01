import React, { useState } from 'react'
import { IoMdClose } from 'react-icons/io'
import { useCart } from '../context/CartContext'

const Cart = () => {
  const { cart, removeFromCart, updateQuantity } = useCart()
  const [isOpen, setIsOpen] = useState(false)
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-[15px] md:top-[30px] right-[15px] md:right-[30px] z-30 flex items-center gap-2 bg-[#124848] hover:bg-[#0d3535] text-white px-3 md:px-4 py-2 md:py-3 rounded-[8px] md:rounded-[30px] font-semibold transition shadow-lg text-sm md:text-base md:mt-[20px] md:mr-[40px]"
      >
        <span>🛒</span>
        {totalItems > 0 && (
          <span className="hidden md:flex bg-red-500 text-white rounded-full w-5 h-5 md:w-6 md:h-6 items-center justify-center text-xs font-bold">
            {totalItems}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setIsOpen(false)}
          />

          <div className="fixed inset-x-0 md:inset-x-auto bottom-0 md:top-[70px] md:right-[30px] w-full md:w-[400px] bg-white rounded-t-[20px] md:rounded-[15px] shadow-2xl z-50 max-h-[80vh] md:max-h-[600px] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-stone-200 p-3 md:p-4 flex justify-between items-center rounded-t-[20px] md:rounded-t-[15px]">
              <h2 className="text-[16px] md:text-[20px] font-semibold text-[#124848]">Cart</h2>
              <button
                onClick={() => setIsOpen(false)}
                className="bg-[#e3ecec] hover:bg-[#d0dede] rounded-full p-1 transition"
              >
                <IoMdClose className="w-5 h-5 text-[#124848]" />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="p-6 md:p-8 text-center text-stone-500">
                <p className="text-[14px] md:text-[16px]">Your cart is empty</p>
              </div>
            ) : (
              <>
                <div className="p-3 md:p-4 space-y-2 md:space-y-3">
                  {cart.map((item) => (
                    <div
                      key={item.cartItemId}
                      className="border border-stone-200 rounded-[8px] p-2 md:p-3 flex gap-2 md:gap-3"
                    >
                      <img
                        src={item.image_url}
                        alt={item.product_name_en}
                        className="w-12 h-12 md:w-16 md:h-16 object-cover rounded-[6px]"
                      />

                      <div className="flex-1 min-w-0">
                        <h3 className="text-[12px] md:text-[13px] font-semibold text-stone-800 truncate">
                          {item.product_name_en}
                        </h3>
                        <div className="flex items-center gap-1 md:gap-2 mt-1 md:mt-2">
                          <button
                            onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                            className="bg-[#e3ecec] hover:bg-[#d0dede] text-[#124848] w-5 h-5 md:w-6 md:h-6 rounded flex items-center justify-center transition text-sm"
                          >
                            -
                          </button>
                          <span className="w-4 md:w-6 text-center font-semibold text-stone-700 text-xs md:text-sm">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                            className="bg-[#e3ecec] hover:bg-[#d0dede] text-[#124848] w-5 h-5 md:w-6 md:h-6 rounded flex items-center justify-center transition text-sm"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.cartItemId)}
                        className="bg-red-50 hover:bg-red-100 text-red-600 rounded-[6px] p-1 md:p-2 transition"
                      >
                        <IoMdClose className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="sticky bottom-0 bg-white border-t border-stone-200 p-3 md:p-4">
                  <div className="mb-2 md:mb-3 text-[12px] md:text-[14px] text-stone-600">
                    <p>Items: <span className="font-semibold text-[#124848]">{totalItems}</span></p>
                  </div>
                  <button className="w-full bg-[#124848] hover:bg-[#0d3535] text-white py-2 md:py-3 rounded-[8px] md:rounded-[10px] font-semibold transition text-sm md:text-base">
                    Checkout
                  </button>
                </div>
              </>
            )}
          </div>
        </>
      )}
    </>
  )
}

export default Cart
