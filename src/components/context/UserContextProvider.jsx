import React from 'react'
import UserContext from './UserContext'
import { useEffect } from 'react'
import axios from 'axios'

function UserContextProvider({children}) {
    const [restaurantList,setRestaurantList]=React.useState([])
 
 const[filterList,setFilterList]=React.useState([])
 
  
  useEffect(()=>{
      console.log("useEffect")
       axios.get("https://www.swiggy.com/dapi/restaurants/list/v5?lat=17.38430&lng=78.45830&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING")
       .then((response)=>{
         const restaurants =
      response?.data?.data?.cards?.find(item =>
        item?.card?.card?.id?.includes("restaurant_grid_listing")
      )?.card?.card?.gridElements?.infoWithStyle?.restaurants || [];
  console.log(response.data.data)
    setRestaurantList(restaurants);
    setFilterList(restaurants);
       })
  },[])


  return (
    <UserContext.Provider value={{restaurantList,setRestaurantList,filterList,setFilterList}}>
        {children}
    </UserContext.Provider>
  )
}

export default UserContextProvider