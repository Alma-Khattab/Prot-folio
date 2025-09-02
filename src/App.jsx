
import NavBar from "./components/NavBar/NavBar"
import { FaInstagram, FaMoon, FaTwitter } from "react-icons/fa";
import Footer from "./components/Footer/Footer";
import { GrFacebookOption } from "react-icons/gr";
import { TiSocialLinkedin } from "react-icons/ti";
import { Route,  Routes } from "react-router-dom";
import Page1 from "./pages/Page1";
import ProjectsPage from "./pages/ProjectsPage";
import ProjectsPage2 from "./pages/ProjectsPage2";
import ProjectsPage3 from "./pages/ProjectsPage3";
import ProjectsPage4 from "./pages/ProjectsPage4";
import ProjectsPage5 from "./pages/ProjectsPage5";
import { useState } from "react";
import './App.css';
import ProjectsPage6 from "./pages/ProjectsPage6";


function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };
  return (
    <div className={isDarkMode ? "dark-mode" : "light-mode"}>
      <NavBar isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} 
      text="Alma"
      items={[
        { id:"home" , content:"Home"},
        { id :"aboutMe ", content : "About me"},
        {id :"Education ", content : "Education"},
        { id :"projects ", content :"projects"},
        {id :"contact ", content:" contact"}
      ]}
      />

      <Routes>
        <Route path="/" element={<Page1 />} />
        <Route path="/1" element={<ProjectsPage />} />
        <Route path="/2" element={<ProjectsPage2 />} />
        <Route path="/3" element={<ProjectsPage3/>}/>
        <Route path="/4" element={<ProjectsPage4/>}/>
        <Route path="/5" element={<ProjectsPage5/>}/>
        <Route path="/6" element={<ProjectsPage6/>}/>
      </Routes>

    <Footer
    text="@ 2024. All Rights Reserved"
    title="Develpoment by Lorina"
    image1={<GrFacebookOption />}
    image2={<FaTwitter />}
    image3={<TiSocialLinkedin />}
    image4={<FaInstagram />}
    />
    </div>
  )
}

export default App
