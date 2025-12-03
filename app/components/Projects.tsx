'use client';

const projects = [
    {
        title: "TRENDY Textile Shop Management System",
        description: "Developed an ecommerce site for a textile shop ensuring seamless online shopping experience",
        highlights: [
            "Designed key pages including home page, cart page, and payment handling using MERN stack",
            "Implemented user authentication, product management, and order processing functionalities"
        ],
        technologies: ["MongoDB", "React", "Node.js", "Express.js", "CSS", "Postman", "Cloudinary", "Google Maps API"],
        link: "https://github.com/IT21286032/TRENDY-TSMS",
        gradient: "from-purple-500 to-pink-500"
    },
    {
        title: "NexusCarePath - Android Mobile Application",
        description: "Developed a healthcare app in Kotlin that streamlines medication management for pharmacists",
        highlights: [
            "Created a user-friendly platform for customers to order medications and track prescriptions",
            "Implemented Firebase integration for real-time data synchronization and user authentication"
        ],
        technologies: ["Kotlin", "Firebase", "Android Studio", "Figma"],
        link: "https://github.com/IT21334542/NexusHealthCareMobile",
        gradient: "from-blue-500 to-cyan-500"
    },
    {
        title: "Website Revitalization for TorontoCupcakes.com",
        description: "Applied best UI design practices to enhance overall usability and aesthetics",
        highlights: [
            "Conducted comprehensive case studies to identify user pain points and opportunities",
            "Implemented effective user-centric design procedures to improve user experience"
        ],
        technologies: ["HTML", "CSS", "JavaScript", "Figma", "UI/UX Best Practices"],
        link: "https://shorturl.at/BEFL4",
        gradient: "from-orange-500 to-red-500"
    }
];

export default function Projects() {
    return (
        <section id="projects" className="py-24 relative">
            <div className="container mx-auto px-6">
                <div className="max-w-6xl mx-auto">
                    {/* Section Header */}
                    <div className="text-center mb-16">
                        <h2 className="text-gradient mb-4">Featured Projects</h2>
                        <p className="text-text-muted text-lg">Some of my recent work</p>
                    </div>

                    {/* Projects Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {projects.map((project, index) => (
                            <div
                                key={index}
                                className="glass-effect rounded-2xl p-6 card-hover group"
                            >
                                {/* Gradient Header */}
                                <div className={`h-2 rounded-full bg-gradient-to-r ${project.gradient} mb-6`} />

                                {/* Title */}
                                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                                    {project.title}
                                </h3>

                                {/* Description */}
                                <p className="text-text-secondary mb-4 leading-relaxed">
                                    {project.description}
                                </p>

                                {/* Highlights */}
                                <div className="space-y-2 mb-6">
                                    {project.highlights.map((highlight, idx) => (
                                        <div key={idx} className="flex items-start gap-2">
                                            <svg className="w-4 h-4 text-accent mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                            </svg>
                                            <p className="text-text-muted text-sm">{highlight}</p>
                                        </div>
                                    ))}
                                </div>

                                {/* Technologies */}
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.technologies.slice(0, 4).map((tech, idx) => (
                                        <span
                                            key={idx}
                                            className="px-3 py-1 text-xs font-medium rounded-full bg-primary/20 text-primary border border-primary/30"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                    {project.technologies.length > 4 && (
                                        <span className="px-3 py-1 text-xs font-medium rounded-full bg-accent/20 text-accent border border-accent/30">
                                            +{project.technologies.length - 4} more
                                        </span>
                                    )}
                                </div>

                                {/* Link */}
                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-primary hover:text-primary-light transition-colors font-medium"
                                >
                                    View Project
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                    </svg>
                                </a>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
