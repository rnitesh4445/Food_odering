import React from 'react';

function Shimmer() {
  // Showing multiple shimmer cards to simulate loading
  const shimmerCards = new Array(12).fill("").map((_, index) => (
    <div
      key={index}
      className="card mt-4"
      style={{ width: "290px", height: "200px", backgroundColor: "#f0f0f0", borderRadius: "8px" }}
    >
      <div className="card-top" style={{ height: "120px", backgroundColor: "#e0e0e0", borderRadius: "8px 8px 0 0" }}></div>
      <div className="p-2">
        <div style={{ width: "80%", height: "20px", backgroundColor: "#e0e0e0", marginBottom: "8px", borderRadius: "4px" }}></div>
        <div style={{ width: "60%", height: "20px", backgroundColor: "#e0e0e0", borderRadius: "4px" }}></div>
      </div>
    </div>
  ));

  return <div className="d-flex flex-wrap gap-2">{shimmerCards}</div>;
}

export default Shimmer;
