'use client';

export default function Experience() {
    return (
        <section id="experience" className="py-24 relative">
            <div className="container mx-auto px-6">
                <div className="max-w-6xl mx-auto">
                    {/* Section Header */}
                    <div className="text-center mb-16">
                        <h2 className="text-gradient mb-4">Work Experience</h2>
                        <p className="text-text-muted text-lg">My professional journey</p>
                    </div>

                    {/* Experience Card */}
                    <div className="glass-effect rounded-2xl p-8 md:p-10 card-hover">
                        <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                            <div>
                                <h3 className="text-2xl font-bold text-white mb-2">Quality Engineer Intern</h3>
                                <p className="text-primary text-lg font-semibold mb-2">Sysco LABS</p>
                                <p className="text-text-muted">Global Supply Chain and Enterprise Applications (OREO) team</p>
                            </div>
                            <div className="mt-4 md:mt-0 text-text-muted">
                                <p className="font-medium">December 2024 – June 2025</p>
                                <p>Colombo, Sri Lanka</p>
                            </div>
                        </div>

                        {/* Highlights */}
                        <div className="grid md:grid-cols-2 gap-4 mt-8">
                            {[
                                "Developed descriptive test mind maps and flow charts for complex business scenarios",
                                "Designed and maintained tests with clear definitions of Test Steps & Test Types",
                                "Managed test scenarios and test cases in Qmetry for enterprise applications",
                                "Implemented Shift-Left Approach ensuring early detection of defects",
                                "Ensured 100% manual test coverage for business-critical functionalities",
                                "Created Test Cycles to track execution results and test data effectively",
                                "Performed API test execution using Swagger & Sysco API Inspector",
                                "Tracked bugs and coordinated with developers using JIRA",
                                "Conducted Sanity Tests for bug re-verification",
                                "Prepared security scan reports using Veracode",
                                "Demonstrated strong collaboration skills with QEs and DEVs",
                                "Practiced Agile SCRUM methodology principles"
                            ].map((highlight, index) => (
                                <div key={index} className="flex items-start gap-3">
                                    <svg className="w-5 h-5 text-primary mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                    <p className="text-text-secondary">{highlight}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Education */}
                    <div className="mt-12 glass-effect rounded-2xl p-8 md:p-10 card-hover">
                        <div className="flex flex-col md:flex-row md:items-start md:justify-between">
                            <div>
                                <h3 className="text-2xl font-bold text-white mb-2">BSc (Hons) in Information Technology</h3>
                                <p className="text-primary text-lg font-semibold mb-2">Sri Lanka Institute of Information Technology (SLIIT)</p>
                                <p className="text-text-muted">Colombo, Sri Lanka</p>
                            </div>
                            <div className="mt-4 md:mt-0 text-text-muted">
                                <p className="font-medium">June 2021 – June 2025</p>
                            </div>
                        </div>
                    </div>

                    {/* Research */}
                    <div className="mt-12 glass-effect rounded-2xl p-8 md:p-10 card-hover">
                        <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                            <div>
                                <h3 className="text-2xl font-bold text-white mb-2">AI-driven Interior Architecture Designing Collaboration Platform</h3>
                                <p className="text-text-muted">Research Project</p>
                            </div>
                            <div className="mt-4 md:mt-0 text-text-muted">
                                <p className="font-medium">2024 – Present</p>
                            </div>
                        </div>
                        <div className="space-y-3 mt-6">
                            {[
                                "Conducting research on integrating Stable Diffusion, Vision AI, and LLMs for interior architecture design",
                                "Developing a collaborative platform that leverages AI to enhance the interior design process",
                                "Implementing machine learning algorithms to provide intelligent design suggestions"
                            ].map((highlight, index) => (
                                <div key={index} className="flex items-start gap-3">
                                    <svg className="w-5 h-5 text-accent mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                    <p className="text-text-secondary">{highlight}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
