import React, { useState } from 'react'
import { IoMdClose } from "react-icons/io";
import { useCart } from '../context/CartContext'

const gradeStyles = {
  A: { badge: 'bg-[#1e8f4e]', accent: 'bg-[#1e8f4e]' },
  B: { badge: 'bg-[#2ecd71]', accent: 'bg-[#2ecd71]' },
  C: { badge: 'bg-[#f5c100]', accent: 'bg-[#f5c100]' },
  D: { badge: 'bg-[#ef7e1a]', accent: 'bg-[#ef7e1a]' },
  E: { badge: 'bg-[#ef7e1a]', accent: 'bg-[#ef7e1a]' },
}

const ProductDetails = ({ product, onClose }) => {
  const { addToCart } = useCart()
  const [addedToCart, setAddedToCart] = useState(false)

  const handleAddToCart = () => {
    addToCart(product)
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }
  if (!product) return null

  const grade = product?.nutriscore_grade?.toUpperCase() || 'C'
  const style = gradeStyles[grade] || gradeStyles.C

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/50 z-40 transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-0 flex items-center justify-center z-50 p-3 md:p-4">
        <div className="bg-white rounded-[15px] md:rounded-[20px] shadow-2xl w-full max-w-[900px] max-h-[90vh] overflow-y-auto">
          
          <button
            onClick={onClose}
            className="absolute top-3 md:top-5 right-3 md:right-5 bg-[#e3ecec] hover:bg-[#d0dede] rounded-full p-2 transition"
          >
            <IoMdClose className="w-5 h-5 md:w-6 md:h-6 text-[#124848]" />
          </button>

          <div className="p-4 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
              
              <div className="flex flex-col items-center justify-center">
                <div className="w-full aspect-square bg-stone-100 rounded-[12px] md:rounded-[15px] overflow-hidden shadow-lg">
                  <img
                    src={product?.image_url}
                    alt={product?.product_name_en}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="flex flex-col items-center justify-center mt-4 md:mt-6 gap-2">
                  <span className="text-[10px] md:text-[12px] font-medium tracking-widest uppercase text-stone-400">Nutri-Grade</span>
                  <div className={`w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center ${style.badge} shadow-md`}>
                    <span className="text-white text-2xl md:text-3xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
                      {product?.nutriscore_grade}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-4 md:gap-6">
                
                <div>
                  <h1 className="text-[20px] md:text-[28px] font-semibold text-stone-800 font-josefin break-words">
                    {product?.product_name_en?.toUpperCase() || 'PRODUCT NAME'}
                  </h1>
                </div>

                {product?.brands && (
                  <div>
                    <p className="text-[10px] md:text-[12px] font-medium tracking-widest uppercase text-stone-400 mb-1">Brand</p>
                    <p className="text-[14px] md:text-[16px] text-stone-700 font-josefin break-words">{product.brands}</p>
                  </div>
                )}

                {product?.categories && (
                  <div>
                    <p className="text-[10px] md:text-[12px] font-medium tracking-widest uppercase text-stone-400 mb-1">Categories</p>
                    <p className="text-[13px] md:text-[14px] text-amber-700/70 font-josefin break-words">
                      {product.categories.replaceAll("EN:", " ").trim()}
                    </p>
                  </div>
                )}

                {product?.ingredients_text_en && (
                  <div>
                    <p className="text-[10px] md:text-[12px] font-medium tracking-widest uppercase text-stone-400 mb-2">Ingredients</p>
                    <p className="text-[12px] md:text-[14px] text-stone-600 leading-relaxed">
                      {product.ingredients_text_en}
                    </p>
                  </div>
                )}

                {(product?.nutriments) && (
                  <div className="border-t border-stone-200 pt-3 md:pt-4">
                    <p className="text-[10px] md:text-[12px] font-medium tracking-widest uppercase text-stone-400 mb-2 md:mb-3">Nutrition Facts</p>
                    <div className="grid grid-cols-2 md:grid-cols-2 gap-2 md:gap-3">
                      {product.nutriments?.energy_kcal && (
                        <div className="bg-stone-50 p-2 md:p-3 rounded-[6px] md:rounded-[8px]">
                          <p className="text-[9px] md:text-[11px] text-stone-500">Energy</p>
                          <p className="text-[12px] md:text-[14px] font-semibold text-stone-800">{product.nutriments.energy_kcal} kcal</p>
                        </div>
                      )}
                      {product.nutriments?.fat && (
                        <div className="bg-stone-50 p-2 md:p-3 rounded-[6px] md:rounded-[8px]">
                          <p className="text-[9px] md:text-[11px] text-stone-500">Fat</p>
                          <p className="text-[12px] md:text-[14px] font-semibold text-stone-800">{product.nutriments.fat}g</p>
                        </div>
                      )}
                      {product.nutriments?.carbohydrates && (
                        <div className="bg-stone-50 p-2 md:p-3 rounded-[6px] md:rounded-[8px]">
                          <p className="text-[9px] md:text-[11px] text-stone-500">Carbs</p>
                          <p className="text-[12px] md:text-[14px] font-semibold text-stone-800">{product.nutriments.carbohydrates}g</p>
                        </div>
                      )}
                      {product.nutriments?.proteins && (
                        <div className="bg-stone-50 p-2 md:p-3 rounded-[6px] md:rounded-[8px]">
                          <p className="text-[9px] md:text-[11px] text-stone-500">Protein</p>
                          <p className="text-[12px] md:text-[14px] font-semibold text-stone-800">{product.nutriments.proteins}g</p>
                        </div>
                      )}
                      {product.nutriments?.salt && (
                        <div className="bg-stone-50 p-2 md:p-3 rounded-[6px] md:rounded-[8px]">
                          <p className="text-[9px] md:text-[11px] text-stone-500">Salt</p>
                          <p className="text-[12px] md:text-[14px] font-semibold text-stone-800">{product.nutriments.salt}g</p>
                        </div>
                      )}
                      {product.nutriments?.sugars && (
                        <div className="bg-stone-50 p-2 md:p-3 rounded-[6px] md:rounded-[8px]">
                          <p className="text-[9px] md:text-[11px] text-stone-500">Sugars</p>
                          <p className="text-[12px] md:text-[14px] font-semibold text-stone-800">{product.nutriments.sugars}g</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {product?.code && (
                  <div className="border-t border-stone-200 pt-3 md:pt-4">
                    <p className="text-[10px] md:text-[12px] font-medium tracking-widest uppercase text-stone-400 mb-1">Barcode</p>
                    <p className="text-[12px] md:text-[14px] text-stone-600 font-mono break-all">{product.code}</p>
                  </div>
                )}

                <button
                  onClick={handleAddToCart}
                  className={`w-full py-3 md:py-4 rounded-[8px] md:rounded-[10px] font-semibold text-[14px] md:text-[16px] transition ${
                    addedToCart
                      ? 'bg-green-500 text-white'
                      : 'bg-[#124848] text-white hover:bg-[#0d3535]'
                  }`}
                >
                  {addedToCart ? '✓ Added to Cart' : 'Add to Cart'}
                </button>

              </div>

            </div>
          </div>

        </div>
      </div>
    </>
  )
}

export default ProductDetails
