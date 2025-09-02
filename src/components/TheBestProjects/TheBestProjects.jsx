import { useState } from "react";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";


const TheBestProjects = ({text,title,titleD,items}) => {
    
            const [currentIndex, setCurrentIndex] = useState(0);
        const itemsLength = items.length;

        const hasPrev = currentIndex > 0;
            const hasNext = currentIndex < itemsLength - 3;
        const handlePrev = () => {
            if (hasPrev) setCurrentIndex(currentIndex - 1);
        };

        const handleNext = () => {
            if (hasNext) setCurrentIndex(currentIndex + 1);
        };

    return (
        <div className="px-6 sm:px-10 md:px-[70px] pt-20 pb-[94px]">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-14 gap-4 sm:gap-0">
                <div>
                <p className="font-medium text-[20px] text-blue-400">{text}</p>
                <h1 className="font-semibold text-[40px] text-black">{title}<span className="text-blue-400">{titleD}</span></h1>
            </div>
            <div className="moves flex gap-2 pt-10">
            <div 
                onClick={() => {
                if(hasPrev) handlePrev();
                }}
                className={`rounded-full w-[35px] h-[35px] border-[1px] border-hover flex justify-center items-center transition 
                    ${hasPrev ? "hover:bg-hover cursor-pointer" : "opacity-30 cursor-not-allowed"} `}
                >
                <IoIosArrowBack className="text-colordate hover:text-lightMode" />
                </div>
                <div
                onClick={() => {
                if(hasNext) handleNext();
                }}
                className={`rounded-full w-[35px] h-[35px] border-[1px] border-hover flex justify-center items-center transition 
                    ${hasNext ? "hover:bg-hover cursor-pointer" : "opacity-30 cursor-not-allowed"} `}
                >
                <IoIosArrowForward className="text-colordate hover:text-lightMode" />
                </div>
            </div>
            </div>
        <div className="flex flex-col md:flex-row gap-6 md:gap-[58px] justify-center md:justify-around">
            {items.slice(currentIndex, currentIndex + 3)?.map((item , index) => {
                return(
                    <div key={index} className="w-full md:w-[370px]">
                        <div className="w-full h-[220px] rounded-[8px] overflow-hidden">{item?.image1}</div>
                        <div className="flex gap-[93px]">
                        <div>
                        <h2 className="font-semibold text-[22px] pb-[11px]">{item?.address}</h2>
                        <p  className="font-normal text-[16px] cursor-pointer">{item.discription}</p>
                        </div>
                        <div>
                        <div className="pt-[33px]">{item?.image2}</div>
                        </div>
                        </div>
                        </div>
                )
            })}
        </div>
        </div>
    )
}

export default TheBestProjects
