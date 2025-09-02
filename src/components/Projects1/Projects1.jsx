import { useState } from "react";
import { Link, Links, useParams } from "react-router-dom"



const Projects1 = ({image , text , title , icon , discription ,text2, text3,text4, title2 , title3 ,title4 ,btn,link ,link2}) => {

    const params = useParams();
    console.log(params);
    const [isFullscreen, setIsFullscreen] = useState(false);
    return (
        <div className="flex flex-col md:flex-row justify-around gap-10 md:gap-[43px] px-6 md:px-[70px] pt-[94px] h-auto md:h-[400px]">
        <div onClick={() => setIsFullscreen(true)} className="w-full md:w-[613px] h-[400px] rounded-[8px] cursor-pointer">{image}</div>
        <div className="w-full md:w-1/2 h-[400px] flex flex-col justify-between">
            <div className="flex justify-between items-center mb-4">
                
                <div className="w-full md:w-auto">
                    <h1 className="font-semibold text-[28px] pb-[10px]">{text}</h1>
                    <p className="font-medium text-[14px] text-gray-400">{title}</p>
                </div>
                <div onClick={() => window.open(link, '_blank')}
                className="w-[35px] h-[35px] cursor-pointer">{icon}</div>
            </div>
        <p className="font-normal text-[16px] pb-[17px]">{discription}</p>
        <p className="pb-[11px] font-medium text-[18px] ">{text2}<span className="font-normal text-[18px]">{title2}</span></p>
        <p className="pb-[11px] font-medium text-[18px] ">{text3}<span className="font-normal text-[18px]">{title3}</span></p>
        <p className="font-medium text-[18px] ">{text4}<span className="font-normal text-[18px]">{title4}</span></p>
        <button className="w-full md:w-[163px] h-[51px] bg-blue-400 rounded-[8px] text-white mt-[29px] cursor-pointer" onClick={() => window.open(link2, '_blank')}>{btn}</button>
        </div>
        {isFullscreen && (
        <div 
            className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 cursor-pointer"
            onClick={() => setIsFullscreen(false)}
            >
            <img src={image.props.src} alt="Full Screen" className="max-w-full max-h-full rounded-[8px]" />
            </div>
        )}
        </div>
        
    )
}

export default Projects1
