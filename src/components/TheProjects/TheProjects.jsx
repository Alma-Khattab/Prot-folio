import { MdArrowOutward } from "react-icons/md"
import { Link } from "react-router-dom"


const TheProjects = ({text , title , btn ,titleD , items,link }) => {


    return (
        <div id="projects" className="pl-5 pr-5 md:pl-[70px] md:pr-[70px] overflow-x-hidden">
        <div className="flex flex-row flex-wrap justify-between pt-[94px] px-5 gap-8 md:gap-[100px] min-h-[146px]">
            <div>
            <p className="font-medium text-[20px] text-blue-400 pb-2">{text}</p>
            <h1 className="font-semibold text-[40px] w-[340px] md:w-[362px]">{title}<span className="text-blue-400">{titleD}</span></h1>
            </div>
                <button onClick={() => window.open("https://github.com/Alma-Khattab" , "_blank")}
                className="flex items-center justify-center gap-2 w-[163px] h-[50px] rounded-[8px] bg-blue-400 text-white cursor-pointer mt-[40px] md:mt-0">{btn}<MdArrowOutward /></button>
            
        </div>
        <div className="flex flex-col md:flex-row flex-wrap gap-[58px] items-center pt-[25px]  justify-center md:justify-around ">
                {items?.map((item , index) => {
                return(
                    <div key={index} className="w-full md:w-[370px]">
                        <div className="w-[300px] h-[200px] md:w-[370px] md:h-[220px] rounded-[8px]">{item?.image1}</div>
                        <div className="flex gap-[93px]">
                        <div>
                        <h2 className="font-semibold text-[22px] pb-[11px]">{item?.address}</h2>
                        <Link to={`/${item.id}`}  className="font-normal text-[16px] cursor-pointer">{item.discription}</Link>
                        </div>
                        <div>
                        <div className="pt-[33px] cursor-pointer" onClick={() => window.open(item.link, '_blank')}>{item?.image2}</div>
                        </div>
                        </div>
                        </div>
                )
            })}
            </div>
        </div>
    )
}

export default TheProjects
