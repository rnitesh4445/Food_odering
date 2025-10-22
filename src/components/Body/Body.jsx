import React, { useContext } from "react";
import Card from "./Card";
import { Link } from "react-router-dom";
import Shimmer from "./Shimmer";
import UserContext from "../context/UserContext"; 

function Body() {
  const { restaurantList, filterList, setFilterList,id } = useContext(UserContext);

  if (!restaurantList || restaurantList.length === 0) {
    return <Shimmer />;
  }

  return (

    <div className="m-3">
     

      <div className="mt-4 d-flex flex-wrap gap-1">
        {filterList.map((r) => (
              <Link to={`/menu/${r.info.id}`} className=" text-decoration-none" key={r.info.id}>
                  <Card key={r.info.id} restaurant={r} />
              </Link>
        

        ))}
        
      </div>
    </div>
    
  );
}

export default Body;
