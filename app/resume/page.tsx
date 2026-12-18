import Link from 'next/link';
import { merryWeather } from '../fonts';

export default function ResumePage() {
  return (
    <main
      className={`min-h-screen bg-white text-gray-900 dark:bg-neutral-950 dark:text-gray-100 ${merryWeather.className}`}
    >
      <div className="mx-auto max-w-4xl px-6 py-12 md:py-16 space-y-8">
        {/* Top Navigation */}
        {/* Top Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
          <Link
            href="/"
            className="text-gray-600 hover:text-black dark:text-gray-400 dark:hover:text-white underline-offset-4 hover:underline"
          >
            ← Back to home
          </Link>

          <div className="flex items-center space-x-4 text-gray-600 dark:text-gray-400">
            <Link href="/projects" className="hover:underline">
              /projects
            </Link>
            <Link href="/thoughts" className="hover:underline">
              /thoughts
            </Link>
            <Link href="/uses" className="hover:underline">
              /uses
            </Link>
            <a
              href="/resume.pdf"
              download="Abhijit_Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-md border border-gray-300 dark:border-neutral-700 px-3 py-1.5 text-xs font-medium text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-neutral-800 transition-colors"
            >
              <svg
                xmlns="http://w3.org"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3.5 w-3.5"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" x2="12" y1="15" y2="3" />
              </svg>
              Download PDF
            </a>
          </div>
        </div>

        {/* Header */}
        <header className="text-center space-y-2 border-b border-gray-200 dark:border-neutral-800 pb-6">
          <h1 className="font-serif text-3xl md:text-4xl font-bold tracking-tight uppercase">
            Abhijit Biswas
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Kolkata, India, 741245
          </p>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm pt-1">
            <span>7890066480</span>
            <span>•</span>
            <a
              href="mailto:avvjit@gmail.com"
              className="underline underline-offset-4 hover:opacity-80"
            >
              avvjit@gmail.com
            </a>
            <span>•</span>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 hover:opacity-80"
            >
              linkedin.com/in/avvjt
            </a>
            <span>•</span>
            <a
              href="https://github.com/avvjt"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 hover:opacity-80"
            >
              github.com/avvjt
            </a>
          </div>
        </header>

        {/* About */}
        <section className="space-y-2">
          <h2 className="font-serif text-lg font-bold uppercase tracking-wider border-b border-gray-300 dark:border-neutral-800 pb-1">
            About
          </h2>
          <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">
            I&apos;m a Full-Stack Developer with a journey that began with
            hacking. Back in school, Kali Linux was my playground for exploring
            network protocols and system vulnerabilities to understand how
            systems work and sometimes how they broke. I moved from native
            Android to cross-platform React Native and eventually into MERN
            stack and backend architecture. Currently working remotely for a New
            York based startup and open to full-time opportunities where I can
            build products and continue learning based on business and team
            priorities.
          </p>
        </section>

        {/* Technical Skills */}
        <section className="space-y-2">
          <h2 className="font-serif text-lg font-bold uppercase tracking-wider border-b border-gray-300 dark:border-neutral-800 pb-1">
            Technical Skills
          </h2>
          <ul className="space-y-1.5 text-sm text-gray-700 dark:text-gray-300">
            <li>
              <strong className="text-gray-900 dark:text-white">
                Languages:
              </strong>{' '}
              Java, JavaScript, TypeScript, Python, XML, HTML5, CSS
            </li>
            <li>
              <strong className="text-gray-900 dark:text-white">
                Frontend:
              </strong>{' '}
              React, SolidJS, Next.js, Three.js, GSAP, Redux, Tailwind CSS,
              Material UI
            </li>
            <li>
              <strong className="text-gray-900 dark:text-white">
                Backend:
              </strong>{' '}
              Node.js, Express.js, REST APIs, JWT Auth, Middleware, API Rate
              Limiting
            </li>
            <li>
              <strong className="text-gray-900 dark:text-white">
                Databases:
              </strong>{' '}
              MongoDB, PostgreSQL, tbDatabase, ScylerDB, SQL
            </li>
            <li>
              <strong className="text-gray-900 dark:text-white">Mobile:</strong>{' '}
              Android, React Native
            </li>
            <li>
              <strong className="text-gray-900 dark:text-white">
                DevOps &amp; Cloud:
              </strong>{' '}
              AWS, GCP, Firebase, Docker, GitHub Actions, Nginx, PM2
            </li>
            <li>
              <strong className="text-gray-900 dark:text-white">
                Other Tools:
              </strong>{' '}
              VS Code, Postman, Android Studio, Jira, Figma, Git, Webpack,
              Storybook
            </li>
          </ul>
        </section>

        {/* Relevant Coursework */}
        <section className="space-y-2">
          <h2 className="font-serif text-lg font-bold uppercase tracking-wider border-b border-gray-300 dark:border-neutral-800 pb-1">
            Relevant Coursework
          </h2>
          <ul className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-sm text-gray-700 dark:text-gray-300 list-disc list-inside">
            <li>Data Structures</li>
            <li>Software Methodology</li>
            <li>Algorithms Analysis</li>
            <li>Database Management</li>
            <li>Artificial Intelligence</li>
            <li>Internet Technology</li>
            <li>Systems Programming</li>
            <li>Computer Architecture</li>
          </ul>
        </section>

        {/* Experience */}
        <section className="space-y-3">
          <h2 className="font-serif text-lg font-bold uppercase tracking-wider border-b border-gray-300 dark:border-neutral-800 pb-1">
            Experience
          </h2>
          <div className="space-y-1.5">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
              <h3 className="font-bold text-base">
                ConnectAide, New York (Remote)
              </h3>
              <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Sep. 2024 – Present
              </span>
            </div>
            <div className="flex justify-between text-sm italic text-gray-600 dark:text-gray-400">
              <span>Full-Stack Developer</span>
              <span>Remote</span>
            </div>
            <ul className="list-disc list-outside ml-5 space-y-1 text-sm text-gray-700 dark:text-gray-300 pt-1">
              <li>
                Built modular Node.js / Express microservices handling
                authentication (JWT/OAuth2), rate-limiting, and
                multi-environment API deployment.
              </li>
              <li>
                Designed and optimized schemas across MongoDB, PostgreSQL,
                tbDatabase and ScylerDB; improved query performance via
                indexing, caching and aggregation tuning.
              </li>
              <li>
                Integrated AWS services (Lambda, S3, CloudFront, Amplify) to
                enable CI/CD, storage, and serverless automation.
              </li>
              <li>
                Developed reusable React and SolidJS components, leveraging
                Three.js and GSAP for animations, 3D visualizations, and dynamic
                user experiences.
              </li>
            </ul>
          </div>
        </section>

        {/* Projects */}
        <section className="space-y-4">
          <h2 className="font-serif text-lg font-bold uppercase tracking-wider border-b border-gray-300 dark:border-neutral-800 pb-1">
            Projects
          </h2>

          {/* Consulting Website */}
          <div className="space-y-1">
            <h3 className="text-sm">
              <strong>Consulting Website + CMS Admin</strong> |{' '}
              <span className="italic">
                Next.js, TypeScript, Tailwind, Node.js
              </span>
            </h3>
            <ul className="list-disc list-outside ml-5 space-y-1 text-sm text-gray-700 dark:text-gray-300">
              <li>
                Built a high-performance consulting company site with modular
                CMS, SEO optimization and secure API backend.
              </li>
              <li className="space-x-3">
                <span>
                  <strong>GitHub:</strong>{' '}
                  <a
                    href="https://github.com/avvjt/Consulting-influidity"
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-4"
                  >
                    Consulting-influidity
                  </a>
                </span>
                <span>
                  <strong>Live:</strong>{' '}
                  <a
                    href="https://avvjt-consulting.netlify.app/"
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-4"
                  >
                    avvjt-consulting.netlify.app
                  </a>
                </span>
                <span>
                  <strong>In Production:</strong>{' '}
                  <a
                    href="https://www.influidity.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-4"
                  >
                    influidity.com
                  </a>
                </span>
              </li>
            </ul>
          </div>

          {/* LeadSeeder */}
          <div className="space-y-1">
            <h3 className="text-sm">
              <strong>LeadSeeder SaaS Platform</strong> |{' '}
              <span className="italic">
                Next.js, TypeScript, Auth, Dashboard, Payments
              </span>
            </h3>
            <ul className="list-disc list-outside ml-5 space-y-1 text-sm text-gray-700 dark:text-gray-300">
              <li>
                Developed scalable SaaS infrastructure with secure
                authentication and business analytics.
              </li>
              <li className="space-x-3">
                <span>
                  <strong>GitHub:</strong>{' '}
                  <a
                    href="https://github.com/avvjt/seed"
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-4"
                  >
                    seed
                  </a>
                </span>
                <span>
                  <strong>In Production:</strong>{' '}
                  <a
                    href="https://leadseeder.co/"
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-4"
                  >
                    leadseeder.co
                  </a>
                </span>
              </li>
            </ul>
          </div>

          {/* Private Capital Investment */}
          <div className="space-y-1">
            <h3 className="text-sm">
              <strong>Private Capital Investment Admin Panel</strong> |{' '}
              <span className="italic">Node.js, React, PostgreSQL</span>
            </h3>
            <ul className="list-disc list-outside ml-5 space-y-1 text-sm text-gray-700 dark:text-gray-300">
              <li>
                Built a complex finance administration system with access
                control, dashboards, and data automation.
              </li>
              <li className="space-x-3">
                <span>
                  <strong>GitHub:</strong>{' '}
                  <a
                    href="https://github.com/avvjt/castle"
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-4"
                  >
                    castle
                  </a>
                </span>
                <span>
                  <strong>In Production:</strong>{' '}
                  <a
                    href="https://dnhfintech.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-4"
                  >
                    dnhfintech.com
                  </a>
                </span>
              </li>
            </ul>
          </div>

          {/* Additional Projects */}
          <div className="space-y-1">
            <h3 className="text-sm">
              <strong>Additional Projects</strong> |{' '}
              <span className="italic">Multi-stack Development</span>
            </h3>
            <ul className="list-disc list-outside ml-5 space-y-1 text-sm text-gray-700 dark:text-gray-300">
              <li>
                Shopkeeper POS App —{' '}
                <a
                  href="https://github.com/avvjt/Pos"
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-4"
                >
                  GitHub: Pos
                </a>{' '}
                (Flutter Dart)
              </li>
              <li>
                Education Chat App —{' '}
                <a
                  href="https://github.com/avvjt/Cllasify"
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-4"
                >
                  GitHub: Cllasify
                </a>{' '}
                (Java, XML)
              </li>
              <li>
                Internal everyday tools &amp; utilities —{' '}
                <a
                  href="https://github.com/avvjt/Volume"
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-4"
                >
                  GitHub: Volume
                </a>{' '}
                and many more...
              </li>
            </ul>
          </div>
        </section>

        {/* Education */}
        <section className="space-y-2">
          <h2 className="font-serif text-lg font-bold uppercase tracking-wider border-b border-gray-300 dark:border-neutral-800 pb-1">
            Education
          </h2>
          <div>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
              <h3 className="font-bold text-base">State University</h3>
              <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Sep. 2019 – Dropped on 2nd SEM
              </span>
            </div>
            <div className="flex justify-between text-sm italic text-gray-600 dark:text-gray-400">
              <span>Bachelor of Computer Application</span>
              <span>Kalyani, West Bengal</span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
