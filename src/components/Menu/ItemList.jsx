import React from 'react'
import "./Menu.css"

function ItemList({ itemList }) {
  const { name, finalPrice, description, imageId,price,defaultPrice,cloudinaryImageId
 } = itemList.card.info
      const priceValue = finalPrice || price || defaultPrice || 0; 
const formattedPrice = (priceValue / 100).toLocaleString('en-IN', {
  style: 'currency',
  currency: 'INR'
});

  return (
    <div className="card my-4 p-3 shadow-sm rounded-4 " style={{backgroundColor:"#f2f2f2"}}>
      <div className='d-flex justify-content-between align-items-center'>
        <img
          src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_200,c_fill/${imageId || 
cloudinaryImageId
}`}
          className="rounded-3"
          alt="Dish"
          style={{ height: "150px", width: "150px", objectFit: "cover" }}
        />

        <div className='text-end flex-grow-1 ms-3'>
          <p className="text-success fw-bold mb-2">
            { formattedPrice }
            {/* <span className="text-muted text-decoration-line-through ms-2">₹199</span> */}
          </p>

          <button 
            className="btn btn-outline-success fw-semibold px-4 py-1 rounded-pill shadow-sm"
            style={{
              transition: "all 0.2s ease-in-out",
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = "#198754"}
            onMouseLeave={(e) => e.target.style.backgroundColor = ""}
          >
            ADD
          </button>
        </div>
      </div>

      <div className="card-body px-0">
        <h5 className="card-title mb-2">{name}</h5>
        <p className="card-text text-muted small">{description}</p>
      </div>
    </div>
  )
}

export default ItemList
