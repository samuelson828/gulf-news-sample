
function Footer() {
  return (
    <footer className="footer mt-5 py-3 bg-dark text-light">
      <div className="row justify-content-center align-items-center mt-5 py-3 bg-dark text-light">

        <div className="col-3 m-3 text-center bg-dark text-light py-3 mb-3 border border-dark rounded m-3 p-3">
          <ul className="nav justify-content-center">
            <li className="nav-item">
              <a className="nav-link active" aria-current="page" href="#">
                HOME
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link active" aria-current="page" href="#">
                BUSINESS
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link active" aria-current="page" href="#">
                SPORTS  
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link active" aria-current="page" href="#">
                ENTERTAINMENT           
              </a>
            </li>       
          </ul>
        </div>

        <div className="col-3 m-3 text-center bg-dark text-light py-3 mb-3 border border-dark rounded">
            <h5 className="text-center">FOLLOW US ON</h5>
          <ul className="nav justify-content-center">
            <li className="nav-item">
              <a className="nav-link active" aria-current="page" href="#">
                TikTok
              </a>
            </li>
          </ul>
        
          <ul className="nav justify-content-center mb-3 py-3">
            <li className="nav-item">
              <a className="nav-link active" aria-current="page" href="#">
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="row justify-content-center align-items-center">   
        <p className="text-center">&copy; 2024 Gulf News. All rights reserved.</p>
      </div>
    </footer>
  );
}
export default Footer;