import { CarouselModel } from "@/models/CarouselModel";
import AiFundamentals from "../../public/AiFundamentals.png";
import AiEngineer from "../../public/AiEngineer.png";
import PowerFundamentals from "../../public/PowerPlatformFundamentals.png";
import AzureFundamentals from "../../public/AzureFundamentals.png";
import DataFundamentals from "../../public/DataFundamentals.png";
import PSM1 from "../../public/PSM1.jpg";
import iOS from "../../public/iOS.jpg";
import CodePath from "../../public/CodePath.jpg";
import ClaudeArchitect from "../../public/ClaudeArchitect.png";
import ClaudeAssociate from "../../public/ClaudeAssociate.png";
import ClaudeDeveloper from "../../public/ClaudeDeveloper.png";
import { SkillModel } from "@/models/SkillModel";
//images
import tsImage from "../../public/Typescript.png";
import reactImage from "../../public/React.png";
import nextImage from "../../public/Next.png";
import htmlImage from "../../public/HTML.png";
import cssImage from "../../public/CSS.png";
import gitImage from "../../public/Git.png";
import nodeImage from "../../public/Node.png";
import tailwindImage from "../../public/Tailwind.png";
import swiftImage from "../../public/Swift.png";
import dotnetImage from "../../public/Dotnet.png"
import azureImage from "../../public/Azure.png"
import microsoftFoundryImage from "../../public/MicrosoftFoundry.png"
import angularImage from "../../public/Angular.png"
import claudeImage from "../../public/Claude.png"
import pythonImage from "../../public/Python.png"
//badges
import azureBadge from "../../public/AIEngineerBadge.svg"
import githubCopilotBadge from "../../public/GitHubCopilotBadge.svg"
import claudeArchitectBadge from "../../public/ClaudeArchitectBadge.svg"
import claudeDeveloperBadge from "../../public/ClaudeDeveloperBadge.svg"
import psm1Badge from "../../public/PSMIBadge.svg"
import GitHubCopilot from "../../public/GitHubCopilot.png";


export const phoneNumber = "407-624-8456";
export const email = "gus.cornejo@icloud.com";
export const resumeURL = "https://www.icloud.com/iclouddrive/054owQlRX2DQB3JyVlOJWKomQ";
export const LinkedInURL = "https://linkedin.com/in/guscornejov";
export const GitHubURL = "https://github.com/GusCornejo";
export const MicrosoftLearnURL = "https://learn.microsoft.com/en-us/users/guscornejo/transcript/de6w2a2wnzoe0y5?tab=credentials-tab";

export const Bio: string[] = [
  "Hi, I’m Gustavo Cornejo, but most people just call me Gus 👋. I’m a Full-Stack Software Engineer with deep expertise in React and TypeScript, building fast, intuitive user interfaces backed by robust ASP.NET services and enterprise Azure architecture.",
  "I build end-to-end — from the data layer to a polished UI — and use agentic development with Claude Code to ship faster and raise code quality. I’m a collaborative problem-solver who turns complex data into seamless user experiences.",
  "Outside of work, I like to create webpages and tinker with native iOS apps in SwiftUI as personal projects.",
];

export const Badges = [azureBadge, githubCopilotBadge, psm1Badge, claudeDeveloperBadge, claudeArchitectBadge]

export const Skills: SkillModel[] = [
  {image:tsImage, title:"TypeScript"},
  {image:pythonImage, title:"Python"},
  {image:reactImage, title:"React.js"},
  {image:nextImage, title:"Next.js"},
  {image:angularImage, title:"Angular"},
  {image:nodeImage, title:"Node.js"},
  {image:dotnetImage, title:"ASP.NET"},
  {image:claudeImage, title:"Claude Code"},
  {image:azureImage, title:"Azure"},
  {image:microsoftFoundryImage, title:"Microsoft AI Foundry"},
  {image:htmlImage, title:"HTML5"},
  {image:cssImage, title:"CSS3"},
  {image:tailwindImage, title:"Tailwind CSS"},
  {image:swiftImage, title:"SwiftUI"},
  {image:gitImage, title:"Git"}
]

export const FunctionalSkills = [
  "C#",
  "Python",
  "Team-player",
  "Communication",
  "Attention to detail",
  "Adaptability and flexibility",
  "Problem-solving",
  "English (fluent) · Spanish (native) · Portuguese (intermediate)",
]

export const Certifications: CarouselModel[] = [
  {
    id: 1,
    title: "GitHub Copilot",
    description: "",
    imageUrl: GitHubCopilot,
    link: "https://learn.microsoft.com/api/credentials/share/en-us/GusCornejo/D38FC267EF3A6428?sharingId=CD5FBAEF0692883B",
  },
  {
    id: 2,
    title: "Professional Scrum Master I",
    description: "",
    imageUrl: PSM1,
    link: "https://www.credly.com/badges/50074238-57dd-418e-8acf-a45bf8f08910",
  },
];

export const Bootcamps: CarouselModel[] = [
  {
    id: 1,
    title: "CodePath iOS Development",
    description: "",
    imageUrl: CodePath,
  },
  {
    id: 2,
    title: "iOS & Swift - The Complete iOS App Development Bootcamp",
    description: "",
    imageUrl: iOS,
    link: "https://www.udemy.com/certificate/UC-178d9bda-caaa-4bef-8451-e6e03494f355/",
  },
];

export const MicrosoftCerts: CarouselModel[] = [
    {
      id: 1,
      title: "Azure AI Engineer Associate",
      description:
        "Design and implement an Azure AI solution using Azure AI services, Azure AI Search, and Azure Open AI.",
      imageUrl: AiEngineer,
      link: "https://learn.microsoft.com/api/credentials/share/en-us/GusCornejo/4B8EF20F1E52B5DB?sharingId=CD5FBAEF0692883B",
    },
    {
      id: 2,
      title: "Azure AI Fundamentals",
      description:
        "Demonstrate fundamental AI concepts related to the development of software and services of Microsoft Azure to create AI solutions.",
      imageUrl: AiFundamentals,
      link: "https://learn.microsoft.com/api/credentials/share/en-us/GusCornejo/926842132C3885B7?sharingId=CD5FBAEF0692883B",
    },
    {
      id: 3,
      title: "Azure Fundamentals",
      description:
        "Demonstrate foundational knowledge of cloud concepts, core Azure services, plus Azure management and governance features and tools.",
      imageUrl: AzureFundamentals,
      link: "https://learn.microsoft.com/api/credentials/share/en-us/GusCornejo/E85F040AD889AB47?sharingId=CD5FBAEF0692883B",
    },
    {
      id: 4,
      title: "Azure Data Fundamentals",
      description:
        "Demonstrate foundational knowledge of core data concepts related to Microsoft Azure data services.",
      imageUrl: DataFundamentals,
      link: "https://learn.microsoft.com/api/credentials/share/en-us/GusCornejo/AAB517BA53B16718?sharingId=CD5FBAEF0692883B",
    },
    {
      id: 5,
      title: "Power Platform Fundamentals",
      description:
        "Demonstrate the business value and product capabilities of Microsoft Power Platform, such as Power Apps, data connections with Dataverse, and Power Automate.",
      imageUrl: PowerFundamentals,
      link: "https://learn.microsoft.com/api/credentials/share/en-us/GusCornejo/1CA09EE7DCC24201?sharingId=CD5FBAEF0692883B",
    },
  ];

  export const AnthropicCerts: CarouselModel[] = [
    {
      id: 1,
      title: "Claude Certified Architect - Foundations",
      description: "",
      imageUrl: ClaudeArchitect,
      link: "https://www.credly.com/badges/a985b712-9958-4c96-898c-a005202e1746/public_url",
    },
    {
      id: 2,
      title: "Claude Certified Developer - Foundations",
      description: "",
      imageUrl: ClaudeDeveloper,
      link: "https://www.credly.com/badges/6659d83e-6374-4711-bdda-80ea525ebcbb/public_url",
    },
    {
      id: 3,
      title: "Claude Certified Associate - Foundations",
      description: "",
      imageUrl: ClaudeAssociate,
      link: "https://www.credly.com/badges/b99ae56b-8afa-44e6-afb9-6553236e3a65/public_url",
    },
  ];

