import "./App.css";
import Navigation from "./src/components/ui/Navigation.jsx";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';
import Home from "./src/pages/Home.jsx";



function App() {

  return (
    <div>
      <Navigation/>
      <Home/>
    </div>
  );
}

export default App;
