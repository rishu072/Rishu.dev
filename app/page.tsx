import Image from "next/image"
import { profile as p, labels as t, socials } from "./content"
import { Icon, Mark } from "./icons"
import { Portrait } from "./portrait"
import { ProjectArt } from "./art"
import { Header, CopyEmail, Reveal, Decode } from "./interactive"
import { Wave } from "./wave"

const external = { target: "_blank", rel: "noopener noreferrer" }

function Hero() {
  return <section id="home" className="wrap hero">
    <div className="intro">
      <div className="eyebrow flex items-center gap-2"><Icon name="terminal" size={22} />{p.greeting}</div>
      <h1><span className="name">{p.name}<span>.</span></span></h1>
      <p className="headline">{p.headline[0]} <span>{p.headline[1]}</span></p>
      <p className="aim">
        {p.aim[0]} <strong>{p.aim[1]}
          <svg aria-hidden="true" viewBox="0 0 160 8" preserveAspectRatio="none">
            <path d="M1 6Q64 -3 159 4Q72 2 1 7Z" fill="currentColor"/>
          </svg>
        </strong> {p.aim[2]}
      </p>
      <div className="flex gap-3 sm:gap-4">
        <a href="#work" className="button primary"><Icon name="work" size={18}/><Decode>{t.work}</Decode></a>
        <a href="#contact" className="button"><Icon name="mail" size={19}/><Decode>{t.contact}</Decode></a>
      </div>
    </div>
    <Portrait />
    <div className="hero-foot flex items-center justify-between">
      <div className="socials flex items-center">{socials.map(s => <a key={s.name} {...external} href={s.url} aria-label={s.name} title={s.name}><Icon name={s.icon} size={22}/></a>)}</div>
      <a className="scroll" href="#about"><i/>{t.scroll}</a>
      <span className="location inline-flex items-center gap-2"><Icon name="pin" size={17}/>{p.location}</span>
    </div>
  </section>
}

function About() {
  return <section id="about" className="wrap block-section"><Reveal>
    <div className="split">
      <div>
        <h2>{t.about}<span>.</span></h2>
        <div className="education flex gap-4 items-start">
          <Icon name="education" size={26}/>
          <div>{p.education.map(line => <p key={line}>{line}</p>)}</div>
        </div>
        <figure className="campus">
          <Image {...p.campus} width={1057} height={345} />
          <Wave />
        </figure>
      </div>
      <div className="story">{p.about.map(line => <p key={line}>{line}</p>)}</div>
    </div>
  </Reveal></section>
}

function ProjectLink({ url }: { url: string }) {
  return url ? <a className="repo inline-flex items-center gap-2" href={url} {...external}><Icon name="github" size={18}/>{t.code}</a>
    : null
}

function Work() {
  return <section id="work" className="wrap block-section">
    <Reveal><h2>{t.projects}<span>.</span></h2></Reveal>
    <div className="projects grid md:grid-cols-2 gap-7">
      {p.projects.map(item => <Reveal key={item.name}>
        <article className="project flex flex-col h-full">
          <ProjectArt id={item.art}/>
          <div className="project-body flex grow flex-col">
            <div className="eyebrow">{item.status}</div>
            <h3>{item.name}</h3>
            <p><strong>{t.problem}</strong> {item.problem}</p>
            <p><strong>{t.solution}</strong> {item.solution}</p>
            <div className="mt-auto">
              <ul className="tags flex flex-wrap gap-2">{item.stack.map(tech => <li key={tech}>{tech}</li>)}</ul>
              <ProjectLink url={item.url}/>
            </div>
          </div>
        </article>
      </Reveal>)}
    </div>
    <Reveal>
      <h3 className="subhead">{t.more}</h3>
      {p.more.map(item => <div className="more flex justify-between items-center gap-3" key={item.name}>
        <div className="flex items-center gap-3 sm:gap-5"><Icon name={item.icon} size={23}/>{item.name}</div>
        <ProjectLink url={item.url}/>
      </div>)}
    </Reveal>
  </section>
}

function Skills() {
  return <section id="skills" className="wrap block-section"><Reveal>
    <h2>{t.skills}<span>.</span></h2>
    <div className="skill-grid grid sm:grid-cols-2 lg:grid-cols-4 gap-9">
      {p.skills.map(skill => <div key={skill.name}>
        <Icon name={skill.icon} size={27}/>
        <h3>{skill.name}</h3>
        <ul>{skill.items.map(item => <li key={item}>{item}</li>)}</ul>
      </div>)}
    </div>
    <h3 className="subhead">{t.profiles}</h3>
    <div className="profiles grid md:grid-cols-3 gap-4">
      {socials.filter(s => s.icon !== "linkedin").map(s => <a className="flex items-center gap-4" key={s.name} href={s.url} {...external}>
        <Icon name={s.icon} size={28}/>
        <div>{s.name}<span>{s.handle}</span></div>
      </a>)}
    </div>
  </Reveal></section>
}

function Journey() {
  return <section id="journey" className="wrap block-section"><Reveal>
    <h2>{t.journey}<span>.</span></h2>
    <div className="timeline grid md:grid-cols-[1.4fr_1fr] gap-14 lg:gap-28">
      <ol>{p.journey.map(item => <li key={item.date}>
        <div className="eyebrow">{item.date}</div>
        <h3>{item.title}</h3>
        <p>{item.detail}</p>
      </li>)}</ol>
      <div>
        <h3>{t.hackathons}</h3>
        {p.hackathons.map(([name, text]) => <div className="event" key={name}><h4>{name}</h4><p>{text}</p></div>)}
      </div>
    </div>
  </Reveal></section>
}

function Contact() {
  return <section id="contact"><div className="wrap block-section">
    <Reveal><div className="text-center">
      <p className="eyebrow">{t.getInTouch}</p>
      <h2>{t.invitation}</h2>
      <div className="address flex items-center justify-center gap-2"><a id="address" href={"mailto:" + p.email}>{p.email}</a><CopyEmail/></div>
      <div className="flex flex-wrap justify-center gap-4">
        {socials.slice(0,2).map(s => <a key={s.name} className="button" {...external} href={s.url}><Icon name={s.icon}/>{s.name}</a>)}
        <a href={p.resume} className="button primary" download={p.resume.slice(1)}><Icon name="resume"/>{t.download}</a>
      </div>
    </div></Reveal>
    <footer className="flex items-center justify-between">
      <a className="mark" href="#home" aria-label={p.name}><Mark /></a>
      <span>{p.name}</span><a href="#home">{t.top}</a>
    </footer>
  </div></section>
}

export default function Page() {
  return <>
    <a className="skip" href="#home">{t.skip}</a>
    <Header />
    <main><Hero/><About/><Work/><Skills/><Journey/><Contact/></main>
  </>
}

