export const templates = [
    {
        id: "blank",
        label: "Blank Document",
        imageUrl: "/blank-document.svg",
        initialContent: ``,
    },
    {
        id: "business-letter",
        label: "Business Letter",
        imageUrl: "/business-letter.svg",
        initialContent: `
        <h1 style="text-align: center;">Business Letter</h1>

        <p><strong>From:</strong> <br>
        Your Name<br>
        Your Job Title<br>
        Your Company Name<br>
        123 Business Rd.<br>
        City, State ZIP Code<br>
        Email: your.email@example.com<br>
        Phone: (123) 456-7890</p> <br>

        <p><strong>Date:</strong> August 14, 2025</p> <br>

        <p><strong>To:</strong> <br>
        Recipient Name<br>
        Recipient Title<br>
        Recipient Company Name<br>
        456 Client St.<br>
        City, State ZIP Code</p> <br>

        <p><strong>Subject:</strong> <em>Business Inquiry Regarding Partnership Opportunities</em></p>

        <p>Dear [Recipient Name],</p>

        <p>I hope this letter finds you well. I am writing to express my interest in discussing potential partnership opportunities between our organizations. We believe that a collaboration could be mutually beneficial and align with our shared goals in the industry.</p>

        <p>We would appreciate the opportunity to schedule a meeting at your convenience to explore this idea further. Please let us know your availability, and we will do our best to accommodate.</p>

        <p>Thank you for considering this opportunity. We look forward to hearing from you soon.</p> <br>

        <p>Sincerely,</p>

        <p>Your Name<br>
        Your Job Title<br>
        Your Company Name</p>
        `,
    },
    {
        id: "cover-letter",
        label: "Cover Letter",
        imageUrl: "/cover-letter.svg",
        initialContent: `
        <h1 style="text-align: center;">Cover Letter</h1>

        <p><strong>Your Name</strong><br>
        123 Your Street<br>
        City, State ZIP Code<br>
        your.email@example.com<br>
        (123) 456-7890</p> <br>

        <p><strong>Date:</strong> August 14, 2025</p> <br>

        <p><strong>Hiring Manager</strong><br>
        Company Name<br>
        456 Company Address<br>
        City, State ZIP Code</p> <br>

        <p><strong>Subject:</strong> <em>Application for [Job Title]</em></p> <br>

        <p>Dear Hiring Manager,</p>

        <p>I am writing to express my interest in the [Job Title] position at [Company Name], as advertised on [where you found the job posting]. With my background in [Your Field or Skillset], I am confident that I can contribute meaningfully to your team and help achieve [Company's or Department’s Goal].</p>

        <p>In my previous role at [Previous Company], I successfully [highlight a key achievement or responsibility relevant to the new role]. My experience with [mention relevant skills or tools] has prepared me well for the challenges of this position.</p>

        <p>I am particularly drawn to [Company Name] because of its commitment to [specific value, project, or mission]. I admire your work in [mention something specific about the company], and I am excited about the opportunity to bring my passion and skills to your team.</p>

        <p>Thank you for considering my application. I would welcome the opportunity to discuss how my qualifications align with your needs in more detail. Please feel free to contact me at your earliest convenience to schedule an interview.</p> <br>

        <p>Sincerely,</p>

        <p>Your Name</p>
        `,
    },
    {
        id: "letter",
        label: "Letter",
        imageUrl: "/letter.svg",
        initialContent: `
        <h1 style="text-align: center;">Letter</h1>

        <p><strong>Your Name</strong><br>
        123 Your Street<br>
        City, State ZIP Code<br>
        your.email@example.com<br>
        (123) 456-7890</p> <br>

        <p><strong>Date:</strong> August 14, 2025</p> <br>

        <p><strong>Recipient's Name</strong><br>
        456 Recipient Street<br>
        City, State ZIP Code</p>

        <p>Dear [Recipient's Name],</p>

        <p>I hope this letter finds you well. I am writing to [state the purpose of your letter—e.g., share some news, express thanks, ask a question, etc.].</p>

        <p>[Insert the body of your message here. Feel free to elaborate with as much detail as needed, whether it’s personal, professional, or otherwise. Consider breaking it into two or more paragraphs if it’s long.]</p>

        <p>Thank you for taking the time to read this letter. I look forward to your response and hope to hear from you soon.</p> <br>

        <p>Warm regards,</p>

        <p>Your Name</p>
        `,
    },
    {
        id: "project-proposal",
        label: "Project Proposal",
        imageUrl: "/project-proposal.svg",
        initialContent: `
        <h1 style="text-align: center;">Project Proposal</h1>

        <p><strong>Project Title:</strong> [Insert Project Title Here]</p> <br>

        <p><strong>Prepared by:</strong><br>
        Your Name<br>
        Your Role / Department<br>
        Your Company / Organization<br>
        your.email@example.com<br>
        (123) 456-7890</p> <br>

        <p><strong>Date:</strong> August 14, 2025</p> <br>

        <h2>1. Executive Summary</h2>
        <p>This proposal outlines the objectives, scope, and implementation plan for the proposed project titled <em>[Project Title]</em>. The goal of this project is to [briefly state the goal or expected outcome].</p>

        <h2>2. Background / Problem Statement</h2>
        <p>Provide context for the proposal. What issue or opportunity prompted this project? Why is it important now? Explain any relevant background, current challenges, or missed opportunities.</p>

        <h2>3. Project Objectives</h2>
        <ul>
        <li>Objective 1: [Describe the first objective]</li>
        <li>Objective 2: [Describe the second objective]</li>
        <li>Objective 3: [Optional additional objective]</li>
        </ul>

        <h2>4. Scope of Work</h2>
        <p>Define what is included and excluded from the project. Outline the key deliverables, tasks, and any limitations.</p>

        <h2>5. Timeline</h2>
        <p>Provide an overview of the project schedule, including milestones and estimated completion dates.</p>

        <table border="1" cellpadding="4" cellspacing="0" style="border-collapse: collapse;">
        <thead>
            <tr>
            <th>Phase</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Milestone</th>
            </tr>
        </thead>
        <tbody>
            <tr>
            <td>Phase 1</td>
            <td>[Start Date]</td>
            <td>[End Date]</td>
            <td>[Milestone]</td>
            </tr>
            <tr>
            <td>Phase 2</td>
            <td>[Start Date]</td>
            <td>[End Date]</td>
            <td>[Milestone]</td>
            </tr>
        </tbody>
        </table>

        <h2>6. Budget Estimate</h2>
        <p>Provide a high-level overview of the anticipated costs. Break down costs by category (e.g., personnel, materials, technology, etc.).</p>

        <h2>7. Resources Required</h2>
        <p>List the resources (human, technological, financial) needed to successfully execute the project.</p>

        <h2>8. Risks and Mitigation</h2>
        <p>Identify potential project risks and outline strategies to mitigate or manage them.</p>

        <h2>9. Conclusion</h2>
        <p>Summarize the importance of the project and the expected benefits. Encourage the decision-maker to approve or move forward with the proposal.</p>

        <p>Thank you for considering this proposal. Please feel free to contact me if you have any questions or require additional information.</p>

        <p>Sincerely,</p>

        <p>Your Name<br>
        Your Title<br>
        Your Company / Organization</p>
        `,
    },
    {
        id: "resume",
        label: "Resume",
        imageUrl: "/resume.svg",
        initialContent: `
        <h1 style="text-align: center;">Your Full Name</h1>

        <p style="text-align: center;">
        123 Your Street · City, State ZIP Code · (123) 456-7890 · your.email@example.com · LinkedIn: linkedin.com/in/yourname
        </p>

        <hr>

        <h2>Professional Summary</h2>
        <p>Results-driven professional with [X]+ years of experience in [industry/field]. Skilled in [key skills or tools], with a proven track record of achieving [specific outcomes or goals]. Adept at [another skill or trait]. Seeking to leverage expertise in [target role or industry].</p>

        <h2>Skills</h2>
        <ul>
        <li>Skill One</li>
        <li>Skill Two</li>
        <li>Skill Three</li>
        <li>Skill Four</li>
        <li>Skill Five</li>
        </ul>

        <h2>Professional Experience</h2>

        <h3>Job Title – Company Name</h3>
        <p><em>City, State · Month Year – Month Year</em></p>
        <ul>
        <li>Responsibility or achievement 1</li>
        <li>Responsibility or achievement 2</li>
        <li>Responsibility or achievement 3</li>
        </ul>

        <h3>Job Title – Company Name</h3>
        <p><em>City, State · Month Year – Month Year</em></p>
        <ul>
        <li>Responsibility or achievement 1</li>
        <li>Responsibility or achievement 2</li>
        <li>Responsibility or achievement 3</li>
        </ul>

        <h2>Education</h2>

        <h3>Degree – School Name</h3>
        <p><em>City, State · Graduation Year</em></p>
        <ul>
        <li>Relevant coursework, honors, or achievements</li>
        </ul>

        <h2>Certifications</h2>
        <ul>
        <li>Certification Name – Issuing Organization, Year</li>
        <li>Certification Name – Issuing Organization, Year</li>
        </ul>

        <h2>Projects (Optional)</h2>
        <ul>
        <li><strong>Project Name:</strong> Brief description of project, tools used, and outcomes.</li>
        <li><strong>Project Name:</strong> Brief description of project, tools used, and outcomes.</li>
        </ul>

        <h2>References</h2>
        <p>Available upon request.</p>
        `,
    },
    {
        id: "software-proposal",
        label: "Software Development Proposal",
        imageUrl: "/software-proposal.svg",
        initialContent: `
        <h1 style="text-align: center;">Software Development Proposal</h1>

        <p><strong>Project Title:</strong> [Insert Software Development Project Title Here]</p> <br>

        <p><strong>Prepared by:</strong><br>
        Your Name<br>
        Your Role<br>
        Your Company / Organization<br>
        your.email@example.com<br>
        (123) 456-7890</p> <br>

        <p><strong>Date:</strong> August 14, 2025</p> <br>

        <h2>1. Executive Summary</h2>
        <p>This proposal outlines the vision, scope, and implementation strategy for the <strong>[Project Title]</strong> software solution. The goal of this project is to develop a system that addresses [brief problem statement or opportunity] for [target audience or users].</p>

        <h2>2. Problem Statement</h2>
        <p>Currently, [brief description of the issue, inefficiency, or gap]. This situation results in [negative outcomes or limitations]. A new software solution is required to streamline, automate, or enhance these processes.</p>

        <h2>3. Proposed Solution</h2>
        <p>The proposed software will offer the following core features:</p>
        <ul>
        <li>Feature 1 – [Brief description]</li>
        <li>Feature 2 – [Brief description]</li>
        <li>Feature 3 – [Brief description]</li>
        </ul>
        <p>It will be developed using modern technologies such as [e.g., React, Node.js, PostgreSQL, etc.], ensuring scalability, performance, and maintainability.</p>

        <h2>4. Objectives</h2>
        <ul>
        <li>Deliver a functional MVP by [Target Date]</li>
        <li>Enhance user experience and workflow efficiency</li>
        <li>Ensure data integrity and security compliance</li>
        </ul>

        <h2>5. Project Scope</h2>
        <p>This project will include:</p>
        <ul>
        <li>Requirements gathering and stakeholder interviews</li>
        <li>UI/UX design and prototyping</li>
        <li>Backend and frontend development</li>
        <li>Testing and QA</li>
        <li>Deployment and post-launch support</li>
        </ul>
        <p>Out of scope: [List exclusions if applicable]</p>

        <h2>6. Timeline</h2>
        <table border="1" cellpadding="4" cellspacing="0" style="border-collapse: collapse;">
        <thead>
            <tr>
            <th>Phase</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Deliverables</th>
            </tr>
        </thead>
        <tbody>
            <tr>
            <td>Planning</td>
            <td>[Start Date]</td>
            <td>[End Date]</td>
            <td>Project plan, Requirements documentation</td>
            </tr>
            <tr>
            <td>Development</td>
            <td>[Start Date]</td>
            <td>[End Date]</td>
            <td>Alpha/MVP version</td>
            </tr>
            <tr>
            <td>Testing & QA</td>
            <td>[Start Date]</td>
            <td>[End Date]</td>
            <td>Bug reports, Test coverage</td>
            </tr>
            <tr>
            <td>Launch</td>
            <td>[Start Date]</td>
            <td>[End Date]</td>
            <td>Production deployment, Documentation</td>
            </tr>
        </tbody>
        </table>

        <h2>7. Budget Estimate</h2>
        <p>Below is a high-level budget estimate based on expected resource hours and tools:</p>
        <ul>
        <li>Development: $[Amount]</li>
        <li>Design: $[Amount]</li>
        <li>Testing: $[Amount]</li>
        <li>Total Estimated Cost: $[Total]</li>
        </ul>

        <h2>8. Team and Roles</h2>
        <ul>
        <li><strong>Project Manager:</strong> [Name]</li>
        <li><strong>Lead Developer:</strong> [Name]</li>
        <li><strong>UI/UX Designer:</strong> [Name]</li>
        <li><strong>QA Engineer:</strong> [Name]</li>
        </ul>

        <h2>9. Risks and Mitigation</h2>
        <p>Identified risks:</p>
        <ul>
        <li>Scope creep – Controlled by regular scope reviews</li>
        <li>Technical debt – Minimized via code review and CI/CD practices</li>
        <li>Delays – Mitigated with buffer time in the schedule</li>
        </ul>

        <h2>10. Conclusion</h2>
        <p>This proposal aims to deliver a scalable, secure, and user-friendly software product that aligns with your organization's goals. We are confident in our ability to deliver high-quality results on time and within budget.</p>

        <p>Please feel free to reach out with any questions or feedback. We look forward to collaborating on this exciting opportunity.</p> <br>

        <p>Sincerely,</p>

        <p>Your Name<br>
        Your Title<br>
        Your Company / Organization</p>
        `,
    },
]