import Flexit from './compornets/flexit';
import 'bootstrap/dist/css/bootstrap.min.css';
// import "bootstrap/dist/js/bootstrap,.bundle.min";
import './App.css';
import {
  BrowserRouter as Router,
  // Switch,
  // Route
} from "react-router-dom";


function App() {


  return (
    <div className="App">
      <Router>
        <Flexit />
      </Router>
    </div>
  );
}

export default App;
