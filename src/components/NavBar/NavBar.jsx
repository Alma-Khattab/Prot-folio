import { useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa";


const NavBar = ({text , items ,isDarkMode, toggleDarkMode }) => {
    
        const [activeIndex, setActiveIndex] = useState(0); 

        const handleNavClick = (event, id, index) => {
    event.preventDefault();
    setActiveIndex(index);

    const section = document.getElementById(id);
    if (section) {
        section.scrollIntoView({ behavior: "smooth" });
    }
};

    return (
        <nav id="main-nav"  className={`flex justify-between items-center fixed top-0 left-0 w-full pt-4 pb-4 shadow-md z-50 px-4 sm:px-6 md:px-[70px] ${
        isDarkMode
        ? "bg-gray-900 text-white"
        : "bg-white text-black"
    }`} > 
        <h1 className="text-xl sm:text-2xl font-semibold">{text}</h1>
        <ul className="hidden sm:flex overflow-x-auto no-scrollbar gap-4 sm:gap-6 text-sm sm:text-[16px] font-medium">
            {items?.map((item , index) =>{
                const isActive = index === activeIndex;
                return (
                    <a
                    
                    key={index}
                    href={`#${item.id}`}
                    onClick={() => setActiveIndex(index)} 
                    className={`cursor-pointer ${
    isActive
    ? (isDarkMode ? 'text-blue-400 font-semibold' : 'text-blue-600 font-semibold')
    : (isDarkMode ? 'text-white' : 'text-black')
}`}
                    >
                        
                        {item?.content}</a>
                )
            })} 
        </ul>

        <button  className="border-hidden w-[30px] h-[30px] ml-2 cursor-pointer" onClick={toggleDarkMode}> {isDarkMode ? <FaSun /> :<FaMoon /> }</button>
        </nav>
    )
}

export default NavBar 
