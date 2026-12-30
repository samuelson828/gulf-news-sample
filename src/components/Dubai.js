import Card from "./Card";
import Footer from "./Footer";
import Navbar from "./Navbar";  


function Dubai() {
  return (
    <>
    <Navbar/>
   <div className="row justify-content-center align-items-center object-fit: contain">

      <h3 className="text-center m-8">DUBAI NEWS</h3>

      <div className="col-3 text-center bg-dark text-light rounded">
        <Card
          image="https://images.pexels.com/photos/39029858/pexels-photo-39029858.jpeg?auto=compress&cs=tinysrgb&w=600"
          title="Sample Article"
          description="This is a sample article description."
          link="#"
        />
      </div>

      <div className="col-3 text-center bg-dark  rounded">
        <Card
          image="https://images.pexels.com/photos/39029858/pexels-photo-39029858.jpeg?auto=compress&cs=tinysrgb&w=600"
          title="Sample Article"
          description="This is a sample article description."
          link="#"
        />
      </div>


      <div className="col-3 text-center bg-dark text-light  rounded">
        <Card
          image="https://images.pexels.com/photos/39029858/pexels-photo-39029858.jpeg?auto=compress&cs=tinysrgb&w=600"
          title="Sample Article"
          description="This is a sample article description."
          link="#"
        />
      </div>

      <div className="col-3 text-center bg-dark text-light border-dark  rounded">
        <Card
          image="https://images.pexels.com/photos/39029858/pexels-photo-39029858.jpeg?auto=compress&cs=tinysrgb&w=600 "
          title="Sample Article"
          description="This is a sample article description."
          link="#"
        />
      </div>
    </div>

    <Card/>
    <Footer/>
    </>
    ); 
}
export default Dubai;