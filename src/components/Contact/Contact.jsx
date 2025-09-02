import { FaArrowRight } from "react-icons/fa"


const Contact = ({dev1 , dev2 , text , title , btn , icon}) => {
    return (
        <div id="contact" className="relative z-0 pt-[100px] px-6 md:px-[92px] flex justify-center overflow-hidden" style={{ minHeight: '450px' }}>
        <div className="h-[347px] w-full md:w-[1169px] rounded-4xl bg-blue-400 absolute" style={{ transform: 'rotate(-1.34deg)' }}>{dev1}</div>
        <div className="h-[348px] w-full md:w-[1169px] rounded-4xl bg-purple-900 absolute">{dev2}</div>
        <img src={icon} alt="Icon" className="w-full md:w-[1169px] rounded-4xl absolute"/>
        <div  className="relative flex flex-col md:flex-row justify-center items-center w-full mt-[20px] md:mt-0 z-10 md:gap-x-10">
            <div className="w-full md:w-[598px] pt-[106px] pb-[106px] text-center md:text-left">
                <h1 className="font-semibold text-4xl md:text-5xl text-white pb-[9px]">{text}</h1>
                <p className="font-normal text-[20px] text-white">{title}</p>
            </div>
            <button 
            onClick={() => {
                document.getElementById('contactS').scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-[155px] h-[50px] rounded-[6px] bg-blue-400 text-white flex items-center justify-center gap-2 cursor-pointer flex-shrink-0 mx-auto md:mx-0" >{btn}<FaArrowRight /></button>
        </div>
        </div>
    )
}

export default Contact
