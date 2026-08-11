import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "../node_modules/bootstrap/dist/css/bootstrap.css";
import "../node_modules/bootstrap-icons/font/bootstrap-icons.css";
import"../node_modules/bootstrap/dist/js/bootstrap.bundle.js";
import axios from "axios";
import { DataBinding } from './data-binding.jsx'
import { Weather } from './weather.jsx';
// import { Fakestore } from '../../components/fakestore.jsx';
// import { Fakestore } from '../../components/fakestore-api/admin-dash-fakestore.jsx';
// import { EventDemo } from '../../Event-demo/event-demo.jsx';
// import { TwoWay } from '../../Event-demo/Two-way.jsx';
// import { MouseDemo } from '../../components/Event-demo/mouse_demo.jsx';
// import { MouseDown } from '../../components/mouse-event/mouse-down.jsx';
import { EmiCalculator } from '../../components/key-demo/EMI-calculator.jsx';
import { KeyDemo } from '../../components/key-demo/keyDemo.jsx';
import { DebounceDemo } from '../../components/key-demo/debounce-demo.jsx';



createRoot(document.getElementById('root')).render(
  <StrictMode>

   <KeyDemo/>
  
  </StrictMode>,
)
