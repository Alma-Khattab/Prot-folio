import Projects1 from "../components/Projects1/Projects1"
import TheBestProjects from "../components/TheBestProjects/TheBestProjects"


const ProjectsPage3 = () => {
    return (
        <>
        <Projects1
        image = {<img src='/Prot-folio/assets/img/sking.png'/>}
        text="Activites"
        title="12-5-2024"
        icon={<img src='/Prot-folio/assets/img/Icon.png'/>}
        link=" https://alma-khattab.github.io/project3/"
        discription="An exceptional variety of fun and exciting activities for everyone, offering a unique and thrilling experience to make the most of your time."
        text2="Basic Languages"
        title2="  :  Html5 , Css"
        text3="Framework "
        title3=": Bootstrap"
        btn="Github Repo"
        link2="https://github.com/Alma-Khattab/project3.git"
        />
        <TheBestProjects
        text="Portfolio"
        title="The Best "
        titleD="Projects"
        image1={'/Prot-folio/assets/img/Group1.png'}
        image2={'/Prot-folio/assets/img/Group2.png'}
        items={[
            {
            id:1,
            image1:<img src='/Prot-folio/assets/img/flora.png'/>,
            address:"Flora",
            discription:"Html-Css3-Vanilla javscript",
            image2:<img src='/Prot-folio/assets/img/Icon.png'/>
            },
            {
                id:2,
            image1:<img src='/Prot-folio/assets/img/react.png'/>,
            address:"Sign In/Sign UP",
            discription:"Html-Css3-React javscript",
            image2:<img src='/Prot-folio/assets/img/Icon.png'/>
            },
            {
                id:3,
            image1:<img src='/Prot-folio/assets/img/sking.png'/>,
            address:"Activites",
            discription:"Html-Css3-Vanilla javscript",
            image2:<img src='/Prot-folio/assets/img/Icon.png'/>
            },
            {
                id:4,
            image1:<img src='/Prot-folio/assets/img/Skills.png'/>,
            address:"Movies",
            discription:"Html-Css3-Vanilla javscript",
            image2:<img src='/Prot-folio/assets/img/Icon.png'/>
            },
            {
                id:5,
            image1:<img src='/Prot-folio/assets/img/Shoes.png'/>,
            address:"A store",
            discription:"Html-Css3-Vanilla javscript",
            image2:<img src='/Prot-folio/assets/img/Icon.png'/>
            },
            {
                id:6,
            image1:<img src='/Prot-folio/assets/img/Posts.png'/>,
            address:"Posts",
            discription:"Html-Css3-Vanilla javscript",
            image2:<img src='/Prot-folio/assets/img/Icon.png'/>
            }
            ]}
        />
        </>
    )
}

export default ProjectsPage3
