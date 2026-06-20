
 import "./App.css";
import About from "./components/About";
import Alert from "./components/Alert";
import Navbar from "./components/Navbar";
import TextForm from "./components/TextForm";
import React, { useState } from 'react'
import{
  BrowserRouter as Router,
 Routes,
  Route,
  Link
} from 'react-router-dom'

function App() {
  const[alert,setAlert]=useState(null);
const showAlert=(message,type)=>{
  setAlert({
    msg:message,
    type:type
  })
  setTimeout(() => {
    setAlert(null)
    
  }, 3000);

}
const[mode,setmode]=useState('light')
const togglemode=()=>{

if(mode==='light'){
  setmode('dark')
    document.body.style.backgroundColor='#042743'
    showAlert("dark mode has been enabled","success")
}
else{

  setmode('light')
      document.body.style.backgroundColor='white'
      showAlert("light mode has been enabled","success")

}

}


  return (
    <>
     <Router>
  <Navbar
    title="TextUtils"
    HomeText="Home"
    AboutText="About"
    mode={mode}
    togglemode={togglemode}
  />

  <Alert alert={alert} />

  <div className="container my-3">
    <Routes>
      <Route path="/about" element={<About />} />
      <Route
        path="/"
        element={
          <TextForm
            showAlert={showAlert}
            heading="enter the some text in the textarea"
            mode={mode}
          />
        }
      />
    </Routes>
  </div>
</Router>

    </>
    
  );
}

export default App;
