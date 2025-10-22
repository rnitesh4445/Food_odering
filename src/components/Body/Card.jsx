import React from 'react'


import './Card.css'

function Card({restaurant}) {
  const { name, cloudinaryImageId,avgRating,sla,cuisines,
locality
 } =
    restaurant.info;

  return (
    <div>
      <div className='card mt-4' style={{ width: "290px" }}>
      <div className='card-top'>
      <img
  width="100%"
  className='img-fluid rounded-top'
  src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_508,h_320,c_fill/${cloudinaryImageId}`}
  alt={name}
/>

      </div>
     <div className="card-body" style={{ padding: "8px" }}>
  <div className="title" style={{ margin: 0, fontWeight: 600, lineHeight: 1.2 }}>
    {name}
  </div>
  <div style={{ display: "flex", alignItems: "center", marginTop: "-8px" }}>
    <img src="../../../public/image/star.png" alt="" height="20" width="20" />
    <span style={{ marginLeft: "4px", fontWeight: 500 }}>{avgRating}</span>
    <span className='fs-2 fw-bold' style={{position:'relative',top:"-10px"}}>.</span>
    <span className='fs-6 fw-bold'>{sla.slaString}</span>
  </div>
  <div className='cuisines' style={{marginTop:"-8px",color:"gray"}}>
    {cuisines.join(",")}
  </div>
  <div style={{color:"gray"}}>{locality}</div>
</div>

    </div>
    
    </div>
  );
}


export default Card