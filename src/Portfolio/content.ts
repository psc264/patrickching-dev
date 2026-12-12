// Everything you will edit most often lives here: copy, projects, jokes.

export type Project = { title: string; desc: string; tags: string[]; link: string; };
export type Stage = { when: string; title: string; detail: string; };

export const ME = {
    name: "Patrick Ching",
    role: "Software engineer",
    photo: "/headshot.jpg",
    headline: "Engineer, problem solver, and lifelong learner.",
    blurb: "My career spans military service, transplant medicine, software development, and mission leadership. I build systems that improve workflows, automate processes, and solve complex operational problems while continuing to deepen my expertise in software engineering and machine learning.",
    email: "patrickching264@gmail.com",
    github: "https://github.com/psc264",
    skills: {
        Languages: ["C#", "Java", "JavaScript", "TypeScript", "Python", "SQL", "VB6 and VBA (legacy)"],
        Frameworks: ["React", "Vue.js", ".NET", "Node.js", "Express.js", "Spring Boot", "Flask"],
        Databases: ["SQL Server", "PostgreSQL", "MySQL", "SQLite"],
        Integration: ["HL7", "FHIR", "REST APIs", "Windows services"],
        Tooling: ["Azure DevOps", "Git"],
    } as Record<string, string[]>,
    background: [
        {
            when: "Foundational: \n1997-2004",
            title: "Service and scientific foundation.",
            detail: "Served as a SERE Specialist in the U.S. Air Force while developing the discipline, leadership, and planning skills that would shape my career. Earned a B.S. in Microbiology at Arizona State University (ASU), providing the scientific foundation for my future work in transplant medicine and problem-solving.",
        },
        {
        when: "Growth & Leadership: \n2005-2021",
        title: "Clinical experience, service orientation, and transformation.",
        detail:
            "Served the transplant community in high-complexity clinical labs for Mayo Clinic, Northwestern University Feinberg School of Medicine, and others. Created and led medical outreach programs serving Central America. Learned engineering principles, data processing, and software development skills to solve evolving clinical needs. Formalized engineering training at the ASU Fulton School of Engineering.",
        },
        {
        when: "Integration & Impact: \n2021-present",
        title: "Making the most of my skills.",
        detail:
            "Transplant vendor EHR implementation, configuration, custom solutions, data migration and ETL management. Continually learning and applying my experiences to solve complex software and hardware problems, bridge disciplines, and create impactful solutions beyond any single domain.",
        },
    ] as Stage[],
    projects: [
        {
            title: "Instrument Data Capture Prototype",
            desc: "End-to-end instrument data acquisition workflow demonstrating TCP/IP communication, result parsing, SQLite persistence, synchronization queues, audit logging, and a real-time Flask dashboard.",
            tags: ["Python", "Flask", "SQLite", "Integration"],
            link: "https://github.com/psc264/instrument-capture-demo",
            },
        {
            title: "React Frontend",
            desc: "Personal portfolio built with React and TypeScript as a demo. Features responsive design, project showcases, and a clean, developer-focused user experience.",
            tags: ["React", "TypeScript", "Frontend"],
            link: "https://github.com/psc264/patrickching-dev",
        },
    ] as Project[],
};

export const JOKES = [
    "There are 10 kinds of people: those who understand binary and those who don’t.",
    "A SQL query walks into a bar, sees two tables, and asks: can I join you?",
    "It works on my machine. Ship my machine.",
    "I would tell you a UDP joke, but you might not get it.",
    "Debugging: being the detective in a crime movie where you are also the murderer.",
    "My HL7 message and I have a lot in common: lots of pipes, little explanation.",
];

export const COMMITS = [
    "fix: remove the thing that was causing the other thing",
    "feat: add button (it does not do anything yet)",
    "chore: update dependencies, pray",
    "refactor: rename variables until they felt right",
    "fix: it was a typo. It is always a typo",
    "feat: works on my machine",
    "chore: delete code nobody understood",
    "fix: off-by-one, but in the other direction",
    "docs: explain why this looks wrong but is right",
    "revert: revert the revert of the revert",
    "test: add test that fails less often",
    "perf: make it faster by doing less",
];