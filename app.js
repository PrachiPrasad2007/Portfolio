const { useState, useEffect, useRef } = React;

const EMAIL = 'prasadbatchprachi@gmail.com';
const GITHUB = 'https://github.com/PrachiPrasad2007';
const LINKEDIN = 'https://linkedin.com/in/prachiprasad2007';

/* ---------- Edit your content here ---------- */
const skills = [
  ['Frontend', ['HTML', 'CSS', 'JavaScript', 'React.js', 'Tailwind CSS']],
  ['Programming', ['C++', 'JavaScript']],
  ['Tools', ['Git', 'GitHub', 'VS Code']],
  ['Currently Exploring', ['Node.js', 'Express.js', 'MongoDB', 'AI Integration']],
];
const projects = [
  { title: 'Tic Tac Toe', icon: '⊗', color: '#164e5b', text: 'An interactive two-player game.', code: GITHUB, demo: 'https://tictactoe-rho-six.vercel.app/' },
  { title: 'Myntra UI Clone', icon: '⌘', color: '#5b2147', text: 'A fashion e-commerce frontend focused on UI design.', code: GITHUB, demo: 'https://myntraclone-azure-ten.vercel.app/' },
  { title: 'Amazon UI Clone', icon: '🛒', color: '#5b4616', text: 'An e-commerce interface focused on layout and product presentation.', code: GITHUB, demo: 'https://amazonuiclone.vercel.app/' },
];
const journey = [
  ['Smart India Hackathon', 'Selected in the Top 50 in the internal round.'],
  ['Jarvis 2.0 Hackathon', 'Collaborated and built under tight time limits.'],
  ['Adobe University Hackathon', 'Built and presented a working prototype.'],
  ['Google Cloud Badges', 'Earned 5 skill badges through hands-on labs.'],
];
const learning = ['Advanced React.js', 'Full Stack Development', 'Backend Development', 'AI Integration', 'Three.js & 3D Web'];
const links = ['About', 'Education', 'Skills', 'Projects', 'Journey', 'Learning', 'Contact'];

const Chips = ({ items }) => (
  <div className="chips">{items.map(i => <span key={i}>{i}</span>)}</div>
);

const Section = ({ id, tag, title, children }) => (
  <section id={id}>
    <div className="tag">{tag}</div>
    <h2>{title}</h2>
    {children}
  </section>
);

function Stars() {
  const ref = useRef();
  useEffect(() => {
    const draw = () => {
      const c = ref.current, x = c.getContext('2d');
      c.width = innerWidth; c.height = innerHeight;
      x.fillStyle = '#ffffff66';
      for (let i = 0; i < 120; i++) x.fillRect(Math.random() * c.width, Math.random() * c.height, 1.5, 1.5);
    };
    draw();
    addEventListener('resize', draw);
    return () => removeEventListener('resize', draw);
  }, []);
  return <canvas id="stars" ref={ref} />;
}

function CursorDot() {
  const [pos, setPos] = useState({ left: -20, top: -20 });
  useEffect(() => {
    const move = e => setPos({ left: e.clientX, top: e.clientY });
    addEventListener('mousemove', move);
    return () => removeEventListener('mousemove', move);
  }, []);
  return <div id="dot" style={pos} />;
}

function Blob() {
  const ref = useRef();
  useEffect(() => {
    if (!window.THREE) return;
    const canvas = ref.current;
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, .1, 100);
    camera.position.z = 7;
    const geo = new THREE.SphereGeometry(1.7, 64, 64);
    const base = geo.attributes.position.array.slice();
    const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x0b3fd6, roughness: .3, metalness: .3 }));
    const light = new THREE.PointLight(0xa78bfa, 1.5);
    light.position.set(3, 3, 4);
    scene.add(mesh, light, new THREE.AmbientLight(0xffffff, .5));
    const rings = [[2.4, 0x67e8f9, 1.35], [2.6, 0xa855f7, 1.8]].map(([r, color, tilt]) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(r, .022, 8, 120), new THREE.MeshBasicMaterial({ color }));
      ring.rotation.x = tilt;
      scene.add(ring);
      return ring;
    });
    let frame;
    const draw = ms => {
      const t = ms / 1000, p = geo.attributes.position;
      const w = canvas.clientWidth, h = canvas.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      for (let i = 0; i < p.count; i++) {
        const [a, b, c] = [base[i * 3], base[i * 3 + 1], base[i * 3 + 2]];
        const s = 1 + .07 * Math.sin(2 * a + t * 1.5) * Math.cos(2 * b + t) + .04 * Math.sin(3 * c + t * 2);
        p.setXYZ(i, a * s, b * s, c * s);
      }
      p.needsUpdate = true;
      geo.computeVertexNormals();
      rings[0].rotation.y = Math.sin(t * .6) * .25;
      rings[1].rotation.y = -Math.sin(t * .5) * .3;
      renderer.render(scene, camera);
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(frame); renderer.dispose(); };
  }, []);
  return <canvas id="blob" ref={ref} />;
}

function ContactForm() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState({ text: '', ok: true });

  async function send(e) {
    e.preventDefault();
    const form = e.target;
    const data = Object.fromEntries(new FormData(form));
    data._subject = 'Portfolio: ' + data.subject;
    setSending(true);
    setStatus({ text: '', ok: true });
    try {
      const res = await fetch('https://formsubmit.co/ajax/' + EMAIL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      const out = await res.json();
      if (!res.ok || String(out.success) !== 'true') throw new Error(out.message);
      form.reset();
      setStatus({ text: '✓ Message sent! I’ll get back to you soon.', ok: true });
    } catch (err) {
      setStatus({ text: 'Message not sent: ' + (err.message || 'please try again.'), ok: false });
    }
    setSending(false);
  }

  return (
    <form onSubmit={send}>
      <input name="name" placeholder="Your name" aria-label="Your name" required />
      <input name="email" type="email" placeholder="Your email" aria-label="Your email" required />
      <input className="full" name="subject" placeholder="Subject" aria-label="Subject" required />
      <textarea className="full" name="message" rows="5" placeholder="Tell me about it…" aria-label="Message" required />
      <input name="_honey" style={{ display: 'none' }} tabIndex="-1" autoComplete="off" />
      <div className="full">
        <button className="btn main" disabled={sending}>{sending ? 'Sending…' : 'Send Message'}</button>
        <p id="status" role="status" style={{ color: status.ok ? '#34d399' : '#f87171' }}>{status.text}</p>
      </div>
    </form>
  );
}

function App() {
  useEffect(() => {
    const seen = new IntersectionObserver(entries => entries.forEach(e => {
      // show when on screen; reset once it is below the screen, so it replays on the way down
      if (e.isIntersecting) e.target.classList.add('show');
      else if (e.boundingClientRect.top > 0) e.target.classList.remove('show');
    }));
    document.querySelectorAll('.reveal').forEach(el => seen.observe(el));
    return () => seen.disconnect();
  }, []);

  return (
    <>
      <Stars />
      <CursorDot />
      <nav>
        <a href="#home" className="logo">PP.</a>
        <ul>{links.map(l => <li key={l}><a href={'#' + l.toLowerCase()}>{l}</a></li>)}</ul>
        <a href="#contact" className="btn main">Hire Me</a>
      </nav>

      <section className="hero" id="home">
        <div>
          <span className="badge">Open to internships & collaborations</span>
          <h1>Hi, I’m <span>Prachi Prasad.</span></h1>
          <div className="sub">Building Digital Experiences Through Code & Creativity.</div>
          <p>I’m an Information Technology engineering student passionate about frontend development, interactive web experiences and exploring AI-powered technologies.</p>
          <a className="btn main" href="#projects">View My Work ↓</a>
        </div>
        <Blob />
      </section>

      <Section id="about" tag="ABOUT ME" title="Turning curiosity into craft.">
        <div className="about">
          <div className="card reveal">
            <div className="code">{'</>'}</div>
            <h3>Prachi Prasad</h3>
            <div className="mini">
              <span>2nd Year IT Engineering</span><span>Aspiring Full Stack Dev</span>
              <span>India</span><span>Always Building</span>
            </div>
          </div>
          <div className="reveal">
            <p>I’m a second-year IT engineering student who enjoys transforming ideas into interactive digital experiences. I’m continuously learning and building projects.</p>
            <p className="muted">From hackathon floors to personal projects, I love the moment an idea turns into something people can click and explore.</p>
            <div className="stats">
              <div><b>4+</b>Projects Built</div><div><b>5</b>GCP Badges</div><div><b>3</b>Hackathons</div>
            </div>
          </div>
        </div>
      </Section>

      <Section id="education" tag="EDUCATION" title="Where I’m learning.">
        <div className="card reveal edu">
          <h3>B.Tech in Information Technology</h3>
          <p>Shree L. R. Tiwari College of Engineering</p>
          <p className="muted">2025 – 2029</p>
        </div>
      </Section>

      <Section id="skills" tag="SKILLS" title="My digital toolkit.">
        <div className="grid">
          {skills.map(([name, items]) => <div className="card reveal" key={name}><h3>{name}</h3><Chips items={items} /></div>)}
        </div>
      </Section>

      <Section id="projects" tag="PROJECTS" title="Things I’ve built & shipped.">
        <div className="grid">
          {projects.map(p => (
            <div className="card proj reveal" key={p.title}>
              <div className="thumb" style={{ '--c': p.color }}>{p.icon}</div>
              <div className="body">
                <h3>{p.title}</h3>
                <p className="muted">{p.text}</p>
                <Chips items={['HTML', 'CSS', 'JavaScript']} />
                <div className="row">
                  <a className="btn" href={p.code} target="_blank">GitHub</a>
                  <a className="btn main" href={p.demo} target="_blank">Live Demo ↗</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="journey" tag="JOURNEY" title="Milestones so far.">
        <div className="timeline">
          {journey.map(([name, text]) => <div className="item card reveal" key={name}><h3>{name}</h3><p>{text}</p></div>)}
        </div>
      </Section>

      <Section id="learning" tag="CURRENTLY LEARNING" title="Leveling up, every day.">
        <div className="grid">
          {learning.map(t => <div className="card reveal" key={t}><h3>{t}</h3></div>)}
        </div>
      </Section>

      <Section id="contact" tag="CONTACT" title="Let’s Build Something Amazing Together.">
        <ContactForm />
        <div className="row links">
          <a className="btn" href={LINKEDIN} target="_blank">LinkedIn</a>
          <a className="btn" href={GITHUB} target="_blank">GitHub</a>
          <a className="btn" href={'mailto:' + EMAIL}>Email me</a>
        </div>
      </Section>
      <footer>© 2026 Prachi Prasad. Designed & built with care.</footer>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);