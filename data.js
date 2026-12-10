var data = {
    "subject": {
        "full-name": "Tristan St-Cyr",
        "title": "Senior Software Engineer",
        "email": "tristan.stcyr@gmail.com",
        "phone": "425-224-5268",
        "location": "Seattle, WA",
        "links": [
            { "label": "linkedin.com/in/tristanstcyr", "url": "https://www.linkedin.com/in/tristanstcyr" },
            { "label": "github.com/tristanstcyr", "url": "https://github.com/tristanstcyr" }
        ],
        "summary": "Full-stack software engineer with 15 years of experience building web applications, APIs, and data products at Reddit, Qualtrics, and Microsoft. Proposes and builds shared foundations that other engineers adopt, leads cross-platform product initiatives from design to launch, and works across the whole stack: web components, GraphQL, Go services, data pipelines, CDN configuration, and AI developer tooling."
    },
    "skills": [
        { "category": "Languages", "items": "TypeScript, JavaScript, Go, Python, Scala, C#, SQL" },
        { "category": "Frontend", "items": "Lit and Web Components, React, AngularJS, server-side rendering, accessibility, Storybook, Playwright" },
        { "category": "Backend and APIs", "items": "GraphQL, gRPC, Thrift, Protocol Buffers, Node.js, PostgreSQL, Redis, MongoDB, Elasticsearch" },
        { "category": "Infrastructure and data", "items": "Docker, Terraform, Fastly, Prometheus, Grafana, BigQuery, Hex" },
        { "category": "Practices", "items": "AI-assisted development, technical design, A/B experimentation, telemetry and funnel reporting, incident response" }
    ],
    "industry-experience": [{
            "role": "Senior Software Engineer",
            "institution": "Reddit",
            "location": "Remote",
            "start-date": "Jan 2023",
            "end-date": "Present",
            "description": "Full-stack engineer and technical lead on reddit.com's web frontend, working across Reddit Pro business tools, user profiles, reposting, and partner embeds.",
            "technologies": "TypeScript, Lit, GraphQL, Go, gRPC, Python, Thrift, Node.js, Kubernetes, Terraform, Fastly, BigQuery",
            "achievements": [
                { "label": "Client GraphQL architecture (2025–2026)", "text": "Proposed and built package-level GraphQL with fragment masking to replace a single 114K-line generated-types file, including its code generation and migration guide. Within a year, 43 engineers adopted it across 270 packages, at up to 40–50 packages a month." },
                { "label": "Reposting (2026)", "text": "Added ~10K reposts per day across Reddit with no core-metric regressions (web: +22% reposts per user) by moving repost into the post action bar. Led the initiative across web, iOS, and Android, implemented the web version, and defined its funnel metrics." },
                { "label": "Reddit Pro (2023–2025)", "text": "Core full-stack engineer from pre-launch through the March 2024 beta, as Reddit Pro grew from 200+ businesses to thousands by the end of 2024. Built the analytics pages, GraphQL resolvers, and Go gRPC services, including porting the brand analytics APIs from Python to Go." },
                { "label": "Reddit Pro Trends and growth (2023–2025)", "text": "Built core features of Trends (brand conversation analytics), from its first version through related keywords, recommended keywords, and summaries, across the web UI and Go backend. Companies using Reddit Pro more than doubled the quarter after Trends launched. Led growth initiatives, including a streamlined sign-up flow estimated to add ~80 organic sign-ups a week." },
                { "label": "Reddit on partner websites (2026)", "text": "Led the web architecture for embedding Reddit conversations on partner websites, spanning server-rendered embeds, GraphQL, gRPC, ML ranking pipelines, and CDN caching." },
                { "label": "Profile Post Flairs (2025–2026)", "text": "Shipped flairs that 1,300+ business and official accounts have used to organize 12K+ profile posts, with ~300 accounts using them each month. Led the feature from design to web UI and server-side eligibility checks in Go, and led the cross-platform profile team through general availability." },
                { "label": "AI developer tooling (2026)", "text": "Built AI agent skills for the organization that automate bug triage, well-formatted pull requests, CI failure diagnosis, production investigation during incidents, and dashboard and ops review generation, shared through the web repository and the org-wide skills catalog." },
                { "label": "Technical debt strategy (2025)", "text": "Led a cross-team effort to identify and prioritize technical debt in the ~400K-line TypeScript web frontend, using a developer survey and code ownership and complexity mapping to align Principal and Staff engineers across five teams on a set of projects." },
                { "label": "Engineering leadership", "text": "Responded to 200+ production incidents and served as incident commander for 48 of them (19 SEV1 or SEV2); reviewed frontend and GraphQL designs across teams; and mentored engineers, including a contractor through conversion to full time." }
            ]
        }, {
            "role": "Principal Software Engineer",
            "institution": "Qualtrics",
            "location": "Seattle, WA",
            "start-date": "Jan 2016",
            "end-date": "Sep 2022",
            "description": "Contributor, team lead, and architect on the Reporting Platform, which powers customer-facing survey analytics and dashboards. Joined as Senior Software Engineer and was promoted to Principal.",
            "technologies": "TypeScript, Scala, React, AngularJS, Node.js, MongoDB, RabbitMQ, Amazon SQS",
            "achievements": [
                { "label": "Web performance (2021–2022)", "text": "Led a multi-disciplinary effort to improve the performance of the reporting web applications end to end, adding performance tracking that caught regressions early and prevented several incidents." },
                { "label": "Extension framework (2017–2020)", "text": "Led the team that built a framework for extending customer-facing reporting applications." },
                { "label": "Data pipelines (2016–2017)", "text": "Designed and built reporting data pipelines, including multi-cluster Elasticsearch ingestion with Apache Spark and survey distribution reporting." },
                { "label": "Architecture direction", "text": "Eliminated several redundant services and product surfaces by leading the yearly cross-team effort to set the reporting organization's long-term architecture and technical direction." },
                { "label": "Engineering leadership", "text": "Led incident root cause analyses, mentored engineers, sat on promotion committees, and interviewed 200+ candidates across engineering, product, and program roles." }
            ]
        }, {
            "role": "Senior Software Engineer",
            "institution": "Microsoft",
            "location": "Redmond, WA",
            "start-date": "Sep 2011",
            "end-date": "Dec 2015",
            "description": "Developer on Power Query, the distributed query engine behind data import in Excel 2016 and Power BI. Joined full time after a 2010 internship and was promoted from Software Engineer to Senior Software Engineer.",
            "technologies": "C#, .NET, M, SQL, SQL Server, WiX",
            "achievements": [
                { "label": "Data connectors", "text": "Designed and implemented 11 data connectors, including SAP HANA, SAP BusinessObjects, Snowflake, Amazon Redshift, and Google Analytics." },
                { "label": "Query translation", "text": "Implemented query translation from Power Query's M language into SQL dialects and other query languages, along with distributed query processing features." },
                { "label": "Engineering leadership", "text": "Served as the team's security champion; mentored engineers and interviewed candidates." }
            ]
        }
    ],
    "education": [{
        "institution": "Concordia University",
        "location": "Montreal, QC",
        "formation": "Bachelor of Engineering, Software Engineering",
        "note": "With distinction",
        "start-date": "2007",
        "end-date": "2011"
    }],
    "patents": [{
        "title": "Constructing Queries for Execution Over Multi-Dimensional Data Structures",
        "url": "https://patents.google.com/patent/US9619581B2/",
        "details": "US 9,619,581 B2 (published Jun 2015 as US 2015/0178407)"
    }],
    "languages": "Native English and French"
};
