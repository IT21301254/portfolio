'use client';

const skillCategories = [
    {
        title: "Programming Languages",
        icon: "💻",
        skills: ["Java", "Python", "JavaScript", "Kotlin", "SQL"]
    },
    {
        title: "Frameworks & Libraries",
        icon: "⚛️",
        skills: ["React", "Angular", "Express.js", "Node.js", "JUnit"]
    },
    {
        title: "Databases",
        icon: "🗄️",
        skills: ["MongoDB", "Firebase", "MySQL"]
    },
    {
        title: "QA Tools",
        icon: "🧪",
        skills: ["Playwright", "Swagger", "Sysco API Inspector", "JIRA", "Confluence", "Qmetry", "Veracode", "Xmind"]
    },
    {
        title: "Development Tools",
        icon: "🛠️",
        skills: ["IntelliJ IDEA", "Visual Studio Code", "Android Studio", "DBeaver", "Eclipse", "Figma", "AWS"]
    },
    {
        title: "Soft Skills",
        icon: "🤝",
        skills: ["Problem-Solving", "Team Collaboration", "Time Management", "Critical Thinking", "Learning Agility", "Agile/SCRUM"]
    }
];

const certifications = [
    "Agile Development Practices - LinkedIn Learning",
    "Java Object-Oriented Programming - LinkedIn Learning",
    "SQL Server Fundamentals - LinkedIn Learning",
    "Learning Java 11 - LinkedIn Learning",
    "Introduction To AngularJS - Great Learning"
];

export default function Skills() {
    return (
        <section id="skills" className="py-24 relative">
            <div className="container mx-auto px-6">
                <div className="max-w-6xl mx-auto">
                    {/* Section Header */}
                    <div className="text-center mb-16">
                        <h2 className="text-gradient mb-4">Skills & Expertise</h2>
                        <p className="text-text-muted text-lg">Technologies and tools I work with</p>
                    </div>

                    {/* Skills Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                        {skillCategories.map((category, index) => (
                            <div
                                key={index}
                                className="glass-effect rounded-2xl p-6 card-hover"
                            >
                                <div className="flex items-center gap-3 mb-4">
                                    <span className="text-3xl">{category.icon}</span>
                                    <h3 className="text-xl font-bold text-white">{category.title}</h3>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {category.skills.map((skill, idx) => (
                                        <span
                                            key={idx}
                                            className="px-3 py-1.5 text-sm font-medium rounded-lg bg-primary/10 text-text-secondary border border-primary/20 hover:bg-primary/20 hover:border-primary/40 transition-all"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Certifications */}
                    <div className="glass-effect rounded-2xl p-8">
                        <div className="flex items-center gap-3 mb-6">
                            <span className="text-3xl">🏆</span>
                            <h3 className="text-2xl font-bold text-white">Certifications</h3>
                        </div>
                        <div className="grid md:grid-cols-2 gap-4">
                            {certifications.map((cert, index) => (
                                <div
                                    key={index}
                                    className="flex items-start gap-3 p-4 rounded-lg bg-primary/5 border border-primary/10 hover:bg-primary/10 transition-all"
                                >
                                    <svg className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                    <p className="text-text-secondary">{cert}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Languages */}
                    <div className="mt-8 glass-effect rounded-2xl p-8">
                        <div className="flex items-center gap-3 mb-6">
                            <span className="text-3xl">🌐</span>
                            <h3 className="text-2xl font-bold text-white">Languages</h3>
                        </div>
                        <div className="grid md:grid-cols-3 gap-6">
                            <div className="text-center p-4 rounded-lg bg-primary/5 border border-primary/10">
                                <p className="text-lg font-semibold text-white mb-1">English</p>
                                <p className="text-text-muted text-sm">Full Professional Proficiency</p>
                            </div>
                            <div className="text-center p-4 rounded-lg bg-primary/5 border border-primary/10">
                                <p className="text-lg font-semibold text-white mb-1">Tamil</p>
                                <p className="text-text-muted text-sm">Native Proficiency</p>
                            </div>
                            <div className="text-center p-4 rounded-lg bg-primary/5 border border-primary/10">
                                <p className="text-lg font-semibold text-white mb-1">Sinhala</p>
                                <p className="text-text-muted text-sm">Elementary Proficiency</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
