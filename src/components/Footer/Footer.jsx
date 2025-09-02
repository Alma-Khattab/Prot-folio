

const Footer = ({text, title , image1 , image2 , image3 , image4}) => {
    return (
        <div className=" px-[70px]">

        <div className="border-t-2 w-full max-w-[calc(100% - 140px)] text-gray-400"></div>
        <div className="flex flex-col md:flex-row justify-between items-center h-auto md:h-[57px] pt-[32px] pb-[40px] gap-4 md:gap-0">
        <p className="font-normal text-[16px] text-center md:text-left">{text}</p>
        <p className="font-normal text-[16px] text-center md:text-left">{title}</p>
        <div className="flex gap-5 justify-center" >
            <a href="https://www.facebook.com/alma.khattab.96?mibextid=ZbWKwL" target="_blank" rel="noopener noreferrer">
                <button className="bg-blue-400 w-[25px] h-[25px] rounded-full cursor-pointer flex items-center justify-center text-white">{image1}</button>
            </a>
            
            <button className="bg-blue-400 w-[25px] h-[25px] rounded-[50px] cursor-pointer flex items-center justify-center text-white">{image2}</button>
            <button className="bg-blue-400 w-[25px] h-[25px] rounded-[50px] cursor-pointer flex items-center justify-center text-white">{image3}</button>
            <a href="https://www.instagram.com/almakhattab327" target="_blank" rel="noopener noreferrer">
            <button className="bg-blue-400 w-[25px] h-[25px] rounded-[50px] cursor-pointer flex items-center justify-center text-white">{image4}</button>
            </a>
        </div>
        </div>
        </div>
    )
}

export default Footer
