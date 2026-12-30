import Footer from "./Footer";
import Navbar from "./Navbar";
import Card from "./Card"; 
 

function Bussiness() {
  return (<>
    <Navbar />

    <div className="row justify-content-center align-items-center object-fit: contain">

      <h3 className="text-center m-8">BUSINESS NEWS</h3>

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
          image="https://images.unsplash.com/photo-1777846741247-54042e6482a7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
          title="Sample Article"
          description="This is a sample article description."
          link="#"
        />
      </div>


      <div className="col-3 text-center bg-dark text-light  rounded">
        <Card
          image="https://images.unsplash.com/photo-1790939103749-dcae199a247d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
          title="Sample Article"
          description="This is a sample article description."
          link="#"
        />
      </div>

      <div className="col-3 text-center bg-dark text-light border-dark  rounded">
        <Card
          image="https://images.unsplash.com/photo-1777846741247-54042e6482a7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
          title="Sample Article"
          description="This is a sample article description."
          link="#"
        />
      </div>
    </div>

    <Card/>
    <Footer/>
  </>);
}

export default Bussiness;