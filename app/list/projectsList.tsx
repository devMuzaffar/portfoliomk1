import {
  Firebase,
  MongoDB,
  Next,
  Node,
  Nuxt,
  Prisma,
  Reactjs,
  ReduxActions,
  Sass,
  Shadcn,
  Supabase,
  Tailwind,
  TypeScript,
  Vite
} from "@react-symbols/icons";
import { SiExpress, SiMui, SiPrimeng, SiVuetify } from "react-icons/si";
import AngularIcon from "../components/ui/AngularIcon";
import Bootstrap from "../components/ui/Bootstrap";
import CSS from "../components/ui/CSS";
import HTML from "../components/ui/HTML";
import Javascript from "../components/ui/Javascript";

const reactTechIcons = [
  <Reactjs key={"react"} />,
  <Javascript key={"javascript"} />,
  <CSS key={"css"} />,
  <HTML key={"html"} />,
];
const viteTechIcons = [...reactTechIcons, <Vite key={"vite"} />];
const basicTechIcons = [...viteTechIcons.slice(2, 4)];
const javascriptTechIcons = [...reactTechIcons.slice(1, 4)];
const reactMuiIcons = [
  <SiMui key={"mui"} className="text-blue-500" />,
  ...reactTechIcons.slice(0, 1),
];

//
// Recent Projects
//
export const recentProjects = [
  // Legal Flow
  {
    img: "/assets/projects/legalflow.jpg",
    title: "Legal Flow",
    githubLink: "https://github.com/devMuzaffar/LegalFlow",
    siteLink: "https://legalflow-mk.netlify.app/",
    icons: [
      <AngularIcon key={"angular"} />,
      <SiPrimeng key={"primeng"} />,
      <Tailwind key={"tailwind"} />,
      <Supabase key={"supabase"} />,
    ],
  },

  // IMIS
  {
    img: "/assets/projects/imis.png",
    title: "Government IMIS Dashboard",
    icons: [
      <Next key={"next"} />,
      <TypeScript key={'typescript'}/>,
      <SiMui key={"mui"} className="text-blue-500" />,
      <Tailwind key={"tailwind"} />,
    ],
  },

  // GRC
  {
    img: "/assets/projects/grc-dashboard.png",
    title: "GRC Enterprise Dashboard",
    icons:  [
      <Nuxt key={"nuxt"} />,
      <TypeScript key={'typescript'}/>,
      <SiVuetify key={"vuetify"} />,
      <Tailwind key={"tailwind"} />,
    ],
  },

  // MERCHANT
  {
    img: "/assets/projects/merchant.png",
    title: "Merchant Portal",
    icons: [
      <Next key={"next"} />,
      <TypeScript key={'typescript'}/>,
      <Tailwind key={"tailwind"} />,
      <Shadcn key={"shadcn"} />,
    ],
  },

  // PTS Education
  {
    img: "/assets/projects/pts.png",
    title: "PTS Education",
    githubLink: "https://github.com/devMuzaffar/pts-web",
    siteLink: "https://ptseducation.vercel.app/",
    icons: [
      <Next key={"next"} />,
      <Tailwind key={"tailwind"} />,
      <SiMui key={"mui"} className="text-blue-500" />,
      <ReduxActions key={"redux"} />,
      <Prisma key={"prisma"} />,
      <MongoDB key={"mongo"} />,
    ],
  },

  // Cyber Shield
  {
    img: "/assets/projects/cybershield.png",
    title: "CyberShield Training Portal",
    githubLink: "https://github.com/devMuzaffar/cybershield-pro",
    siteLink: "https://cybershieldintra.vercel.app/",
    icons: [
      <Next key={"next"} />,
      <Tailwind key={"tailwind"} />,
      <Shadcn key={"shadcn"} />,
      <Supabase />
    ],
  },

];

//
// Full Stack Projects
//
export const fullStackProjects = [

  // Legal Flow
  recentProjects[0],

  // Cyber Shield
  recentProjects[5],

  // Coin Bounce
  {
    img: "/assets/projects/coinbounce.png",
    title: "Coin Bounce",
    githubLink: "https://github.com/devMuzaffar/coin-bounce/",
    siteLink: "https://coin-bounce-ui.onrender.com/",
    icons: [
      <Reactjs key={"react"} />,
      <Node key={"node"} />,
      <SiExpress key={"express"} />,
      <MongoDB key={"mongo"} />,
      <Tailwind key={"tailwind"} />,
    ],
  },

  // Mongo Max
  {
    img: "/assets/projects/merncrud.png",
    title: "MongoMax",
    githubLink: "https://github.com/devMuzaffar/merncrudapp",
    siteLink: "https://merncrudapp-ui.onrender.com/",
    icons: [
      <Reactjs key={"react"} />,
      <Node key={"node"} />,
      <SiExpress key={"express"} />,
      <MongoDB key={"mongo"} />,
      <Tailwind key={"tailwind"} />,
      <Bootstrap key={"bootstrap"} />,
    ],
  },

  // Chat App
  {
    img: "/assets/projects/chat.jpeg",
    title: "Chat App",
    githubLink: "https://github.com/devMuzaffar/React_chat",
    siteLink: "https://reactchatmk.netlify.app/",
    icons: [
      <Reactjs key={"react"} />,
      <Firebase key={"firebase"} />,
      <Sass key={"sass"} />,
    ],
  },

  // Blog app
  {
    img: "/assets/projects/blog.png",
    title: "Blog App",
    githubLink: "https://github.com/devMuzaffar/React_Blog/",
    siteLink: "https://myblogmk1.netlify.app/",
    icons: [<Reactjs key={"react"} />, <Firebase key={"firebase"} />],
  },
];

//
// Frontend Projects
//

export const frontendProjects = [
  // Start

  recentProjects[1],
  recentProjects[2],
  recentProjects[3],

  // GPT 3
  {
    img: "/assets/projects/gpt3.jpeg",
    title: "GPT-3 Web",
    githubLink: "https://github.com/devMuzaffar/GPT3Web",
    siteLink: "https://gpt3mk.netlify.app/",
    icons: reactTechIcons,
  },

  // Chaajao Clone
  {
    img: "/assets/projects/chaajao.png",
    title: "Chaajao Clone",
    githubLink: "https://github.com/devMuzaffar/chaajaonext/",
    siteLink: "https://chaajaonext.vercel.app/",
    icons: [
      <Next key={"next"} />,
      <Tailwind key={"tailwind"} />,
      <SiMui key={"mui"} className="text-blue-500" />,
    ],
  },
  
  {
    img: "/assets/projects/dining.webp",
    title: "Foody Restaurant",
    githubLink: "https://github.com/devMuzaffar/RestaurantApp",
    siteLink: "https://ffrestaurant.netlify.app/",
    icons: reactTechIcons,
  },

  {
    img: "/assets/projects/adminpanelmui.webp",
    title: "Material Admin Panel",
    githubLink: "https://github.com/devMuzaffar/ReactAdminPanel",
    siteLink: "https://reactadminpanelmk.netlify.app/",
    icons: reactMuiIcons,
  },

  {
    img: "/assets/projects/quiz.png",
    title: "Trivia Quiz App",
    githubLink: "https://github.com/devMuzaffar/Crorepati-quiz",
    siteLink: "https://crorepatimk.netlify.app/",
    icons: reactTechIcons,
  },

  {
    img: "/assets/projects/socialmedia.png",
    title: "MK Social",
    githubLink: "https://github.com/Evilking009/SocialMediaApp",
    siteLink: "https://socialmediamk.netlify.app/",
    icons: reactTechIcons,
  },

  {
    img: "/assets/projects/covid.png",
    title: "Covid-19 Tracker",
    githubLink: "https://github.com/devMuzaffar/Covid-Tracker",
    siteLink: "https://covidtracker19mk.netlify.app/",
    icons: reactTechIcons,
  },

  {
    img: "/assets/projects/movies.png",
    title: "Movies App",
    githubLink: "https://github.com/Evilking009/MovieListApp",
    siteLink: "https://movielistappmk.netlify.app/",
    icons: reactTechIcons,
  },

  {
    img: "/assets/projects/foodrecipe.png",
    title: "Food Recipe App",
    githubLink: "https://github.com/Evilking009/FoodRecipe",
    siteLink: "https://foodrecipejs.netlify.app/",
    icons: reactTechIcons,
  },

  {
    img: "/assets/projects/tictactoe.png",
    title: "Tic Tac Toe App",
    githubLink: "https://github.com/devMuzaffar/PRODIGY_WD_03",
    siteLink: "https://prodigywd03.netlify.app/",
    icons: viteTechIcons,
  },

  {
    img: "/assets/projects/stopwatch.png",
    title: "Stopwatch App",
    githubLink: "https://github.com/devMuzaffar/PRODIGY_WD_02",
    siteLink: "https://prodigywd02.netlify.app/",
    icons: viteTechIcons,
  },

  {
    img: "/assets/projects/first.webp",
    title: "Basic Landing Page",
    githubLink: "https://github.com/devMuzaffar/PRODIGY_WD_01",
    siteLink: "https://prodigywd01.netlify.app/",
    icons: viteTechIcons,
  },

  {
    img: "/assets/projects/barbershop.webp",
    title: "Barber Shop",
    githubLink: "",
    siteLink: "https://beardedmanx.netlify.app/",
    icons: viteTechIcons,
  },

  {
    img: "/assets/projects/adminpanel.webp",
    title: "Admin Panel",
    githubLink: "https://github.com/devMuzaffar/AdminPanel",
    siteLink: "https://adminpanelmk.netlify.app/",
    icons: reactTechIcons,
  },

  {
    img: "/assets/projects/socialmediabasic.png",
    title: "Facebook UI Clone",
    githubLink: "https://github.com/devMuzaffar/Social-media",
    siteLink: "https://mksocialme.netlify.app/",
    icons: reactTechIcons,
  },

  {
    img: "/assets/projects/ecommerce.png",
    title: "E-Commerce UI",
    githubLink: "https://github.com/Evilking009/cara-web",
    siteLink: "https://carawebstore.netlify.app/",
    icons: javascriptTechIcons,
  },

  {
    img: "/assets/projects/todolist.png",
    title: "Todo List App",
    githubLink: "https://github.com/Evilking009/TodoList",
    siteLink: "https://todolistmk1.netlify.app/",
    icons: [<Bootstrap key={"bootstrap"} />, ...javascriptTechIcons],
  },

  {
    img: "/assets/projects/landingpagetailwind.jpeg",
    title: "Manage Landing Page",
    githubLink: "https://github.com/devMuzaffar/ManageLandingPage",
    siteLink: "https://managelandingpagemk.netlify.app/",
    icons: [<Tailwind key={"tailwind"} />, ...javascriptTechIcons],
  },

  {
    img: "/assets/projects/foodies.png",
    title: "Foodies Delivery",
    githubLink: "https://github.com/Evilking009/FoodDelivery",
    siteLink: "https://foodiesmk.netlify.app/",
    icons: javascriptTechIcons,
  },

  {
    img: "/assets/projects/university.png",
    title: "University website",
    githubLink: "https://github.com/Evilking009/Education-website",
    siteLink: "https://educationwebsitemk.netlify.app/",
    icons: javascriptTechIcons,
  },

  {
    img: "/assets/projects/basicfooddelivery.png",
    title: "Pak Online Foods",
    githubLink: "https://github.com/Evilking009/Food-Delivery",
    siteLink: "https://fooddeliverypk.netlify.app/",
    icons: basicTechIcons,
  },

  {
    img: "/assets/projects/grid.png",
    title: "Business Grid",
    githubLink: "https://github.com/Evilking009/Business-Grid",
    siteLink: "https://businessgrid.netlify.app/",
    icons: basicTechIcons,
  },

  {
    img: "/assets/projects/redstore.png",
    title: "Redstore Store",
    githubLink: "https://github.com/devMuzaffar/Ecommerce-website",
    siteLink: "https://redstore-mk.netlify.app/",
    icons: javascriptTechIcons,
  },

  {
    img: "/assets/projects/fitness.png",
    title: "Fitness Page",
    githubLink: "https://github.com/devMuzaffar/Gym-website",
    siteLink: "https://mkfitness-demo.netlify.app/",
    icons: basicTechIcons,
  },

  {
    img: "/assets/projects/foodpanda.png",
    title: "Foodpanda Clone",
    githubLink: "",
    siteLink: "https://foodpanda-clonemk.netlify.app/",
    icons: basicTechIcons,
  },
];
