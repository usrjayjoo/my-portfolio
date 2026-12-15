import { useEffect, useState } from 'react'
import { ArrowRight, GithubIcon, LinkedinIcon, MailIcon } from '../components/Icons'
import PixelTransition from '../components/PixelTransition'
import ScrollFloat from '../components/ScrollFloat'
import AnimatedContent from '../components/AnimatedContent'
import { useTheme } from '../theme'
import TechMarquee from '../components/TechMarquee'
import ProjectCard from '../components/ProjectCard'
import { TextLink } from '../components/PageHeader'
import projects from '../data/projects.json'
import {
  education,
  homeTechRows,
  ojt,
  profile,
  stats,
  supportFocus,
} from '../data/content'

const socials = [
  profile.email && { href: profile.emailHref, label: 'Email', icon: MailIcon, hover: 'hover:text-[#EA4335]' },
  profile.github && { href: profile.github, label: 'GitHub', icon: GithubIcon, hover: 'hover:text-[#181717] dark:hover:text-white' },
  profile.linkedin && { href: profile.linkedin, label: 'LinkedIn', icon: LinkedinIcon, hover: 'hover:text-[#0A66C2]' },
].filter(Boolean)

function SectionTitle({ children }) {
  return (
    <ScrollFloat
      containerClassName="scroll-float-section text-gray-900 dark:text-white"
      textClassName="scroll-float-section-text"
      effect="float"
      splitBy="chars"
      direction="up"
      order="start"
      animationDuration={1}
      ease="back.inOut(2)"
      scrollStart="top 90%"
      scrollEnd="top 55%"
      stagger={0.03}
      distance={120}
      stretch={2.3}
      smoothing={0}
    >
      {children}
    </ScrollFloat>
  )
}

function ProfilePhoto() {
  const { dark } = useTheme()
  const [revealed, setRevealed] = useState(false)
  const [hintVisible, setHintVisible] = useState(true)

  useEffect(() => {
    const timer = setInterval(() => setHintVisible((visible) => !visible), 2000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="relative shrink-0">
    <PixelTransition
      onActiveChange={setRevealed}
      className="profile-pixel"
      firstContent={
        <img
          src="/images/icons/ia.jpg"
          alt="Jay Clliford Pogoy"
          className="absolute h-[123%] w-[123%] max-w-none object-cover"
          style={{ left: '-23%', top: '-7.7%' }}
        />
      }
      secondContent={
        <img
          src="/images/icons/myself.jpg"
          alt=""
          className="absolute h-[150.6%] w-[150.6%] max-w-none object-cover"
          style={{ left: '-25.3%', top: '-2.9%' }}
        />
      }
      pixelColor={dark ? '#f8fafc' : '#18181b'}
      mosaic={0}
      gridSize={8}
      pixelShape="square"
      gap={0}
      pattern="random"
      pixelAnimation="pop"
      randomness={0.3}
      animationStepDuration={0.4}
      fps={0}
      trigger="click"
      once={false}
      aspectRatio="100%"
      ariaLabel="Profile photo"
    />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-2 bottom-3 z-10 text-center text-[10px] font-semibold tracking-wide text-white transition-opacity duration-300 sm:text-[11px] ${
          hintVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ textShadow: '0 1px 2px rgba(0,0,0,0.85)' }}
      >
        {revealed ? 'Tap to hide' : 'Tap to reveal'}
      </span>
    </div>
  )
}

export default function Home() {
  const homeProjects = projects.slice(0, 3)

  return (
    <>
      <section id="about" className="flex flex-col justify-center pt-6 pb-2 sm:pt-16">
        <div className="space-y-6 sm:space-y-8">
          <div className="mb-4 flex items-center gap-4 sm:gap-6">
            <ProfilePhoto />
            <div className="flex min-w-0 flex-col justify-center gap-2.5 sm:gap-3">
              <h2 className="text-xl font-semibold tracking-tight text-gray-900 sm:text-2xl md:text-3xl dark:text-white">
                {profile.name}
              </h2>
              <p className="text-sm leading-5 text-gray-500 sm:text-base dark:text-gray-400">
                {profile.roles.map((role, index) => (
                  <span key={role}>
                    {index > 0 && <span aria-hidden="true"> | </span>}
                    {role}
                  </span>
                ))}
              </p>
              <div className="flex items-center gap-3 text-gray-400">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className={`opacity-70 transition-all hover:-translate-y-0.5 hover:opacity-100 ${social.hover}`}
                  >
                    <social.icon />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4 sm:space-y-5">
            <ScrollFloat
              containerClassName="scroll-float-heading text-gray-900 dark:text-white"
              textClassName="scroll-float-heading-text"
              effect="float"
              splitBy="chars"
              direction="up"
              order="start"
              animationDuration={1}
              ease="back.inOut(2)"
              scrollStart="top bottom"
              scrollEnd="top 85%"
              stagger={0.03}
              distance={120}
              stretch={2.3}
              smoothing={0}
            >
              I solve technical problems and build reliable solutions.
            </ScrollFloat>
            <AnimatedContent
              className="space-y-4 sm:space-y-5"
              distance={100}
              direction="vertical"
              duration={0.8}
              ease="power3.out"
              blur={0}
              stagger={0.08}
              threshold={0.1}
            >
            <p className="text-base leading-7 font-light text-gray-500 sm:text-lg sm:leading-8 dark:text-gray-400">
              I’m an IT student with experience in web-based systems, Linux, hardware projects, and troubleshooting. I’m now focused on developing my skills in IT Support, system administration, and networking, while gaining real-world experience through an internship or OJT.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-lg bg-ink px-6 py-3 text-base font-medium text-white transition-transform hover:scale-[1.03] dark:bg-white dark:text-black"
              >
                Open to internship
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              {profile.resume && (
                <a
                  href={profile.resume}
                  download="Jay-Clliford-Pogoy-Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-6 py-3 text-base font-medium text-gray-900 transition-colors hover:border-gray-400 dark:border-gray-600 dark:text-white dark:hover:border-gray-400"
                >
                  Download resume
                </a>
              )}
            </div>
            <div className="grid grid-cols-3 gap-2 pt-4 sm:gap-4 sm:pt-5">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex min-h-24 flex-col justify-between rounded-lg border border-gray-200 bg-transparent p-3 transition-colors hover:border-gray-400 sm:p-4 dark:border-gray-700 dark:hover:border-gray-500"
                >
                  <p className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl dark:text-white">
                    {stat.value}
                    {stat.suffix && <span className="text-[#1D9BF0]">{stat.suffix}</span>}
                  </p>
                  <p className="text-xs text-gray-400 sm:text-sm dark:text-gray-500">{stat.label}</p>
                </div>
              ))}
            </div>
            </AnimatedContent>
          </div>
        </div>
      </section>

      <section className="w-full space-y-6">
        <div className="flex items-center justify-between">
          <SectionTitle>What I can help with</SectionTitle>
          <TextLink to="/experience">Looking for OJT</TextLink>
        </div>
        <AnimatedContent className="grid gap-3 sm:grid-cols-2" distance={100} direction="vertical" duration={0.8} ease="power3.out" stagger={0.08} threshold={0.1}>
          {supportFocus.map((item) => (
            <article key={item.title} className="rounded-xl border border-dashed border-gray-200 p-4 dark:border-gray-700">
              <h3 className="text-base font-semibold text-gray-900 dark:text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-gray-500 dark:text-gray-400">{item.body}</p>
            </article>
          ))}
        </AnimatedContent>
      </section>

      <section className="w-full space-y-5">
        <SectionTitle>Project</SectionTitle>
        <AnimatedContent className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3" distance={100} direction="vertical" duration={0.8} ease="power3.out" stagger={0.08} threshold={0.1}>
          {homeProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </AnimatedContent>
      </section>

      <section className="w-full space-y-5">
        <div className="flex items-center justify-between">
          <SectionTitle>Skills</SectionTitle>
          <TextLink to="/tech-stack">View All</TextLink>
        </div>
        <AnimatedContent distance={100} direction="vertical" duration={0.8} ease="power3.out" threshold={0.1}>
          <TechMarquee rows={homeTechRows} />
        </AnimatedContent>
      </section>

      <section className="w-full space-y-6">
        <SectionTitle>Education</SectionTitle>
        <AnimatedContent className="space-y-6" distance={100} direction="vertical" duration={0.8} ease="power3.out" stagger={0.08} threshold={0.1}>
        <div>
          <p className="text-xs font-medium tracking-wide text-gray-400 uppercase dark:text-gray-500">{education.graduation}</p>
          <h3 className="mt-2 text-base font-semibold text-gray-900 dark:text-white">{education.degree}</h3>
          <p className="mt-1 text-sm leading-6 text-gray-500 dark:text-gray-400">{education.school}</p>
        </div>
        <div className="border-t border-dashed border-gray-200 pt-6 dark:border-gray-700">
          <h3 className="text-base font-semibold text-gray-900 dark:text-white">{ojt.title}</h3>
          <p className="mt-2 text-sm leading-6 text-gray-500 dark:text-gray-400">{ojt.start}</p>
          <p className="mt-1 text-sm leading-6 text-gray-500 dark:text-gray-400">{ojt.hours}</p>
        </div>
        </AnimatedContent>
      </section>

      <section id="contact" className="w-full space-y-5">
        <SectionTitle>Open to an internship or OJT.</SectionTitle>
        <AnimatedContent className="space-y-5" distance={100} direction="vertical" duration={0.8} ease="power3.out" stagger={0.08} threshold={0.1}>
        <p className="max-w-xl text-sm leading-relaxed text-gray-500 sm:text-base dark:text-gray-400">
          I’m looking for a placement in IT support. I can help with troubleshooting, user support, networking basics, and keeping systems running. I want to learn this field properly and improve my skills on the job.
        </p>
        {profile.email && (
          <a href={profile.emailHref} target="_blank" rel="noopener noreferrer" className="block max-w-sm rounded-xl border border-gray-200 p-4 transition-colors hover:border-gray-400 dark:border-gray-700 dark:hover:border-gray-500">
            <p className="text-[11px] font-bold tracking-[0.18em] text-gray-400 uppercase">Email</p>
            <p className="mt-1 text-sm font-medium text-gray-900 dark:text-white">{profile.email}</p>
          </a>
        )}
        </AnimatedContent>
      </section>
    </>
  )
}
