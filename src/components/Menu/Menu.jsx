import React from "react";
import "./Menu.css";
import axios from "axios";
import { useState,useEffect } from "react";
import ItemList from "./ItemList";
import { useParams } from "react-router-dom";
import MenuShimmer from "./MenuShimmer";

function Menu() {
  const {resid}=useParams();

    const [menu,setMenu]=useState([])
    useEffect(()=>{
          axios.get(`https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=17.4375084&lng=78.4482441&restaurantId=${resid}`)
          .then((response)=>{
            setMenu(response.data.data.cards[5].groupedCard.cardGroupMap.REGULAR.cards[3].card.card.
                       itemCards)
                        console.log(response.data.data.cards[5].groupedCard.cardGroupMap.REGULAR.cards[3].card.card.
                       itemCards)
          })
        },[])
   if (!menu || menu.length === 0) {
    return <MenuShimmer />;
  }
  return (
    <div>
      <header>
        <div className="bg-light">
          <div className="container my-5">
            <div className="row justify-content-center">
              <div className="col-8">
                <div className="restaurant-card">
                  <div className="p-3">
                    <h5 className="fw-bold mb-1">Biryani By Kilo</h5>
                    <p className="cuisine mb-2">
                      Biryani, Mughlai, North Indian
                    </p>

                    <div className="d-flex justify-content-between align-items-center">
                      <span className="rating-badge">
                        <i className="bi bi-star-fill"></i> 4.3
                      </span>
                      <span className="text-muted">• 35 mins</span>
                      <span className="text-muted">₹400 for two</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

  <main>
      <div className="container my-5">
    <div className="row justify-content-center">
      <div className="col-md-8 col-lg-6">
        <h4 className="text-center fw-bold mb-4">-- Menu --</h4>

        <div className="input-group search-box rounded-3">
          
          
    
          <input
            type="text"
            className="form-control border-0 bi bi-search p-2"
            placeholder="Search for dishes..."
          />
        </div>
       {
      menu.map((item)=>(
        <ItemList key={item.card.info.id} itemList={item}/>
      ))
    }
      </div>
    </div>
  </div>
   
</main>


    </div>
  );
}

export default Menu;
