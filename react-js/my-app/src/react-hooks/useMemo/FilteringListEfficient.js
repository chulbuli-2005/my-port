import React from 'react'
import { useState,useMemo } from 'react'

const FilteringListEfficient = () => {
    const[search,setSearch]=useState("");
    const items=useMemo(()=>{return["apple","banana","orange","mango","grapes","jackfruit","strawberry"];
    },[]);

    const filterItems=useMemo(()=>{
        return items.filter((item)=>
            item.toLowerCase().includes(search.toLowerCase())
        );
    },[search,items])
  return (
    <div>
      <h2>Search</h2>
      <input type='text'
        value={search}
        placeholdre='Search Fruits'
        onChange={(e)=>setSearch(e.target.value)}
      />

      <ul>
        {filterItems.map((item,index) =>{
         return <li key={item}>{item}</li>
        })}
      </ul>
    </div>
  )
}

export default FilteringListEfficient
