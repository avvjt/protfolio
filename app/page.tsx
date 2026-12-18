import classNames from 'classnames';
import Link from 'next/link';
import { BackgroundGradientAnimation } from './components/background-gradient-animation';
import ScrollIndicator from './components/scroll-indicator';
import { AtSignIcon } from './components/layouts/icons/at-sign-icon';
import { GithubIcon } from './components/layouts/icons/github-icon';
import { LinkedinIcon } from './components/layouts/icons/linkedin-icon';
import { InstagramIcon } from './components/layouts/icons/instagram-icon';
import ThemeSwitch from './components/layouts/theme-switch/theme-switch';
import { merryWeather } from './fonts';

export default function Home() {
  return (
    <main className="w-full overflow-x-hidden">
      {/* Hero / Quick Access */}
      <section className="relative min-h-svh">
        <div className="absolute top-4 right-4 z-30">
          <ThemeSwitch />
        </div>

        <BackgroundGradientAnimation>
          <div
            className={classNames('relative min-h-svh', merryWeather.className)}
          >
            <div className="absolute top-[20%] md:top-[40%] max-w-5xl flex-col space-y-4 justify-center px-8 md:px-24 text-shadow-lg lg:ml-14">
              <h1 className="font-serif text-2xl font-medium md:mr-4 md:text-4xl">
                Welcome to my{' '}
                <span className="font-bold">personal portfolio — </span> or, as
                I like to call it, my{' '}
                <span className="italic border-b">playground</span> on the web.
              </h1>

              <section className="relative z-10">
                <p className="text-base text-justify">
                  I&apos;m Abhi — a Software Engineer and lived in kolkata. I
                  love building things for the web and apps. I&apos;m passionate
                  about creating beautiful and functional user experiences. I
                  believe the best way to learn is by doing, so I&apos;m
                  constantly exploring new technologies. Right now, working on a{' '}
                  <a
                    href="https://www.connectaide.ai/"
                    className="underline-magical"
                    target="_blank"
                    rel="noreferrer"
                  >
                    New York
                  </a>{' '}
                  based company. currently I&apos;m more focused on REACT!
                </p>
              </section>

              <section className="relative z-10 flex space-x-4 items-center text-sm">
                <div>
                  <p>More about me:</p>
                  <div className="flex -ml-2">
                    <Link
                      href="https://www.linkedin.com/in/avvjt/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <LinkedinIcon className="h-9 w-9" />
                    </Link>
                    <Link
                      href="https://github.com/avvjt"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <GithubIcon className="h-9 w-9" />
                    </Link>
                    <Link
                      href="https://instagram.com/avvjt"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <InstagramIcon className="h-9 w-9" />
                    </Link>
                    <Link href="mailto:avvjit@gmail.com">
                      <AtSignIcon className="h-9 w-9" />
                    </Link>
                  </div>
                </div>

                <div className="h-14 border-l border-gray-300" />

                <div className="flex flex-wrap space-x-3 space-y-1">
                  <Link href="/projects">/projects</Link>
                  <Link href="/resume">/resume</Link>
                  <Link href="/thoughts">/thoughts</Link>
                  <Link href="/uses">/uses</Link>
                </div>
              </section>
            </div>

            <ScrollIndicator />
          </div>
        </BackgroundGradientAnimation>
      </section>

      {/* Temporary Under Construction Section */}
      <section
        id="full-experience"
        className={classNames(
          'relative min-h-svh flex flex-col items-center justify-center px-6 text-center',
          merryWeather.className,
        )}
      >
        <div className="max-w-xl space-y-6">
          <span className="text-xs uppercase tracking-[0.4em] opacity-50">
            Beyond the introduction
          </span>

          <h2 className="text-4xl md:text-6xl font-medium">
            Something exciting is <span className="italic">brewing.</span>
          </h2>

          <p className="text-base md:text-lg opacity-65 leading-relaxed">
            I&apos;m currently crafting a more immersive experience to showcase
            my journey, experiments, projects, and everything in between.
          </p>

          <div className="flex items-center justify-center gap-3 pt-4">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>

            <span className="text-xs uppercase tracking-[0.25em] opacity-70">
              Working on it
            </span>
          </div>

          <p className="pt-8 text-xs opacity-40">
            In the meantime, feel free to explore the quick links above.
          </p>
        </div>
      </section>
    </main>
  );
}
