import React from 'react'

function MenuShimmer() {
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
       Array.from({length:10}).map((_,index)=>(
           <div className="card my-4 p-3 shadow-sm rounded-4 " key={index} style={{backgroundColor:"#f2f2f2"}}>
      <div className='d-flex justify-content-between align-items-center'>
      

        <div className='text-end flex-grow-1 ms-3'>
          <p className="text-success fw-bold mb-2">
           
            <span className="text-muted text-decoration-line-through ms-2"></span>
          </p>

          <button 
            className="btn  fw-semibold px-4 py-1 rounded-pill shadow-sm"
            style={{
              transition: "all 0.2s ease-in-out",
            }}
            
          >
        
          </button>
        </div>
      </div>

      <div className="card-body px-0">
        <h5 className="card-title mb-2"></h5>
        <p className="card-text text-muted small"></p>
      </div>
    </div>
      ))
    }
      </div>
    </div>
  </div>
   
</main>


    </div>
  )
}

export default MenuShimmer