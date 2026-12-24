import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  CheckCircle2,
  Cloud,
  Code2,
  Github,
  Globe,
  Headphones,
  Linkedin,
  Mail,
  Menu,
  MessageSquare,
  Network,
  Phone,
  Server,
  ShieldCheck,
  Terminal,
  X,
} from "lucide-react";

const skills = [
  {
    title: "Networking",
    icon: Network,
    items: [
      "TCP/IP",
      "IPv4 & Subnetting",
      "LAN / WAN",
      "VLANs",
      "OSPF & Static Routing",
      "NAT",
      "DHCP / DNS",
      "ACLs & Port Security",
      "Wi-Fi (WLAN)",
      "Cisco IOS (2811/2911)",
      "Catalyst 3560",
    ],
  },
  {
    title: "Firewall & Security",
    icon: ShieldCheck,
    items: [
      "FortiGate Firewall",
      "LAN/WAN Interfaces",
      "Firewall Policies",
      "Security Rules",
      "VPN Fundamentals",
      "Traffic Monitoring",
      "SELinux",
      "firewalld",
    ],
  },
  {
    title: "Windows & M365",
    icon: Server,
    items: [
      "Windows Server 2022",
      "Active Directory (AD)",
      "Group Policy (GPO)",
      "RBAC",
      "File Server & Permissions",
      "DNS / DHCP",
      "Microsoft 365",
      "Windows 10/11",
    ],
  },
  {
    title: "VoIP & ELV Systems",
    icon: Phone,
    items: [
      "Yeastar IP PBX",
      "3CX & Asterisk",
      "SIP Trunking",
      "IVR & Call Routing",
      "CCTV / NVR / DVR",
      "ZKTeco BioTime",
      "Biometric Access",
      "SIRA Fundamentals",
    ],
  },
  {
    title: "Linux & Virtualization",
    icon: Terminal,
    items: [
      "RHEL",
      "Ubuntu",
      "Amazon Linux",
      "Users & Permissions",
      "systemctl",
      "Cron Automation",
      "Log Monitoring",
      "VMware Workstation",
      "SAN / NAS / RAID",
    ],
  },
  {
    title: "Cloud & Automation",
    icon: Cloud,
    items: [
      "AWS EC2",
      "S3",
      "IAM",
      "VPC",
      "CloudWatch",
      "Security Groups",
      "Bash",
      "Python",
      "SQL Basics",
      "Git / GitHub",
    ],
  },
  {
    title: "IT Support & Helpdesk",
    icon: Headphones,
    items: [
      "L1 & L2 Support",
      "Desktop Support",
      "AnyDesk & SSH",
      "Root Cause Analysis",
      "Access & Password Mgmt",
      "POS Support",
      "Network Printers",
      "Technical Docs",
    ],
  },
  {
    title: "Tools & Diagnostics",
    icon: Code2,
    items: [
      "Packet Tracer",
      "PuTTY",
      "MobaXterm",
      "ping & traceroute",
      "ipconfig",
      "Cisco show cmds",
      "Structured Cabling",
      "Backup Automation",
    ],
  },
];

const projects = [
  {
    number: "01",
    title: "Enterprise Network Design and Security",
    description:
      "Designed a multi-department network with VLAN segmentation, OSPF routing and NAT. Applied ACLs to control inter-department traffic and verified with ping, traceroute and show commands.",
    stack: ["Cisco Packet Tracer", "OSPF", "VLANs", "NAT", "ACLs"],
  },
  {
    number: "02",
    title: "Hotel Network Implementation (3 Floors)",
    description:
      "Built a three-floor network with DHCP for PCs, laptops, phones and printers and Wi-Fi on each floor. Secured access with SSH on routers and port security on the IT switch, then tested connectivity.",
    stack: ["Cisco Packet Tracer", "DHCP", "SSH", "Wi-Fi", "Port Security"],
  },
  {
    number: "03",
    title: "SOHO Branch Network",
    description:
      "Segmented the branch LAN into three department VLANs and configured DHCP for automatic addressing. Deployed Wi-Fi access points and verified end-to-end connectivity for wired and wireless devices.",
    stack: ["Cisco Packet Tracer", "VLANs", "DHCP", "WLAN"],
  },
  {
    number: "04",
    title: "Departmental Network: Accounts and Delivery",
    description:
      "Planned IP addressing and subnetting, assigning IPs, subnet masks and gateways to every device. Tested connectivity within and between departments and fixed addressing and gateway misconfigurations.",
    stack: ["IP Addressing", "Subnetting", "Troubleshooting"],
  },
  {
    number: "05",
    title: "Linux Server Administration (RHEL)",
    description:
      "Built a RHEL virtual environment and managed users, groups, file permissions and SSH access. Controlled access with firewalld and SELinux, managed services using systemctl, and automated backups with cron-scheduled Bash scripts.",
    stack: ["RHEL", "VMware Workstation", "Bash", "SSH", "SELinux", "firewalld"],
  },
  {
    number: "06",
    title: "AWS Cloud Infrastructure Deployment",
    description:
      "Deployed a Linux EC2 instance inside a VPC with IAM-based access control and S3 storage. Enabled CloudWatch monitoring and restricted SSH access through security groups.",
    stack: ["AWS EC2", "VPC", "IAM", "S3", "CloudWatch"],
  },
];

const experience = [
  {
    period: "AUG 2025 — OCT 2026",
    role: "Junior Network Engineer (Network and IT Support)",
    company: "Soften Technologies · Kochi, Kerala, India",
    points: [
      "Delivered Level 1 and Level 2 IT and network support across 3 office buildings including student labs and office users, resolving incidents promptly to restore service and minimise downtime.",
      "Supported Windows 10/11 endpoints, network printers and peripherals, and handled user account, access, permission, password and SSH login requests, confirming each fix with the user before closing the issue.",
      "Diagnosed faults systematically from physical layer and IP configuration through DHCP, DNS and routing, and documented the root cause and resolution of each issue.",
      "Configured and maintained Cisco 2811 and 2911 routers and Catalyst 3560 switches, including VLANs, DHCP, DNS, NAT and ACLs.",
      "Monitored network devices and links to detect faults early, and escalated complex issues to senior engineers with clear findings for faster resolution.",
      "Administered Linux and AWS environments, covering user accounts, permissions, SSH access and services.",
      "Maintained technical documentation, including network diagrams, IP addressing schemes and configuration records, for quick issue tracing.",
    ],
  },
];

const education = [
  {
    period: "2021 — 2025",
    degree: "B.Tech, Electronics and Communication Engineering",
    institution: "Government Engineering College, Idukki (APJ Abdul Kalam Technological University)",
    details: [
      "CGPA 7.13/10 · First Class.",
      "Degree attested by the Ministry of External Affairs (MEA), India and the UAE Ministry of Foreign Affairs (MOFA).",
    ],
  },
];

const trainings = [
  { grade: "GRADE A", title: "CCNA (Enterprise) Training", provider: "Soften Technologies, Kochi" },
  { grade: "GRADE A", title: "Red Hat Certified Engineer (RHCE) Training", provider: "Soften Technologies, Kochi" },
  { grade: "GRADE A", title: "AWS Solutions Architect Associate Training", provider: "Soften Technologies, Kochi" },
];

const leadershipAndInfo = [
  {
    period: "2023 — 2025",
    title: "Leadership Roles",
    subtitle: "College Organizations",
    points: [
      "Secretary, IEEE Robotics and Automation Society (2023 — 2024)",
      "Vice Secretary, ISTE (2024 — 2025)",
      "Treasurer, OASIS (2023 — 2024)",
    ],
  },
  {
    period: "ADDITIONAL",
    title: "Personal Details",
    subtitle: "Deira, Dubai, UAE",
    points: [
      "Visa Status: In UAE on visit visa, ready for employment visa · Available immediately",
      "Nationality: Indian · Languages: English, Malayalam",
    ],
  },
];

export function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const ids = ["home", "about", "skills", "work", "contact"];
      const current = ids.find((id) => {
        const el = document.getElementById(id);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= 140 && rect.bottom > 140;
      });
      if (current) setActiveSection(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className="site">
      <div className="noise" />
      <div className="grid-bg" />

      <header className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
        <button className="brand" onClick={() => go("home")} aria-label="Go home">
          <span className="brand-mark">H</span>
          <span>HAFEEF<span className="dim">.</span></span>
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {["home", "about", "skills", "work", "contact"].map((id) => (
            <button key={id} className={activeSection === id ? "active" : ""} onClick={() => go(id)}>
              {id}
            </button>
          ))}
        </nav>

        <a className="nav-cta" href="mailto:hafeefparveshmp@gmail.com">
          Let's talk <ArrowUpRight size={15} />
        </a>

        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section id="home" className="hero section">
          <div className="hero-copy reveal">
            <div className="hero-badge-row">
              <span className="status-badge">
                <span className="status-dot" /> Available immediately
              </span>
              <span className="location-pill">Deira, Dubai, UAE · Visit Visa (Employment Ready)</span>
            </div>

            <div className="hero-name-block">
              <div className="hero-salutation">
                <span className="salutation-dash">—</span>
                <span>Hello, I'm</span>
              </div>
              <h1 className="hero-main-title">
                <span className="first-name">HAFEEF</span>
                <span className="last-name">PARVESH M P<span className="period-dot">.</span></span>
              </h1>
              <div className="hero-role-pill">
                <span className="role-bullet">⚡</span>
                <span className="role-text">IT Support · Network · System Engineer</span>
                <span className="role-divider">/</span>
                <span className="role-sub">Cisco · Windows · Linux · AWS</span>
              </div>
            </div>

            <p className="hero-lead">
              IT Infrastructure & Network Engineer with <strong>1+ year of hands-on experience</strong> in enterprise networking, system administration, and end-to-end troubleshooting across Windows, Linux, Cisco, and FortiGate environments — available to join immediately in the UAE.
            </p>

            <div className="hero-actions">
              <button className="button primary" onClick={() => go("work")}>View my work <ArrowDown size={16} /></button>
              <a className="button secondary" href="mailto:hafeefparveshmp@gmail.com">Get in touch <Mail size={16} /></a>
            </div>

            <div className="hero-stats">
              <div className="stat-item">
                <strong>1+ Year</strong>
                <span>IT & Network Support</span>
              </div>
              <div className="stat-divider" />
              <div className="stat-item">
                <strong>CCNA · RHCE · AWS</strong>
                <span>Trained (Grade A)</span>
              </div>
              <div className="stat-divider" />
              <div className="stat-item">
                <strong>B.Tech ECE</strong>
                <span>MOFA Attested · 2021–2025</span>
              </div>
            </div>
          </div>

          <div className="hero-visual reveal">
            <div className="hero-photo-container">
              <div className="hero-photo-glow" />
              
              <div className="photo-identity-badge">
                <span className="verified-dot"><CheckCircle2 size={13} /></span>
                <span>HAFEEF PARVESH M P</span>
                <small>DUBAI, UAE</small>
              </div>

              <div className="hero-photo-frame">
                <img
                  src="/profile.png"
                  alt="Hafeef Parvesh M P - IT Support, Network & System Engineer"
                  className="hero-photo"
                />
                <div className="hero-photo-overlay" />
              </div>

              <div className="terminal-card hero-terminal-card">
                <div className="terminal-top">
                  <span /><span /><span />
                  <small>infra.sh</small>
                </div>
                <div className="terminal-body">
                  <p><b>$</b> systemctl status infrastructure</p>
                  <p className="ok">● network.service — active</p>
                  <p className="ok">● cloud-agent — connected</p>
                  <p className="muted">uptime: 99.9% · 18ms</p>
                </div>
              </div>

              <div className="floating-tag tag-one"><Server size={14} /> Linux</div>
              <div className="floating-tag tag-two"><Cloud size={14} /> AWS</div>
              <div className="floating-tag tag-three"><Network size={14} /> Cisco</div>
            </div>
          </div>
        </section>

        <section id="about" className="section about">
          <div className="section-head">
            <span className="section-number">01</span>
            <h2>About <em>me</em></h2>
          </div>
          <div className="about-grid">
            <div>
              <p className="big-copy">I work at the intersection of <span>networks, systems and IT support.</span></p>
            </div>
            <div className="about-text">
              <p>I'm Hafeef Parvesh M P, an IT Infrastructure Network Engineer based in Deira, Dubai, UAE (on a visit visa, ready for employment visa, and available immediately) with a MOFA-attested B.Tech in Electronics and Communication Engineering.</p>
              <p>I bring strong command of TCP/IP, VLANs, OSPF, NAT, ACLs, FortiGate firewalls, Windows Server 2022, Active Directory, Microsoft 365, Linux (RHEL/Ubuntu), and AWS, complemented by practical training in IP PBX VoIP telephony (Yeastar, 3CX, Asterisk) and ELV systems (CCTV/NVR, SIRA basics, ZKTeco BioTime).</p>
              <div className="facts">
                <div><strong>7.13</strong><span>B.Tech ECE<br />MOFA & MEA Attested</span></div>
                <div><strong>1+</strong><span>Year Experience<br />L1/L2 & Networking</span></div>
                <div><strong>03</strong><span>Grade A Trainings<br />CCNA · RHCE · AWS</span></div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section">
          <div className="section-head">
            <span className="section-number">02</span>
            <h2>Technical <em>stack</em></h2>
          </div>
          <div className="skill-grid">
            {skills.map(({ title, icon: Icon, items }) => (
              <article className="skill-card" key={title}>
                <div className="skill-icon"><Icon size={21} /></div>
                <h3>{title}</h3>
                <div className="chips">{items.map((item) => <span key={item}>{item}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section id="work" className="section work">
          <div className="section-head">
            <span className="section-number">03</span>
            <h2>Selected <em>work</em></h2>
          </div>
          <div className="project-list">
            {projects.map((project) => (
              <article className="project" key={project.number}>
                <span className="project-no">{project.number}</span>
                <div className="project-main">
                  <h3>{project.title} <ArrowUpRight size={20} /></h3>
                  <p>{project.description}</p>
                  <div className="chips">{project.stack.map((x) => <span key={x}>{x}</span>)}</div>
                </div>
              </article>
            ))}
          </div>

          <div className="experience">
            <div className="mini-label">EXPERIENCE</div>
            {experience.map((item) => (
              <article className="experience-row" key={item.role}>
                <span className="period">{item.period}</span>
                <div>
                  <h3>{item.role}</h3>
                  <p className="company">{item.company}</p>
                  <ul>{item.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>

          <div className="experience">
            <div className="mini-label">EDUCATION</div>
            {education.map((edu) => (
              <article className="experience-row" key={edu.degree}>
                <span className="period">{edu.period}</span>
                <div>
                  <h3>{edu.degree}</h3>
                  <p className="company">{edu.institution}</p>
                  <ul>{edu.details.map((d) => <li key={d}>{d}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>

          <div className="experience">
            <div className="mini-label">TRAINING & PROFESSIONAL COURSES</div>
            {trainings.map((t) => (
              <article className="experience-row" key={t.title}>
                <span className="period">{t.grade}</span>
                <div>
                  <h3>{t.title}</h3>
                  <p className="company">{t.provider}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="experience">
            <div className="mini-label">LEADERSHIP & ADDITIONAL</div>
            {leadershipAndInfo.map((info) => (
              <article className="experience-row" key={info.title}>
                <span className="period">{info.period}</span>
                <div>
                  <h3>{info.title}</h3>
                  <p className="company">{info.subtitle}</p>
                  <ul>{info.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="contact section">
          <div className="contact-glow" />
          <span className="section-number">04</span>
          <h2>Let's build something<br /><em>reliable.</em></h2>
          <p>Deira, Dubai, UAE · In UAE on visit visa, ready for employment visa & available immediately.</p>
          <div className="contact-methods">
            <a className="contact-link" href="mailto:hafeefparveshmp@gmail.com">
              <Mail size={20} />
              <span>hafeefparveshmp@gmail.com</span>
              <ArrowUpRight size={18} />
            </a>
            <a className="contact-link" href="tel:+971569521729">
              <Phone size={20} />
              <span>+971 56 952 1729</span>
              <span className="contact-tag">UAE</span>
              <ArrowUpRight size={18} />
            </a>
          </div>
          <div className="socials">
            <a href="https://linkedin.com/in/hafeefparvesh" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
            <a href="https://portfolio-hafeef-baof.vercel.app" target="_blank" rel="noreferrer"><Globe size={17} /> Portfolio</a>
            <a href="https://github.com/" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
            <a href="https://wa.me/971569521729" target="_blank" rel="noreferrer"><MessageSquare size={17} /> WhatsApp</a>
          </div>
        </section>
      </main>

      <footer>
        <span>© 2026 Hafeef Parvesh M P</span>
        <span>IT SUPPORT · NETWORK · SYSTEM</span>
        <span className="back-top" onClick={() => go("home")}><ArrowUp size={15} /> Back to top</span>
      </footer>
    </div>
  );
}