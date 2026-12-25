import Greeting from '../components/Greeting';
import ProjectCard from '../components/ProjectCard';
import SocialLinks from '../components/SocialLinks';
import TechTile from '../components/TechTile';
import { PROJECTS } from '../data/projects';
import { SKILLS } from '../data/profile';
import headshot from '../assets/headshot.jpg';

export default function Home() {
  return (
    <>
      <section className="hero">
        <img className="hero-avatar" src={headshot} alt="Jonathan Helvey" width="160" height="160" />
        <Greeting />
        <h1 className="hero-name">Jonathan Helvey</h1>
        <p className="hero-role">Software Engineer</p>
        <SocialLinks />
        <div className="hero-actions">
          <a className="button" href="#projects">
            See my work
          </a>
          <a className="button button-ghost" href="/contact/">
            Get in touch
          </a>
        </div>
        <a className="hero-fit-link" href="/fit/">
          Curious how my skills fit your project? Try the AI fit check →
        </a>
      </section>

      <section id="projects" className="section">
        <h2 className="section-title">Projects</h2>
        <div className="projects">
          {PROJECTS.filter((project) => __SHOW_DRAFTS__ || !project.draft).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      <section id="about" className="section">
        <h2 className="section-title">About Me</h2>
        <div className="about reveal">
          <div className="about-text">
            <p>
              Hi, I&apos;m <strong>Jonathan Helvey</strong>, a <strong className="accent">software engineer</strong>. I
              come from a background in the{' '}
              <span className="arts">
                <span>a</span>
                <span>r</span>
                <span>t</span>
                <span>s</span>
              </span>
              , and it still shows: I care a lot about how things look, move and feel on screen. The browser is my
              canvas.
            </p>
            <p>
              By day I&apos;m a software engineer at <strong>NCS</strong>. On my own time I build{' '}
              <a href="https://trendwake.com/">TrendWake</a>, a trading-ideas platform. It&apos;s just me on that one,
              so I do all of it: the front end, the API, the database, payments and keeping it all running.
            </p>
            <p>
              AI is a big part of how I work, and I enjoy it. Coding agents help me plan, build, review and test. I
              treat them like a very fast pair programmer: I set the direction, review every change and own what ships.
              I like building AI into products too. TrendWake uses it to review trades and sum up the market, and you
              can even connect your own AI assistant to your account.
            </p>
            <p>
              Before NCS I spent four years as Lead Full Stack Developer at Upper Limits Midwest, building their Magento
              2 store and making it a lot faster. Before that I was at agnoStack, a startup making an e-commerce plugin
              for Zendesk, and I freelanced around Chicago, building sites for actors and small businesses.
            </p>
            <p>
              I started out teaching myself to code in 2017, then went all in at <strong>Fullstack Academy</strong>.
            </p>
          </div>
        </div>

        <h3 className="subsection-title">Tools I work with</h3>
        <ul className="skills reveal">
          {SKILLS.map((name) => (
            <TechTile key={name} name={name} />
          ))}
        </ul>
      </section>

      <section className="section cta reveal">
        <h2>Have a side project or gig in mind?</h2>
        <div className="hero-actions">
          <a className="button button-large" href="/contact/">
            Get in touch
          </a>
          <a className="button button-large button-ghost" href="/fit/">
            Try the AI fit check
          </a>
        </div>
      </section>
    </>
  );
}
