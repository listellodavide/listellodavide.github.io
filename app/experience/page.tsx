"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { BlogHeader } from '@/components/blog-header'
import { BlogFooter } from '@/components/blog-footer'
import { Calendar, MapPin, Building } from 'lucide-react'

const profile = [
    'Azure Platform Engineer and hands-on Technical Lead with approximately 20 years of experience in software engineering, cloud architecture, data engineering, and enterprise integration, including over 10 years in Switzerland working on mission-critical systems in regulated environments.',
    'Platform engineering on Kubernetes (AKS and Azure Red Hat OpenShift) with Terraform, Azure DevOps, GitHub Actions, and GitOps with Argo CD. Most recently automated vulnerability patching and environment promotion for two production OpenShift clusters in insurance, reducing the patching cycle from monthly to weekly.',
    'API connectivity and integration: Azure API Management as a unified API catalogue for developers, Azure Front Door with WAF across the US, Switzerland, North Europe, and Asia, plus Azure Functions, Logic Apps, Service Bus, Event Grid, REST APIs, and Kafka.',
    'Strong background in Azure cloud governance, Entra ID, managed identities, RBAC, Key Vault, private networking, landing zones, and subscription vending. Collaborates directly with client engineering teams to reduce manual toil through automation, define measurable service level objectives (SLOs), and improve the reliability, scalability, and security of production platforms.',
    'Data platform experience with Azure Databricks, PySpark, Delta Lake, Unity Catalog, ADLS Gen2, and Azure Data Factory, including CI/CD deployment via Databricks Asset Bundles.',
]

type Experience = {
    title: string
    company: string
    location: string
    period: string
    type?: string
    achievements: string[]
    technologies: string[]
}

const experiences: Experience[] = [
    {
        title: 'Senior Server Engineer, Azure Data Platform & DevOps',
        company: 'Concentrix / Microsoft Global Delivery',
        location: 'Milan, Italy',
        period: '05/2026 – 11/2026',
        achievements: [
            'Direct operational support for Microsoft EMEA enterprise clients in the banking, insurance, payments, and energy sectors within highly restricted Azure environments (private endpoints, strict RBAC, change control, 24/7 operations): troubleshooting, configuration, automation, and production release alongside engineering teams.',
            'Automation and SRE for two production Azure Red Hat OpenShift clusters in insurance: automated vulnerability patching and environment promotion with GitHub Actions and Argo CD (correlating Azure Log Analytics, Dynatrace, Splunk, and ServiceNow), reducing the patching cycle from monthly to weekly.',
            'Networking and governance: private endpoints, hub-and-spoke architectures, Azure Virtual WAN (VNet peering, routing, DNS, Azure Firewall), landing zones, and subscription vending. Delivered client training on Azure best practices.',
            'Azure Databricks: supported client data teams on Spark, PySpark, and Spark SQL workloads with ADLS Gen2 storage and Azure Data Factory orchestration, resolving job failures, cluster configurations, and storage access issues.',
            'Azure AI Foundry: released AI models exposed to enterprise applications via Gen-AI Gateway, managing deployments, access, and quotas.',
            'Identity and access: resolved Entra ID issues on an Azure Virtual Desktop cluster (RBAC role assignments, group-based access, integration with third-party identity providers, and passwordless authentication).',
            'Data platform operations for a banking client: remediated a failed disk on a Microsoft APS/PDW data warehouse with two clustered storage pools of 70 disks each, drafting the PowerShell runbook for disk replacement, node restart, and storage pool rebalancing during a low-load window.',
            'Event-driven integration for an energy company: Event Grid and Service Bus connected to Azure Notification Hubs with Spring Boot services authenticated via managed identities.',
        ],
        technologies: ['Azure Databricks', 'PySpark', 'Spark SQL', 'ADLS Gen2', 'Azure Data Factory', 'Azure AI Foundry', 'Gen-AI Gateway', 'Entra ID', 'Azure RBAC', 'Private Endpoints', 'Terraform', 'Azure DevOps', 'GitHub Actions', 'Argo CD', 'PowerShell', 'Log Analytics / KQL', 'ServiceNow', 'Azure Virtual WAN', 'Azure Virtual Desktop', 'APS/PDW', 'Event Grid', 'Service Bus'],
    },
    {
        title: 'Azure Cloud & DevOps Engineer',
        company: 'European Training Foundation (ETF)',
        location: 'Turin, Italy',
        period: '06/2025 – 11/2025',
        type: 'Consultant',
        achievements: [
            'Built and maintained CI/CD pipelines on Azure DevOps and PowerShell automation for deployment to Azure Kubernetes Service (AKS), Azure Functions, and Logic Apps, improving release stability.',
            'Configured monitoring for Azure and hybrid workloads using Azure Monitor, Application Insights, and OpenTelemetry: tracking frontends, services, and external dependencies, as well as analyzing production load and latency with Application Map.',
            'Reduced alert noise through log analysis, dynamic thresholds, and severity classification.',
            'Created Power BI cost reports and budget alerts on Azure data, providing a cost forecast for the following three months.',
            'Developed Spring Boot services on AKS and backend APIs for financial and transactional systems, facilitating data access for reporting.',
        ],
        technologies: ['Azure DevOps', 'PowerShell', 'Azure Kubernetes Service (AKS)', 'Azure Functions', 'Logic Apps', 'Azure Monitor', 'Application Insights', 'OpenTelemetry', 'Application Map', 'Power BI', 'Java', 'Spring Boot'],
    },
    {
        title: 'Cloud Operations Engineer – Azure',
        company: 'Parchi Reali Regione Piemonte',
        location: 'Turin, Italy',
        period: '12/2024 – 05/2025',
        type: 'Consultant',
        achievements: [
            'Managed and monitored IaaS, PaaS, Kubernetes, and hybrid workloads for mission-critical applications.',
            'Wrote Kusto queries (KQL) across logs, metrics, and distributed traces in Azure Log Analytics to identify root causes faster, with custom alerts and proactive notifications via email and Microsoft Teams.',
            'Managed incident response, post-incident reviews, and disaster recovery measures.',
            'Administered infrastructure, Entra ID access, Key Vault, and Azure Storage via Terraform and Azure DevOps in compliance with cloud governance rules.',
            'Collaborated with security and infrastructure teams for shared telemetry and visibility.',
        ],
        technologies: ['Azure', 'Log Analytics', 'KQL', 'Azure Monitor', 'Kubernetes', 'Terraform', 'Azure DevOps', 'Entra ID', 'Key Vault', 'Azure Storage', 'Cloud Governance'],
    },
    {
        title: 'Senior Java Software Engineer',
        company: 'Goldbach AG / TX Group',
        location: 'Italy, Switzerland, and Serbia',
        period: '10/2022 – 02/2024',
        achievements: [
            'Technical coordination (Java tech lead) of a team of five developers in Belgrade, working with distributed teams across Italy, Switzerland, and Serbia.',
            'Built CI/CD pipelines for Kubernetes deployment in AWS using Helm.',
            'Developed an e-commerce application with Spring Boot and React 18, integrating SumUp, Stripe, and PayPal.',
            'Prepared custom training data for AWS Bedrock and integrated AI features based on Spring Boot and Spring Cloud.',
        ],
        technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'AWS DevOps', 'GitHub', 'Gradle', 'Kubernetes', 'Helm', 'Docker', 'React 18', 'MongoDB', 'Scrum'],
    },
    {
        title: 'Senior Cloud Integration Engineer',
        company: 'Zurich Insurance',
        location: 'Switzerland',
        period: '05/2022 – 09/2022',
        achievements: [
            'Used Azure API Management (APIM) to let developers link their APIs under a unified catalogue.',
            'Used Azure Front Door and Azure CDN for fast delivery of static content, image assets, and URL query string requests, prioritized by the most requested pages.',
            'Integrated technical vehicle data with data from cantonal road traffic offices in Switzerland.',
            'Developed Spring Boot backend services for policy registration using license plate and vehicle model.',
            'Integrated different health insurance models into a unified policy engine.',
        ],
        technologies: ['Azure API Management', 'Azure Front Door', 'Azure CDN', 'WAF', 'Azure Functions', 'Java', 'Spring Boot', 'PostgreSQL', 'MongoDB', 'REST API', 'Spring Security'],
    },
    {
        title: 'Senior Full Stack Application Engineer',
        company: 'Credit Suisse',
        location: 'Zurich, Switzerland',
        period: '01/2021 – 04/2022',
        type: 'Consultant',
        achievements: [
            'Used Azure Front Door with Web Application Firewall (WAF) in a multi-region setup covering the US, Switzerland, North Europe, and Asia.',
            'Optimized Oracle stored procedures and SQL queries to improve wealth management reporting performance.',
            'Introduced a Redis cache to serve historical stock and portfolio reports faster to the frontend.',
            'Developed a Spring web application for Credit Suisse\'s wealth management team.',
        ],
        technologies: ['Azure Front Door', 'WAF', 'Java', 'Spring Boot', 'Oracle DB', 'Spring Batch', 'Angular', 'RxJS', 'WebFlux', 'Redis', 'Jenkins'],
    },
    {
        title: 'Data Integration Engineer – Kafka, ETL',
        company: 'Swiss Reinsurance Ltd',
        location: 'Zurich, Switzerland',
        period: '01/2020 – 12/2020',
        type: 'Consultant',
        achievements: [
            'Built an ETL processor on Kafka Streams to transfer general ledger and master data from source systems to Kafka topics and insurance entries into SAP HANA as part of an accounting MVP.',
            'Handled high data volumes: resolved processing and record enrichment issues across heterogeneous formats.',
            'Translated business analyst requirements into technical designs, improving code quality and maintainability.',
        ],
        technologies: ['Java', 'Spring Boot', 'Kafka', 'Kafka Streams', 'SAP HANA', 'PostgreSQL', 'Azure DevOps', 'GitLab CI/CD', 'Gradle', 'Kubernetes', 'Docker', 'Scrum', 'Jira'],
    },
    {
        title: 'Senior Software Engineer',
        company: 'Greenliff AG, consultant for Swisscom AG',
        location: 'Zurich, Switzerland',
        period: '02/2014 – 12/2019',
        achievements: [
            'Developed new features for a notification service targeting TV set-top boxes, focusing on scalability, stability, and automated testing.',
            'Built a Docker-based CI pipeline for video streaming APIs and end-to-end UI performance tests.',
        ],
        technologies: ['Java', 'Spring Boot', 'Kafka', 'PostgreSQL', 'Git', 'Maven', 'Prometheus', 'Grafana', 'AWS', 'Docker', 'Scrum', 'JMeter'],
    },
    {
        title: 'Senior Software Architect',
        company: 'Pilatus Aircraft Ltd',
        location: 'Stans, Switzerland',
        period: '01/2013 – 12/2013',
        achievements: [
            'E-learning platform for pilot ground training and interactive PC-21 cockpit simulator.',
        ],
        technologies: ['Java', 'JAX-RS', 'SQL'],
    },
    {
        title: 'Senior Software Engineer',
        company: 'Telematica Informatica TI Srl, consultant for DeltaTre SpA',
        location: 'Turin, Italy',
        period: '02/2012 – 12/2012',
        achievements: [
            'Mobile site m.london2012.com for the London Olympic Games and results feed parser for television broadcasters.',
        ],
        technologies: ['Java', 'JavaScript', 'XSLT'],
    },
    {
        title: 'Full Stack Developer',
        company: 'DWS Ltd, consultant for ANZ Banking Group',
        location: 'Melbourne, Australia',
        period: '02/2011 – 12/2011',
        achievements: [
            'Risk management web application: requirements analysis, design, and frontend/backend development with CI/CD.',
        ],
        technologies: ['Python', 'Jenkins'],
    },
    {
        title: 'Technical Lead / Solution Architect',
        company: 'BPEX SRL',
        location: 'Cuneo, Italy',
        period: '09/2010 – 01/2011',
        achievements: [
            'Interactive 3D warehouse map and pathfinding algorithm for forklifts aimed at reducing goods movement.',
        ],
        technologies: ['C# .NET', 'WPF'],
    },
    {
        title: 'PHP Web Developer',
        company: 'Bakeca.it SRL',
        location: 'Turin, Italy',
        period: '02/2007 – 08/2010',
        achievements: [
            'New features, premium listings, search, and SEO optimization for a classified ads portal.',
        ],
        technologies: ['PHP', 'MySQL'],
    },
]

const skills = [
    {
        name: 'DevOps and infrastructure',
        items: ['Kubernetes (AKS, ARO)', 'Terraform', 'Azure DevOps', 'CI/CD pipelines', 'GitOps (Argo CD)', 'GitHub Actions', 'Helm', 'Docker', 'PowerShell', 'Git', 'Linux (Debian, Ubuntu)'],
    },
    {
        name: 'API, networking and security',
        items: ['Azure API Management (APIM)', 'Azure Front Door', 'Azure CDN', 'WAF', 'private endpoints', 'hub-and-spoke', 'Virtual WAN', 'landing zones', 'Entra ID', 'RBAC', 'managed identities', 'Key Vault', 'Azure Functions', 'Logic Apps', 'Service Bus', 'Event Grid', 'Kafka', 'AWS'],
    },
    {
        name: 'AI and observability',
        items: ['Azure AI Foundry (model deployment, access and quotas, Gen-AI Gateway)', 'Azure Monitor', 'Log Analytics', 'KQL', 'Application Insights', 'OpenTelemetry', 'Dynatrace', 'Splunk', 'ServiceNow', 'Prometheus', 'Grafana'],
    },
    {
        name: 'Azure Data Platform',
        items: ['Azure Databricks', 'PySpark', 'Spark SQL', 'Python', 'Delta Lake', 'Unity Catalog', 'ADLS Gen2', 'Azure Data Factory', 'medallion architecture (bronze/silver/gold)', 'SCD Type 2', 'data quality checks', 'Databricks Asset Bundles', 'SQL'],
    },
    {
        name: 'Software and data',
        items: ['Java', 'Spring Boot', 'Kotlin', 'Rust', 'TypeScript', 'PostgreSQL', 'Oracle', 'Redis', 'Apache Iceberg', 'Bash', 'Azure CLI'],
    },
]

const languages = [
    { name: 'Italian', level: 'Mother tongue' },
    { name: 'English', level: 'C2' },
    { name: 'Spanish', level: 'C1' },
    { name: 'German', level: 'B2' },
    { name: 'French', level: 'B1' },
]

const certifications = [
    'Solution Software Architect – Global Dev Experts Network, Lee Blum (10/2025)',
    'IREB Requirements Engineering – iSQI (03/2018)',
    'Cybersecurity: Google Cybersecurity Analyst (11/2024), ISC2 Security Principles (08/2024), Palo Alto Cybersecurity Foundation (07/2024)',
    'MyLeanMBA – Online Master in Business Administration, 12-month duration (10/2017)',
]

const infrastructureLab = 'Building and maintaining a hybrid infrastructure lab distributed across on-premises Mikrotik, a Fujitsu RX300S6 server, and a Hetzner dedicated server, for experimenting with Kubernetes orchestration, declarative provisioning with OpenTofu, deployment management with Kustomize, edge routing with Traefik, Istio, OLTP databases, and secure networking via Tailscale.'

export default function ExperiencePage() {
    return (
        <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
            <BlogHeader />
            <main className="pt-8">
                <section className="py-20 bg-gradient-to-br from-background to-secondary/20">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <motion.div
                            className="mb-16 text-center"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl text-foreground">
                                Professional <span className="text-primary">Experience</span>
                            </h1>
                            <p className="mx-auto max-w-3xl text-xl text-muted-foreground">
                                Azure Platform Engineer and hands-on Technical Lead with approximately 20 years of experience.
                            </p>
                        </motion.div>

                        <div className="mb-16 rounded-2xl border border-border bg-card p-8 shadow-sm">
                            <h2 className="mb-4 text-2xl font-bold text-foreground">Professional Profile</h2>
                            <div className="space-y-4">
                                {profile.map((paragraph) => (
                                    <p key={paragraph} className="leading-relaxed text-muted-foreground">
                                        {paragraph}
                                    </p>
                                ))}
                            </div>
                        </div>

                        <h2 className="mb-8 text-3xl font-bold text-foreground">Work Experience</h2>
                        <div className="space-y-10">
                            {experiences.map((experience, index) => (
                                <motion.div
                                    key={index}
                                    className="rounded-2xl border border-border bg-card p-8 shadow-sm transition-all hover:shadow-md hover:border-primary/20"
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: Math.min(index, 3) * 0.1 }}
                                    viewport={{ once: true }}
                                >
                                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6 gap-4">
                                        <div className="flex-1">
                                            <h3 className="text-2xl font-bold text-foreground mb-3">
                                                {experience.title}
                                            </h3>
                                            <div className="flex flex-wrap items-center gap-5 text-muted-foreground">
                                                <div className="flex items-center gap-2 bg-secondary/50 px-3 py-1.5 rounded-lg border border-border/50">
                                                    <Building className="h-4 w-4 text-primary" />
                                                    <span className="text-sm font-medium">{experience.company}</span>
                                                </div>
                                                <div className="flex items-center gap-2 bg-secondary/50 px-3 py-1.5 rounded-lg border border-border/50">
                                                    <MapPin className="h-4 w-4 text-primary" />
                                                    <span className="text-sm font-medium">{experience.location}</span>
                                                </div>
                                                <div className="flex items-center gap-2 bg-secondary/50 px-3 py-1.5 rounded-lg border border-border/50">
                                                    <Calendar className="h-4 w-4 text-primary" />
                                                    <span className="text-sm font-medium">{experience.period}</span>
                                                </div>
                                                {experience.type && (
                                                    <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider bg-primary/10 text-primary rounded-full border border-primary/20">
                                                        {experience.type}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mb-8">
                                        <h4 className="flex items-center gap-2 font-bold text-foreground mb-4 text-lg">
                                            <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                                            Key Achievements
                                        </h4>
                                        <ul className="grid gap-3">
                                            {experience.achievements.map((achievement, achievementIndex) => (
                                                <li key={achievementIndex} className="flex items-start gap-4 group">
                                                    <div className="mt-2 h-1.5 w-1.5 rounded-full bg-primary/40 group-hover:bg-primary transition-colors flex-shrink-0" />
                                                    <span className="text-muted-foreground leading-relaxed group-hover:text-foreground transition-colors">
                                                        {achievement}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div>
                                        <h4 className="flex items-center gap-2 font-bold text-foreground mb-4 text-lg">
                                            <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                                            Technologies
                                        </h4>
                                        <div className="flex flex-wrap gap-2.5">
                                            {experience.technologies.map((tech, techIndex) => (
                                                <span
                                                    key={techIndex}
                                                    className="rounded-lg border border-border bg-secondary/30 px-3 py-1.5 text-xs font-semibold text-muted-foreground transition-all hover:border-primary/30 hover:bg-secondary/50 hover:text-foreground"
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <h2 className="mb-8 mt-16 text-3xl font-bold text-foreground">Skills</h2>
                        <div className="grid gap-6 lg:grid-cols-2">
                            {skills.map((group) => (
                                <div key={group.name} className="rounded-2xl border border-border bg-card p-8 shadow-sm">
                                    <h3 className="mb-4 text-lg font-bold text-foreground">{group.name}</h3>
                                    <div className="flex flex-wrap gap-2.5">
                                        {group.items.map((item) => (
                                            <span
                                                key={item}
                                                className="rounded-lg border border-border bg-secondary/30 px-3 py-1.5 text-xs font-semibold text-muted-foreground"
                                            >
                                                {item}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                            <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
                                <h3 className="mb-4 text-lg font-bold text-foreground">Languages</h3>
                                <ul className="space-y-2">
                                    {languages.map((language) => (
                                        <li key={language.name} className="flex justify-between text-muted-foreground">
                                            <span>{language.name}</span>
                                            <span className="font-semibold text-foreground">{language.level}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <h2 className="mb-8 mt-16 text-3xl font-bold text-foreground">Education &amp; Certifications</h2>
                        <div className="grid gap-6 lg:grid-cols-2">
                            <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
                                <h3 className="text-lg font-bold text-foreground">Bachelor{"'"}s Degree in Computer Engineering</h3>
                                <p className="mt-2 text-muted-foreground">Politecnico di Torino, Turin, Italy</p>
                                <p className="mt-1 text-sm text-muted-foreground">2001 – 2007</p>
                                <p className="mt-4 text-muted-foreground">Thesis: SQL injection attacks in web applications</p>
                            </div>
                            <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
                                <h3 className="mb-4 text-lg font-bold text-foreground">Certifications</h3>
                                <ul className="list-disc space-y-2 pl-5 text-muted-foreground marker:text-primary">
                                    {certifications.map((certification) => (
                                        <li key={certification}>{certification}</li>
                                    ))}
                                </ul>
                            </div>
                            <div className="rounded-2xl border border-border bg-card p-8 shadow-sm lg:col-span-2">
                                <h3 className="mb-4 text-lg font-bold text-foreground">Infrastructure Lab</h3>
                                <p className="leading-relaxed text-muted-foreground">{infrastructureLab}</p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <BlogFooter />
        </div>
    )
}
