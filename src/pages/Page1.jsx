import { BsTelephone } from "react-icons/bs"
import { CiLocationOn } from "react-icons/ci"
import { FaArrowUp } from "react-icons/fa"
import { MdOutlineEmail } from "react-icons/md"
import Hero from "../components/Hero/Hero"
import About from "../components/About/About"
import Education from "../components/Education/Education"
import TheProjects from "../components/TheProjects/TheProjects"
import ContactS from "../components/ContactS/ContactS"
import Contact from "../components/Contact/Contact"
import { useParams } from "react-router-dom"

const Page1 = () => {
    
    
    return (
        <>
        <Hero
        img1={"/Prot-folio/assets/img/Lines.svg"}
        img2={"/Prot-folio/assets/img/Circle.png"}
        img3={"/Prot-folio/assets/img/squers.svg"}
        img4={"/Prot-folio/assets/img/Image.png"}
        textDef="HEY!"
        text="  I’m Alma, Frontend Developer"
        title="Agency-quality Webflow websites with the personal touch of a freelancer."
        btn="Download Cv"
        />

        <About
        image={"/Prot-folio/assets/img/Totals.png"}
        text="About Me "
        title="A passionate UI designer with a keen eye for detail and creativity. Dedicated to crafting user-friendly and visually appealing digital experiences"
        text2="HTML5"
        text3="CSS3"
        text4="Javascript"
        text5="React"
        />

        <Education
        title="Education and Experience"
        text="Education & Experience"
        image1={"/Prot-folio/assets/img/ImagesL.svg"}
        image2={"/Prot-folio/assets/img/ImagesR.svg"}
        address="Experince Designer"
        address2="Frontend Developer"
        discription1="I design user experiences that are easy, clear, and enjoyable , I focus on making products useful and delightful. "
        discription2="I build the parts of websites and apps that users interact with, creating designs that look good and work well."
        btn={<FaArrowUp />}
        />

        <Contact
        dev1 =""
        dev2=""
        icon={"/Prot-folio/assets/img/llinesss.svg"}
        text="Try me out, risk free!"
        title="If you’re not happy with the design after the first draft,I’ll refund your deposit, no questions asked"
        
        btn="Contact"
        />

        <TheProjects
        text="Portfolio"
        title="My Creative Works Latest "
        titleD="Projects"
        btn="View Github "
        items={[
        {
        id:1,
        image1:<img src='/Prot-folio/assets/img/flora.png'/>,
        address:"Flora",
        discription:"Html-Css3-Vanilla javscript",
        image2:<img src='/Prot-folio/assets/img/Icon.png'/>,
        link:"https://alma-khattab.github.io/project1/"
        },
        {
            id:2,
        image1:<img src='/Prot-folio/assets/img/react.png'/>,
        address:"Sign In/Sign UP",
        discription:"Html-Css3-React javscript",
        image2:<img src='/Prot-folio/assets/img/Icon.png'/>,
        link:" https://alma-khattab.github.io/vite/"
        },
        {
            id:3,
        image1:<img src='/Prot-folio/assets/img/sking.png'/>,
        address:"Activites",
        discription:"Html-Css3-Vanilla javscript",
        image2:<img src='/Prot-folio/assets/img/Icon.png'/>,
        link:" https://alma-khattab.github.io/project3/"
        },
        {
            id:4,
        image1:<img src='/Prot-folio/assets/img/Skills.png'/>,
        address:"Movies",
        discription:"Html-Css3-Vanilla javscript",
        image2:<img src='/Prot-folio/assets/img/Icon.png'/>,
        link:" https://alma-khattab.github.io/project4/"
        },
        {
            id:5,
        image1:<img src='/Prot-folio/assets/img/Shoes.png'/>,
        address:"A store",
        discription:"Html-Css3-Vanilla javscript",
        image2:<img src='/Prot-folio/assets/img/Icon.png'/>,
        link:" https://alma-khattab.github.io/project6/"
        },
        {
            id:6,
        image1:<img src='/Prot-folio/assets/img/Posts.png'/>,
        address:"Posts",
        discription:"Html-Css3-Vanilla javscript",
        image2:<img src='/Prot-folio/assets/img/Icon.png'/>,
        link:"https://github.com/Alma-Khattab/project5.git"
        }
        ]}
        />

        <ContactS
        text="Contact"
        title="Let’s Discuss Your "
        titleS="Project"
        image={<BsTelephone />}
        desc="Call me"
        tele="+96397399394"
        image2={<MdOutlineEmail />}
        desc2="Email me"
        tele2="almakhattab7@gmail.com"
        image3={<CiLocationOn />}
        desc3="Address"
        tele3="Damascus,syria"
        btn="Send Message"
        />
        </>
    )
}

export default Page1
