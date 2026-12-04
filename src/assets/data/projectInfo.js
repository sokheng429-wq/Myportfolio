import schematicInventory from "../img/proj/schematic-inventory.png"
import el from "../img/proj/el.jpg"
import pink from "../img/proj/pinky.jpg"
import groceriesTasks from "../img/proj/b-groceries-tasks.png"
import zando from "../img/proj/zando.jpg"
import inventory from "../img/iven.jpg"

const projects = [
    {
        id: 1,
        navId: "1",
        title: 'Website Information + Inventory System',
        description: 'still on development, this is a web application for booking elephant tour in cambodia, build with reactjs and redux for state management. it is working now still need deverlop only socail login and register next backend deploy on render it only wake for 15 minute open backend demo for it working',
        imgSrc: inventory,
        codeLinks: [
            { label: 'Frontend', url: 'https://github.com/sokheng429-wq/FreshMart-Frontend' },
            { label: 'Backend', url: 'https://github.com/sokheng429-wq/FreshMart-Backend' },
        ],
        demoLinks: [
            { label: 'DemoVideo', url: 'https://youtu.be/7fujDGT2ScY' },
        ],
        technologies: ['Reactjs', 'SpringBoot', 'PostgreSQL-Neon']
    },
    {
        id: 2,
        navId: "2",
        title: 'Elephant Tour Booking System Web Application 🐘',
        description: 'still on development, this is a web application for booking elephant tour in cambodia, build with reactjs and redux for state management. it is working now still need deverlop only socail login and register next backend deploy on render it only wake for 15 minute open backend demo for it working',
        imgSrc: el,
        codeLinks: [
            { label: 'Frontend', url: 'https://github.com/sokheng429-wq/EBM-Frontend.git' },
            { label: 'Backend', url: 'https://github.com/sokheng429-wq/EBM-Backend.git' },
        ],
        demoLinks: [
            { label: 'Frontend', url: 'https://mdkelephant.fit/' },
            { label: 'Backend', url: 'https://ebm-backend.onrender.com' },
        ],
        technologies: ['Reactjs', 'SpringBoot', 'MySQL']
    },
    {
        id: 3,
        navId: "3",
        title: 'Pinky Perfume 💄',
        description: 'A perfume e-commerce web application with React frontend and Spring Boot backend API. it working now but still need to add more features like payment and social login and register backend deploy on render it only wake for 15 minute open backend demo for it working',
        imgSrc: pink,
        codeLinks: [
            { label: 'Frontend', url: 'https://github.com/sokheng429-wq/Picky' },
            { label: 'Backend', url: 'https://github.com/sokheng429-wq/Pinky-Backend' },
        ],
        demoLinks: [
            { label: 'Frontend', url: 'https://pinky.sokheng429.workers.dev/' },
            { label: 'Backend', url: 'https://pinky-backend.onrender.com/api/products' },
        ],
        technologies: ['Reactjs', 'Spring Boot', 'PostgreSQL']
    },
    {
        id: 4,
        navId: "4",
        title: 'B Groceries Internal To-Do Tasks',
        description: 'An internal task management app for assigning work, tracking approvals and team KPIs, and generating reports.',
        imgSrc: groceriesTasks,
        codeLink: 'https://github.com/Bgroceriescompany/B-Groceries-Internal-To-Do-Task-',
        technologies: ['React', 'TypeScript', 'Express', 'PostgreSQL', 'Prisma', 'Redis']
    },
    {
        id: 5,
        navId: "5",
        title: 'Zando 📱',
        description: 'A Flutter mobile application.',
        imgSrc: zando,
        codeLink: 'https://github.com/sokheng429-wq/Zando-app',
        demoLink: 'https://youtu.be/8ioEM2egG_A',
        technologies: ['Flutter', 'Dart']
    },
    {
        id: 6,
        navId: "6",
        title: 'B Groceries Schematic Inventory',
        description: 'A store inventory app for mapping product locations, tracking stock levels, and planning shelf refills.',
        imgSrc: schematicInventory,
        codeLinks: [
            { label: 'Frontend', url: 'https://github.com/Bgroceriescompany/Schematic-Inventory---Frontend-' },
            { label: 'Backend', url: 'https://github.com/Bgroceriescompany/Schematic-Inventory---Backend' },
        ],
        technologies: ['React', 'Vite', 'Tailwind CSS']
    },
];



export default projects;
