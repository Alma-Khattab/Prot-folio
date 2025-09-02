import Projects1 from "../components/Projects1/Projects1"
import TheBestProjects from "../components/TheBestProjects/TheBestProjects"


const ProjectsPage6 = () => {
    return (
        <div>
        <Projects1
        image = {<img src='/Prot-folio/assets/img/Posts.png'/>}
        text="Posts"
        title="12-5-2024"
        icon={<img src='/Prot-folio/assets/img/Icon.png'/>}
        link="https://github.com/Alma-Khattab/project5.git"
        discription="Posts are pieces of content shared on social media platforms or websites. They can include text, images, videos, or links, aimed at sharing ideas, news, photos, or engaging with others."
        text2="Basic Languages"
        title2="  :  Html5 , Css , Javascript"
        text3="Framework "
        title3=": Bootstrap"
        text4="Libraries "
        title4=": React.js"
        btn="Github Repo"
        link2="https://alma-khattab.github.io/project5/"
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
        </div>
    )
}

export default ProjectsPage6
