import React from 'react'

const gradeStyles = {
  A: { badge: 'bg-[#1e8f4e]', accent: 'bg-[#1e8f4e]' },
  B: { badge: 'bg-[#2ecd71]', accent: 'bg-[#2ecd71]' },
  C: { badge: 'bg-[#f5c100]', accent: 'bg-[#f5c100]' },
  D: { badge: 'bg-[#ef7e1a]', accent: 'bg-[#ef7e1a]' },
  E: { badge: 'bg-[#ef7e1a]', accent: 'bg-[#ef7e1a]' },
}

const ProductCard = ({ product, onClick }) => {
  const grade = product?.nutriscore_grade?.toUpperCase() || 'C'
  const style = gradeStyles[grade] || gradeStyles.C

  return (
    <div 
      onClick={onClick}
      className="w-full sm:w-[500px] md:w-[800px] lg:w-[1095px] h-[120px] sm:h-[140px] md:h-[150px] border border-black/10 rounded-[8px] md:rounded-[10px] overflow-hidden flex bg-white cursor-pointer hover:shadow-lg hover:border-[#124848]/30 transition-all"
    >
      <div className={`w-1 sm:w-2 h-full self-center rounded-r-full flex-shrink-0 bg-gradient-to-b ${style.accent}`} />
      <div className="w-[100px] sm:w-[130px] md:w-[175px] h-[120px] sm:h-[140px] md:h-[150px] flex-shrink-0 overflow-hidden bg-stone-100">
        <img
          src={product?.image_url}
          alt="Product"
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="hidden sm:block w-px h-16 sm:h-20 md:h-24 self-center flex-shrink-0 bg-gradient-to-b from-transparent via-stone-300 to-transparent" />
      <div className="flex-1 px-3 sm:px-4 md:px-5 py-2 sm:py-3 md:py-4 flex flex-col justify-center gap-1 md:gap-1.5 min-w-0 ml-2 sm:ml-4 md:ml-[30px]">
        <h2 className="text-[13px] sm:text-[15px] md:text-[17px] font-semibold text-stone-800 truncate leading-tight font-josefin">
          {product?.product_name_en?.toUpperCase() || 'PRODUCT NAME'}
        </h2>

        <span className="text-[8px] sm:text-[9px] md:text-[10px] font-medium tracking-widest uppercase text-amber-700/70 font-josefin line-clamp-1">
          {product?.categories?.replaceAll("EN:", " ").trim() || 'Uncategorized'}
        </span>

        {product?.ingredients_text && (
          <p className="text-[9px] sm:text-[10px] md:text-[11.5px] text-stone-400 leading-relaxed line-clamp-1 md:line-clamp-2 hidden sm:block">
            <span className="text-amber-600/80 font-medium">Ingredients: </span>
            {product.ingredients_text_en}
          </p>
        )}
      </div>

      <div className="flex flex-col items-center justify-center px-2 sm:px-4 md:px-7 flex-shrink-0 gap-1">
        <span className="text-[8px] sm:text-[9px] font-medium tracking-widest uppercase text-stone-400 hidden sm:block">Nutri-Grade</span>
        <div className={`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center ${style.badge} shadow-md`}>
          <span className="text-white text-sm md:text-xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
            {product.nutriscore_grade}
          </span>
        </div>
      </div>

    </div>
  )
}

export default ProductCard
        


