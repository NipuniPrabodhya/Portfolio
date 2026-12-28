import { useState, useEffect } from 'react';
import {
  FiArrowUpRight,
  FiArrowDown,
  FiGithub,
  FiLinkedin,
  FiMenu,
  FiX,
  FiCode,
  FiCpu,
  FiActivity,
  FiLayers,
  FiDatabase,
  FiSettings
} from 'react-icons/fi';
import {
  projects,
  skillCategories,
  experiences,
  education,
  certifications
} from './data';
import './index.css';
import ProjectSlideshow from './components/ProjectSlideshow';

const github = 'https://github.com/NipuniPrabodhya';
const linkedin = 'https://www.linkedin.com/in/kl-nipuni-prabodhya';
// const projects = [
//   {title:'TransitLK — Public Transport Management Platform',year:'2026',description:'Developed Lost & Found and Authority Officer modules with authentication, role-based authorization, incident management and image-supported community posts.',technologies:['React Native','TypeScript','Node.js','Express','MongoDB'],category:'Software Engineering'},
//   {title:'Industrial Machine Performance & OEE Dashboard',year:'2026',description:'Interactive Power BI dashboard using an Excel dataset to analyse OEE, production efficiency, downtime and defect rates with DAX and Power Query.',technologies:['Power BI','DAX','Power Query','Excel'],category:'Data Analytics',url:github+'/PowerBI_Machine_Performance_Dashboard'},
//   {title:'FindIt — Lost & Found Community App',year:'2026',description:'Mobile community application for lost and found item posts and interaction.',technologies:['React Native','TypeScript','Node.js','MongoDB'],category:'Software Engineering'},
//   {title:'Employee Leave Management System',year:'2026',description:'Low-code application for employee leave requests, manager approvals, withdrawals and status tracking.',technologies:['Power Apps','Power Fx','Excel Online','OneDrive'],category:'Power Platform'},
//   ...originalProjects
// ];
const featured = projects.filter(project => project.featured);
const categories = ['All', ...new Set(projects.map(p=>p.category))];
const links = [['home','Home'],['about','About'],['projects','Projects'],['skills','Stack'],['experience','Experience'],['education','Education'],['contact','Contact']];
const icons = {
  'Software Engineering': FiCode,
  'Embedded Systems & IoT': FiCpu,
  'AI & Machine Learning': FiActivity,
  'Engineering & Design': FiSettings,
  'Data Analytics': FiActivity,
  'Power Platform': FiLayers
};
const skills = [...skillCategories,{category:'Data Analytics & Power Platform',skills:['Power BI','DAX','Power Query','Power Apps','Power Fx']},{category:'Mobile Development',skills:['React Native','TypeScript','Kotlin']}];
const soft = ['Problem Solving','Analytical Thinking','Team Work & Collaboration','Leadership','Time Management','Adaptability','Continuous Learning','Project Coordination & Planning'];

function Section({id,number,title,subtitle,children}) {return <section id={id} className="section"><div className="section-heading"><div><p className="eyebrow">// {number} / {subtitle}</p><h2>{title}</h2></div><span className="section-index">[{number}]</span></div>{children}</section>}
function External({href,children,className='',...rest}){return <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...rest}>{children}</a>}
function ProjectCard({ project, index, featured = false }) {
  const Icon = icons[project.category] || FiCode;

  const fallbackArtwork = (
    <div className="project-art" aria-hidden="true">
      <div className="art-corner top" />
      <Icon />
      <span>{project.category.toUpperCase()}</span>
      <div className="art-corner bottom" />
    </div>
  );

  return (
    <article
      className={'project-card panel' + (featured ? ' featured' : '')}
    >
      <div className="project-meta">
        <span>
          {String(index + 1).padStart(2, '0')} / {project.category}
        </span>
        <span>{project.year}</span>
      </div>

      <ProjectSlideshow
        screenshots={project.screenshots || []}
        title={project.title}
        fallback={fallbackArtwork}
      />

      <h3>{project.title}</h3>

      <p>{project.description}</p>

      <div className="tags">
        {project.technologies.map(technology => (
          <span key={technology}>{technology}</span>
        ))}
      </div>

      {(project.url || project.demoUrl) && (
        <div className="project-actions">
          {project.url && (
            <External
              href={project.url}
              className="project-link"
            >
              <FiGithub />
              Repository
              <FiArrowUpRight />
            </External>
          )}

          {project.demoUrl && (
            <External
              href={project.demoUrl}
              className="project-link"
            >
              Live Demo
              <FiArrowUpRight />
            </External>
          )}
        </div>
      )}
    </article>
  );
}
function App(){
 const [menu,setMenu]=useState(false); const [active,setActive]=useState('home'); const [filter,setFilter]=useState('All'); const [showAll,setShowAll]=useState(false);
 useEffect(()=>{const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)setActive(e.target.id)})},{rootMargin:'-20% 0px -55% 0px'});links.forEach(([id])=>{const el=document.getElementById(id);if(el)observer.observe(el)});return()=>observer.disconnect()},[]);
 const matching=filter==='All'?projects:projects.filter(p=>p.category===filter); const visible=showAll||filter!=='All'?matching:matching.slice(0,6);
 return <><a className="skip" href="#main">Skip to content</a><header className="header"><nav className="nav shell" aria-label="Main navigation"><a href="#home" className="brand" onClick={()=>setMenu(false)}><span>NP<span className="accent">.</span></span><small>NIPUNI PRABODHYA<br/><b>ENGINEERING / IT</b></small></a><button className="menu-toggle" onClick={()=>setMenu(!menu)} aria-expanded={menu} aria-controls="nav-links" aria-label={menu?'Close menu':'Open menu'}>{menu?<FiX/>:<FiMenu/>}</button><div id="nav-links" className={'nav-links '+(menu?'open':'')}>{links.map(([id,label],i)=><a key={id} href={'#'+id} className={active===id?'active':''} aria-current={active===id?'location':undefined} onClick={()=>{setMenu(false);setActive(id)}}>{String(i+1).padStart(2,'0')}_{label}</a>)}</div><External href={github} className="nav-social" aria-label="GitHub"><FiGithub/></External></nav></header>
 <main id="main" className="shell">
 <section id="home" className="hero panel"><div className="hero-copy"><p className="eyebrow">&gt; INITIALIZING_PORTFOLIO<span className="cursor">_</span></p><p className="hero-name">HELLO, I'M NIPUNI PRABODHYA</p><h1>
  Engineering ideas into{' '}
  <em>intelligent solutions.</em>
</h1><p className="intro">Mechanical Engineering graduate with a minor in Mechatronics and an IT undergraduate at SLIIT. Passionate about building practical solutions across automation, embedded systems and software.</p><div className="actions"><a className="btn primary" href="#projects">Explore my work <FiArrowUpRight/></a><a className="btn" href="#contact">Get in touch <FiArrowUpRight/></a></div><div className="socials"><External href={github} aria-label="GitHub"><FiGithub/></External><External href={linkedin} aria-label="LinkedIn"><FiLinkedin/></External><span className="status"><i/> Open to opportunities</span></div></div><div className="hero-visual"><div className="photo-frame"><img src={`${import.meta.env.BASE_URL}profile.png`} alt="Nipuni Prabodhya"/><span className="photo-label">PROFILE / NP_01</span></div><div className="hero-details"><div><span>LOCATION</span><strong>Sri Lanka</strong></div><div><span>DISCIPLINES</span><strong>Engineering & IT</strong></div><div><span>FOCUS</span><strong>Automation · IoT · Software</strong></div></div></div><a className="scroll-link" href="#featured">SCROLL_TO_EXPLORE <FiArrowDown/></a></section>
 <section id="featured" className="section"><div className="section-heading"><div><p className="eyebrow">// SELECTED WORK</p><h2>Featured projects</h2></div><a className="text-link" href="#projects">All projects <FiArrowUpRight/></a></div><div className="project-grid">{featured.map((p,i)=><ProjectCard key={p.title} project={p} index={i} featured/>)}</div></section>
 <div className="stack-strip panel"><div><p className="eyebrow">&gt; SYSTEM / READY</p><span>Hardware meets software.</span></div><div className="stack-items">{['React','Python','Node.js','ESP32','Power BI','PLC','MongoDB'].map(t=><span key={t}>{t}</span>)}</div></div>
 <Section id="about" number="02" title="About me" subtitle="PROFILE"><div className="about-grid"><article className="panel content-card"><p className="eyebrow">WHO_AM_I</p><h3>Engineering mindset. Software innovation.</h3><p>I am a Mechanical Engineering graduate (Mechatronics Minor) and an IT undergraduate at SLIIT. Passionate about embedded systems, IoT, automation, AI/ML, and software development. Eager to explore emerging technologies, continuously expand technical expertise, and contribute innovative solutions to real-world engineering challenges.</p></article><article className="panel content-card"><p className="eyebrow">CORE_STRENGTHS</p><div className="tags strengths">{soft.map(s=><span key={s}>{s}</span>)}</div></article></div></Section>
 <Section id="projects" number="03" title="Project archive" subtitle="PORTFOLIO"><div className="filter-row" aria-label="Filter projects">{categories.map(c=><button key={c} className={filter===c?'selected':''} aria-pressed={filter===c} onClick={()=>{setFilter(c);setShowAll(false)}}>{c}</button>)}</div><p className="result-count" aria-live="polite">{visible.length} / {matching.length} projects</p><div className="project-grid">{visible.map((p,i)=><ProjectCard key={p.title} project={p} index={i}/>)}</div>{filter==='All'&&matching.length>6&&<button className="btn more" onClick={()=>setShowAll(!showAll)}>{showAll?'Show fewer projects':'Show all projects'} <FiArrowDown className={showAll?'rotate':''}/></button>}</Section>
 <Section id="skills" number="04" title="Technical expertise" subtitle="TECH_STACK"><div className="skill-grid">{skills.map((g,i)=>{const Icon=[FiCode,FiActivity,FiLayers,FiDatabase,FiCpu,FiSettings][i%6];return <article key={g.category} className="panel skill-card"><div className="skill-heading"><Icon/><h3>{g.category}</h3></div><div className="tags">{g.skills.map(s=><span key={s}>{s}</span>)}</div></article>})}</div></Section>
 <Section id="experience" number="05" title="Work experience" subtitle="CAREER_PATH"><div className="timeline">{experiences.map(e=><article className="panel content-card timeline-card" key={e.title}><p className="eyebrow">{e.date}</p><h3>{e.title}</h3><p className="company">{e.company}</p><p>{e.summary}</p></article>)}</div></Section>
 <Section id="education" number="06" title="Education & certifications" subtitle="ACADEMIC_RECORD"><div className="education-grid"><article className="panel content-card"><p className="eyebrow">QUALIFICATIONS</p>{education.map(e=><div className="record" key={e.degree}><span>{e.date}</span><h3>{e.degree}</h3><p>{e.institution}</p></div>)}</article><article className="panel content-card"><p className="eyebrow">COURSES & RECOGNITION</p><ul className="cert-list">{certifications.map(c=><li key={c}>{c}</li>)}</ul></article></div></Section>
 <Section id="contact" number="07" title="Let's connect" subtitle="SEND_MESSAGE"><div className="panel contact-panel"><div><p className="eyebrow">&gt; LET'S_BUILD_SOMETHING</p><h2>Ready to build<br/> what <em>matters._</em></h2><p>Open to discussing professional opportunities, projects and collaborations.</p></div><div className="contact-links"><External className="btn primary" href={linkedin}><FiLinkedin/> Connect on LinkedIn <FiArrowUpRight/></External><External className="btn" href={github}><FiGithub/> Explore GitHub <FiArrowUpRight/></External><span className="eyebrow">MALABE, COLOMBO / SRI LANKA</span></div></div></Section>
 </main><footer className="shell footer"><span>NP<span className="accent">.</span> / © {new Date().getFullYear()} Nipuni Prabodhya</span><span className="status"><i/> SYSTEM_ONLINE</span><a href="#home">BACK_TO_TOP ↑</a></footer></>;
}
export default App;
