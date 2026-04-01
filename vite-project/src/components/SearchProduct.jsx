import React, { useEffect, useState } from 'react'
import ProductCard from './ProductCard'
import axios from 'axios'

const SearchProduct = ({item, url, sort, onProductClick}) => {

    const [productList, setProductList] = useState([])
    const [currentPage, setCurrentPage] = useState(1)
    const itemsPerPage = 5

    const getSortedItems = (items) => {
      if (!items || items.length === 0) return items
      
      let sortedItems = [...items]
      
      if (sort === "A-Z") {
        sortedItems.sort((a, b) => {
          const nameA = (a.product_name || "").toLowerCase()
          const nameB = (b.product_name || "").toLowerCase()
          return nameA.localeCompare(nameB)
        })
      } else if (sort === "Z-A") {
        sortedItems.sort((a, b) => {
          const nameA = (a.product_name || "").toLowerCase()
          const nameB = (b.product_name || "").toLowerCase()
          return nameB.localeCompare(nameA)
        })
      } else if (sort === "Nutrition Score") {
        sortedItems.sort((a, b) => {
          const scoreA = a.nutrition_score_ue || 999
          const scoreB = b.nutrition_score_ue || 999
          return scoreA - scoreB
        })
      }
      
      return sortedItems
    }

    useEffect(() => {
        const fetchItems = async () => {
            try{
              const res = await axios.get(url)

                if(res.data.products){
                setProductList(res.data.products)
            } 
            else if(res.data.product){
                setProductList([res.data.product])
            }
            }
            catch(err){
                console.log("Error in SearchByitemFetch", err)
            }
        }
        fetchItems()
        setCurrentPage(1)
    }, [url])

    useEffect(() => {
      setCurrentPage(1)
    }, [sort])

  return (
    <div className="relative pt-[220px] md:pt-[240px] pb-20 px-4 sm:px-6 md:px-0">
      <div className="w-full sm:max-w-full md:w-[1100px] md:mx-auto md:ml-[155px]">
        <div className="flex flex-col gap-3 sm:gap-4 md:gap-5">
          {getSortedItems(productList)?.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)?.map((prod, index) => (
            <ProductCard key={index} product={prod} onClick={() => onProductClick(prod)} />
          ))}
        </div>
      </div>

      <div className="flex flex-wrap justify-center md:justify-start gap-2 md:gap-4 items-center mt-8 md:mt-10 md:ml-[155px] px-4 md:px-0">
        <button 
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-3 md:px-4 py-2 md:py-3 text-sm md:text-base border border-black/20 rounded-[6px] md:rounded-[8px] bg-[#e3ecec] text-[#124848] font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#d0dede] transition"
        >
          Previous
        </button>

        <div className="flex gap-1 md:gap-2 flex-wrap justify-center">
          {Array.from({ length: Math.ceil(getSortedItems(productList).length / itemsPerPage) || 1 }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`px-2 md:px-3 py-1 md:py-2 text-xs md:text-sm rounded-[4px] md:rounded-[6px] font-semibold transition ${
                currentPage === page
                  ? "bg-[#124848] text-white border border-[#124848]"
                  : "border border-black/20 bg-white text-[#124848] hover:bg-[#e3ecec]"
              }`}
            >
              {page}
            </button>
          ))}
        </div>

        <button 
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={currentPage === Math.ceil(getSortedItems(productList).length / itemsPerPage) || 1}
          className="px-3 md:px-4 py-2 md:py-3 text-sm md:text-base border border-black/20 rounded-[6px] md:rounded-[8px] bg-[#e3ecec] text-[#124848] font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#d0dede] transition"
        >
          Next
        </button>

        <span className="text-xs md:text-base text-[#124848] font-semibold ml-2 md:ml-4">
          {currentPage}/{Math.ceil(getSortedItems(productList).length / itemsPerPage) || 1}
        </span>
      </div>
    </div>
  )
}

export default SearchProduct
