
import Navbar from './Navbar';
import Card from './Card';
import Footer from './Footer';

function Homepage() {
  return (<>

    <Navbar/>
    {/* <Card/> */}
    <p>this is test</p>
    <div className="row justify-content-center align-items-center object-fit: contain">

      <div className="col-3 text-center bg-dark text-light rounded">
        <Card
          image="https://images.unsplash.com/photo-1795077772958-65d91b340377?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
          title="Sample Article"
          description="This is a sample article description."
          link="#"
        />
      </div>

      <div className="col-3 text-center bg-dark  rounded">
        <Card
          image="https://images.unsplash.com/photo-1789758385728-608f98997c33?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDE%3Dhttps://via.placeholder.com/150"
          title="Sample Article"
          description="This is a sample article description."
          link="#"
        />
      </div>


      <div className="col-3 text-center bg-dark text-light  rounded">
        <Card
          image="https://images.unsplash.com/photo-1790890075730-5c4f120ac30f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
          title="Sample Article"
          description="This is a sample article description."
          link="#"
        />
      </div>

      <div className="col-3 text-center bg-dark text-light border-dark  rounded">
        <Card
          image="https://images.unsplash.com/photo-1790939103749-dcae199a247d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
          title="Sample Article"
          description="This is a sample article description."
          link="#"
        />
      </div>
    </div>
    <Footer/>
  </>);
}
export default Homepage;