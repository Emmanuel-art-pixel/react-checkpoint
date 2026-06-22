import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";
import "bootstrap/dist/css/bootstrap.min.css";
import { Card } from "react-bootstrap";

function App() {
  const firstName = "Emmanuel";

  return (
    <div className="container d-flex justify-content-center align-items-center mt-5">
      <Card style={{ width: "18rem", boxShadow: "0 4px 8px rgba(0,0,0,0.1)" }}>
        <Card.Body className="text-center">
          <Image />
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      <div className="mt-4 text-center">
        <h3>{firstName ? `Hello, ${firstName}!` : "Hello, there!"}</h3>
        {firstName && (
          <img
            src="https://unsplash.com/photos/pink-and-white-wireless-headphones-Zam8TvEgN5o"
            alt="Greeting"
            className="mt-3"
            style={{ borderRadius: "50%" }}
          />
        )}
      </div>
    </div>
  );
}

export default App;
