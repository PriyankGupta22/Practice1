import React, { useState, useEffect } from 'react'
import { IoMdSearch } from "react-icons/io";
import { FaFilter } from "react-icons/fa";
import ProductCard from './ProductCard';
import SearchProduct from './SearchProduct';
import ProductDetails from './ProductDetails';
import axios from 'axios';

const InitialProducts = ({itemList, currentPage, itemsPerPage, totalPages, onPageChange, onProductClick}) => {
  const startIdx = (currentPage - 1) * itemsPerPage
  const endIdx = startIdx + itemsPerPage
  const paginatedItems = itemList?.slice(startIdx, endIdx)

  return (
    <div className="relative pt-[220px] md:pt-[240px] pb-20 px-4 sm:px-6 md:px-0">
      <div className="w-full sm:max-w-full md:w-[1100px] md:mx-auto md:ml-[155px]">
        <div className="flex flex-col gap-3 sm:gap-4 md:gap-5">
          {paginatedItems?.map((prod, index) => (
            <ProductCard key={index} product={prod} onClick={() => onProductClick(prod)} />
          ))}
        </div>
      </div>

      <div className="flex flex-wrap justify-center md:justify-start gap-2 md:gap-4 items-center mt-8 md:mt-10 md:ml-[155px] px-4 md:px-0">
        <button 
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-3 md:px-4 py-2 md:py-3 text-sm md:text-base border border-black/20 rounded-[6px] md:rounded-[8px] bg-[#e3ecec] text-[#124848] font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#d0dede] transition"
        >
          Previous
        </button>

        <div className="flex gap-1 md:gap-2 flex-wrap justify-center">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => onPageChange(page)}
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
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-3 md:px-4 py-2 md:py-3 text-sm md:text-base border border-black/20 rounded-[6px] md:rounded-[8px] bg-[#e3ecec] text-[#124848] font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#d0dede] transition"
        >
          Next
        </button>

        <span className="text-xs md:text-base text-[#124848] font-semibold ml-2 md:ml-4">
          {currentPage}/{totalPages}
        </span>
      </div>
    </div>
  )
}

const ProductList = () => {

  const [item, setItem] = useState("")
  const [barcode, setBarcode] = useState("")
  const [category, setCategory] = useState("")
  const [open, setOpen] = useState(false)
  const [itemList, setItemList] = useState([])
  const [sort, setSort] = useState("")
  const [sortOpen, setSortOpen] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const itemsPerPage = 8

  const categories = ["Electronics", "Fashion", "Grocery", "Books"]
  const sortOptions = ["A-Z", "Z-A", "Nutrition Score"]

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
      try {
        const response = await axios.get("/api/cgi/search.pl?search_terms=milk&json=true")
        setItemList(response.data.products)
      }
      catch(err){
        console.log("Error fetching api ", err)
      }
    }
    fetchItems()
  }, [])

  useEffect(() => {
  console.log(itemList)
}, [itemList])

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1)
  }, [item, category, barcode, sort])

  return (
    <div className="w-full min-h-screen relative font-josefin">
      
      <div className="pt-4 md:pt-6 px-4 md:pl-[155px]">
        <h1 className="text-4xl md:text-7xl font-extrabold text-[#124848] mb-4 md:mb-6">
          Product List
        </h1>
      </div>

      <div className="flex flex-col sm:flex-row gap-2 md:gap-4 items-center flex-wrap px-4 md:ml-[155px] md:w-[1300px]">

        <input
          type="text"
          value={item}
          placeholder="Search product"
          onChange={(e) => setItem(e.target.value)}
          className="w-full sm:w-[200px] md:w-[250px] h-10 md:h-[60px] px-3 md:px-5 text-sm md:text-lg border border-black/20 rounded-[8px] md:rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#124848]"
        />

        <input
          type="text"
          value={barcode}
          placeholder="Search by barcode"
          onChange={(e) => setBarcode(e.target.value)}
          className="w-full sm:w-[200px] md:w-[250px] h-10 md:h-[60px] px-3 md:px-5 text-sm md:text-lg border border-black/20 rounded-[8px] md:rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#124848]"
        />

        <div className="relative w-full sm:w-[150px] md:w-[196px]">
          <div
            onClick={() => setOpen(!open)}
            className="h-10 md:h-[60px] w-full border border-black/20 rounded-[8px] md:rounded-[10px] flex items-center px-3 md:px-4 text-sm md:text-lg text-[#124848] cursor-pointer justify-between"
          >
            <span className="truncate">{category || "Category"}</span>
            <FaFilter className="text-xs md:text-base" />
          </div>

          {open && (
            <div className="absolute top-11 md:top-16 w-full bg-white border border-black/10 rounded-[8px] md:rounded-[10px] shadow-md overflow-hidden z-20">
              {categories.map((cat, index) => (
                <div
                  key={index}
                  onClick={() => {
                    setCategory(cat)
                    setOpen(false)
                  }}
                  className="px-3 md:px-4 py-2 md:py-3 hover:bg-[#e3ecec] cursor-pointer text-[#124848] text-sm md:text-base"
                >
                  {cat}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="relative w-full sm:w-[150px] md:w-[196px]">
          <div
            onClick={() => setSortOpen(!sortOpen)}
            className="h-10 md:h-[60px] w-full border border-black/20 rounded-[8px] md:rounded-[10px] flex items-center px-3 md:px-4 text-sm md:text-lg text-[#124848] cursor-pointer justify-between"
          >
            <span className="truncate">{sort || "Sort"}</span>
            <FaFilter className="text-xs md:text-base" />
          </div>

          {sortOpen && (
            <div className="absolute top-11 md:top-16 w-full bg-white border border-black/10 rounded-[8px] md:rounded-[10px] shadow-md overflow-hidden z-20">
              {sortOptions.map((option, index) => (
                <div
                  key={index}
                  onClick={() => {
                    setSort(option)
                    setSortOpen(false)
                  }}
                  className="px-3 md:px-4 py-2 md:py-3 hover:bg-[#e3ecec] cursor-pointer text-[#124848] text-sm md:text-base"
                >
                  {option}
                </div>
              ))}
            </div>
          )}
        </div>

        <button className="w-full sm:w-auto h-10 md:h-[60px] px-4 md:px-6 bg-[#e3ecec] border border-black/20 rounded-[8px] md:rounded-[10px] flex items-center justify-center gap-2 text-[#124848] font-semibold text-sm md:text-base hover:bg-[#d0dede] transition">
          <IoMdSearch className="h-4 md:h-5 w-4 md:w-5" />
          <span className="hidden sm:inline">Search</span>
        </button>

      </div>
       
      {item == "" && category == "" && barcode == "" 
      ?
      <InitialProducts 
        itemList={getSortedItems(itemList)} 
        currentPage={currentPage}
        itemsPerPage={itemsPerPage}
        totalPages={Math.ceil(getSortedItems(itemList).length / itemsPerPage) || 1}
        onPageChange={setCurrentPage}
        onProductClick={setSelectedProduct}
      />
      :
      item != "" ? <SearchProduct item = {item} url = {`/api/cgi/search.pl?search_terms=${item}&json=true`} sort={sort} onProductClick={setSelectedProduct} /> : category != "" ? <SearchProduct item = {category} url = {`/api/category/${category}.json`} sort={sort} onProductClick={setSelectedProduct} /> : <SearchProduct barcode = {barcode} url = {`/api/api/v0/product/${barcode}.json `} sort={sort} onProductClick={setSelectedProduct} />
      }

      {selectedProduct && (
        <ProductDetails product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}

    </div>
  )
}

export {ProductList, InitialProducts}