import React from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowUpRight, ArrowRight, Copy, Check, Folder, FileText, GitBranch, Database, Braces, Mail, Phone, Linkedin, ChevronDown, ChevronRight, HeartPulse, BookOpen, Boxes, RadioTower, FileSpreadsheet, MapPin, ExternalLink, X, Pin } from 'lucide-react'
import './styles.css'
import './accessibility.css'

const projects = [
  { id: 'ccap', file: 'care-coordinator.md', name: 'Care Coordinator Automation Platform', short: 'CCAP', kind: 'CARE COORDINATION / WEB APP', description: 'A coordination platform for referral and patient workflows, compliance, scheduling, documents, communications, and administration.', stack: ['.NET 10', 'C#', 'Blazor', 'ASP.NET Core API', 'MediatR', 'EF Core', 'SQL Server', 'SignalR'], icon: HeartPulse, scope: ['Referral tracking', 'Patient care', 'Compliance', 'Scheduling', 'Document extraction', 'Imports', 'Users & roles', 'Notifications', 'Dashboards'], architecture: ['CCAP.Web Â· Blazor interactive server', 'HTTP + JWT Â· SignalR notifications', 'CCAP.API Â· controllers and policies', 'CCAP.Application Â· MediatR use cases', 'CCAP.Infrastructure Â· EF Core and repositories', 'SQL Server Â· configured file storage'] },
  { id: 'lms', file: 'corporate-lms.md', name: 'Corporate LMS', short: 'LMS', kind: 'LEARNING / WEB PLATFORM', description: 'A customized corporate Learning Management System with course management, user authentication, and role-based access.', stack: ['WordPress', 'LearnPress', 'PHP'], icon: BookOpen, scope: ['Course management', 'User authentication', 'Role-based access'] },
  { id: 'parts', file: 'parts-inventory.md', name: 'Parts Inventory System', short: 'INVENTORY', kind: 'INVENTORY / WEB APP', description: 'A web-based parts inventory system with database integration for business operations.', stack: ['PHP', 'JavaScript', 'PostgreSQL', 'C#'], icon: Boxes, scope: ['Web-based inventory', 'Database integration', 'Business operations'] },
  { id: 'rfid', file: 'rfid-monitoring.md', name: 'RFID Inventory Monitoring', short: 'RFID', kind: 'INVENTORY / DESKTOP APP', description: 'A Windows desktop application for RFID-based inventory monitoring and tracking.', stack: ['C# WinForms', 'PostgreSQL'], icon: RadioTower, scope: ['RFID monitoring', 'Inventory tracking', 'Desktop application'] },
  { id: 'sap', file: 'sap-automation.md', name: 'SAP Automation Tool', short: 'AUTOMATION', kind: 'DATA / BUSINESS AUTOMATION', description: 'A tool for processing and managing large datasets involving SAP and Excel.', stack: ['C#', 'Excel Automation', 'SAP Scripting'], icon: FileSpreadsheet, scope: ['Large dataset processing', 'Excel automation', 'SAP scripting'] },
]

const entities = [
  { name: 'Patient', note: 'Patient aggregate and related workflow data. The current model does not include a dedicated patient-episode entity.' },
  { name: 'Referral', note: 'Referral tracker and intake records.' },
  { name: 'ReferralDraft', note: 'Draft referral records.' },
  { name: 'ComplianceRecord', note: 'Patient compliance tracking.' },
  { name: 'Visit', note: 'Visit data used by the coordination calendar.' },
  { name: 'PatientTask', note: 'Task records used by patient task workflows.' },
  { name: 'ApplicationUser', note: 'Application identity, with API authorization controlled by permissions and policies.' },
  { name: 'PatientAuditLog', note: 'Patient audit history.' },
]

const jobs = [
  { date: 'MAY 2026 - PRESENT', role: 'Full Stack Developer', company: 'AgapeCare Home Health Inc.', head: true },
  { date: 'MAY 2024 - MAY 2026', role: 'Full Stack Developer', company: 'Brother Industries Philippines' },
]

const skills = [
  ['LANGUAGES', 'C# Â· PHP Â· JavaScript Â· SQL Â· Java Â· VB.NET'],
  ['FRAMEWORKS', '.NET Â· ASP.NET Core MVC Â· Blazor Â· Entity Framework Core Â· Bootstrap Â· jQuery Â· AJAX'],
  ['DATABASES', 'Microsoft SQL Server Â· PostgreSQL Â· MySQL Â· SQLite'],
  ['TOOLS', 'Git Â· Sourcetree Â· Postman Â· Visual Studio Â· VS Code Â· Tableau Â· RPA Â· SAP Scripting'],
]

const files = [
  { id: 'readme', name: 'README.md', type: 'markdown' },
  { id: 'career', name: 'career.log', type: 'log' },
  { id: 'data', name: 'ccap-schema.sql', type: 'sql' },
  { id: 'stack', name: 'toolbox.json', type: 'json' },
  { id: 'contact', name: 'contact.md', type: 'markdown' },
]

const fileIcons = { markdown: FileText, log: GitBranch, sql: Database, json: Braces, contact: Mail, ccap: HeartPulse, lms: BookOpen, parts: Boxes, rfid: RadioTower, sap: FileSpreadsheet }

function FileIcon({ type, size = 12 }) {
  const Icon = fileIcons[type] || FileText
  return <Icon size={size} strokeWidth={1.8} aria-hidden="true" />
}

function ModeToggle({ enabled, onChange }) {
  return <button type="button" className={`mode-toggle ${enabled ? 'mode-toggle-on' : ''}`} aria-pressed={enabled} aria-label={`Developer mode ${enabled ? 'on' : 'off'}`} onClick={onChange}><span>DEV</span><i aria-hidden="true"><b/></i></button>
}

export function App() {
  const [devMode, setDevMode] = React.useState(() => window.localStorage.getItem('portfolio-dev-mode') === 'true')
  const [activeTab, setActiveTab] = React.useState('readme')
  const [openTabs, setOpenTabs] = React.useState(['readme'])
  const [activeEntity, setActiveEntity] = React.useState(entities[0])
  const [workspaceExpanded, setWorkspaceExpanded] = React.useState(true)
  const [projectsExpanded, setProjectsExpanded] = React.useState(true)
  const [outlineExpanded, setOutlineExpanded] = React.useState(true)
  const [profileExpanded, setProfileExpanded] = React.useState(true)
  const [sidebarOpen, setSidebarOpen] = React.useState(false)
  const [copied, setCopied] = React.useState(false)
  const email = 'pauloguevarra10@gmail.com'

  const activeProject = projects.find(project => activeTab === `project:${project.id}`) || projects[0]
  const activeFile = activeTab.startsWith('project:') ? 'project' : activeTab
  const activeName = activeTab === 'welcome' ? 'Welcome' : activeFile === 'project' ? activeProject.file : files.find(file => file.id === activeFile)?.name
  const activateTab = id => {
    setOpenTabs(current => {
      const ordered = ['readme', ...current.filter(tab => tab !== 'readme')]
      return ordered.includes(id) ? ordered : [...ordered, id]
    })
    setActiveTab(id)
    setSidebarOpen(false)
  }
  const openProject = project => activateTab(`project:${project.id}`)
  const openFile = id => activateTab(id)
  const closeTab = (event, id) => {
    event.stopPropagation()
    if (id === 'readme') return
    const index = openTabs.indexOf(id)
    const remaining = openTabs.filter(tab => tab !== id)
    setOpenTabs(remaining)
    if (activeTab === id) setActiveTab(remaining[Math.max(0, index - 1)] || 'welcome')
  }
  const tabInfo = id => {
    const project = projects.find(item => id === `project:${item.id}`)
    if (project) return { id, name: project.file, type: project.id }
    const file = files.find(item => item.id === id)
    return { id, name: file?.name || id, type: file?.id === 'contact' ? 'contact' : file?.type || 'markdown' }
  }
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(email); setCopied(true); setTimeout(() => setCopied(false), 1800) }
    catch { window.location.href = `mailto:${email}` }
  }

  const toggleDevMode = () => setDevMode(current => {
    const next = !current
    window.localStorage.setItem('portfolio-dev-mode', String(next))
    return next
  })

  if (!devMode) return <SimplePortfolio email={email} copied={copied} onCopy={copyEmail} devMode={devMode} onToggleDev={toggleDevMode} onOpenProject={project => { setDevMode(true); window.localStorage.setItem('portfolio-dev-mode', 'true'); openProject(project) }}/>

  return <div className="portfolio-shell">
    <header className="ide-topbar">
      <div className="window-controls" aria-hidden="true"><i/><i/><i/></div>
      <button className="mobile-explorer-toggle" onClick={() => setSidebarOpen(!sidebarOpen)} aria-label="Toggle file explorer"><Folder size={16}/></button>
      <div className="window-title"><span>PG</span> paulo-guevarra <b>/</b> portfolio</div>
      <div className="topbar-actions"><ModeToggle enabled={devMode} onChange={toggleDevMode}/><a className="topbar-mail" href={`mailto:${email}`}>CONTACT <ArrowUpRight size={13}/></a></div>
    </header>

    <div className="workbench">
      <nav className="activity-rail" aria-label="Portfolio views">
        <button className={activeFile === 'readme' ? 'rail-button active' : 'rail-button'} onClick={() => openFile('readme')} aria-label="Overview"><FileText size={19}/></button>
        <button className={activeFile === 'career' ? 'rail-button active' : 'rail-button'} onClick={() => openFile('career')} aria-label="Career history"><GitBranch size={19}/></button>
        <button className={activeFile === 'data' ? 'rail-button active' : 'rail-button'} onClick={() => openFile('data')} aria-label="CCAP data explorer"><Database size={19}/></button>
        <button className={activeFile === 'stack' ? 'rail-button active' : 'rail-button'} onClick={() => openFile('stack')} aria-label="Technology stack"><Braces size={19}/></button>
        <button className={activeFile === 'contact' ? 'rail-button active' : 'rail-button'} onClick={() => openFile('contact')} aria-label="Contact"><Mail size={19}/></button>
        <span className="rail-spacer"/><span className="rail-location" title="Sto. Tomas City, Batangas">PH</span>
      </nav>

      <aside className={`explorer ${sidebarOpen ? 'explorer-open' : ''}`}>
        <div className="explorer-head"><span>EXPLORER</span><span>...</span></div>
        <button className="workspace-label" aria-expanded={workspaceExpanded} aria-controls="portfolio-tree" onClick={() => setWorkspaceExpanded(!workspaceExpanded)}>{workspaceExpanded ? <ChevronDown size={13}/> : <ChevronRight size={13}/>} PAULO-PORTFOLIO</button>
        {workspaceExpanded && <div className="file-tree" id="portfolio-tree">
          <button className={activeFile === 'readme' ? 'tree-file selected' : 'tree-file'} onClick={() => openFile('readme')}><span className="file-icon md"><FileIcon type="markdown"/></span>README.md</button>
          <button className="tree-folder" aria-expanded={projectsExpanded} aria-controls="project-tree" onClick={() => setProjectsExpanded(!projectsExpanded)}>{projectsExpanded ? <ChevronDown size={13}/> : <ChevronRight size={13}/>}<Folder size={14}/> projects</button>
          {projectsExpanded && <div className="project-tree" id="project-tree">{projects.map(project => <button className={activeFile === 'project' && activeProject.id === project.id ? 'tree-file project-file selected' : 'tree-file project-file'} key={project.id} onClick={() => openProject(project)}><span className={`file-icon ${project.id}`}><FileIcon type={project.id}/></span>{project.file}</button>)}</div>}
          {files.slice(1).map(file => <button className={activeFile === file.id ? 'tree-file selected' : 'tree-file'} key={file.id} onClick={() => openFile(file.id)}><span className={`file-icon ${file.id === 'contact' ? 'contact' : file.type}`}><FileIcon type={file.id === 'contact' ? 'contact' : file.type}/></span>{file.name}</button>)}
        </div>}
        <div className="explorer-bottom"><span className="tiny-status"/> PORTFOLIO CONTENT<br/><span>BASED ON RESUME + PROJECT README</span></div>
      </aside>

      <main className="editor-area">
        <div className="editor-tabs" role="tablist" aria-label="Open portfolio files">{openTabs.map(id => { const info = tabInfo(id); return <div className={activeTab === id ? 'tab-unit tab-unit-active' : 'tab-unit'} key={id}><button type="button" role="tab" aria-selected={activeTab === id} className="open-tab" onClick={() => setActiveTab(id)}><span className={`file-icon ${info.type}`}><FileIcon type={info.type}/></span><span className="tab-name">{info.name}</span></button>{id === 'readme' ? <span className="tab-pinned" title="Pinned tab"><Pin size={12}/></span> : <button type="button" className="tab-close" aria-label={`Close ${info.name}`} title={`Close ${info.name}`} onClick={event => closeTab(event,id)}><X size={13}/></button>}</div>})}<div className="tab-fill"/></div>
        <div className="breadcrumbs"><span>portfolio</span><ChevronRight size={12}/><span>{activeFile === 'project' ? 'projects' : activeFile === 'welcome' ? 'start' : 'src'}</span><ChevronRight size={12}/><b>{activeName}</b></div>
        <div className="editor-scroll" key={activeTab}>
          {activeFile === 'welcome' && <WelcomeView onOpenFile={openFile}/>}
          {activeFile === 'readme' && <ReadmeView onOpenProject={() => openProject(projects[0])} onOpenCareer={() => openFile('career')}/>}
          {activeFile === 'project' && <ProjectView project={activeProject}/>}
          {activeFile === 'career' && <CareerView/>}
          {activeFile === 'data' && <DataView activeEntity={activeEntity} setActiveEntity={setActiveEntity}/>}
          {activeFile === 'stack' && <StackView/>}
          {activeFile === 'contact' && <ContactView email={email} copied={copied} onCopy={copyEmail}/>}
        </div>
      </main>

      <aside className="inspector">
        <button type="button" className="inspector-title" aria-expanded={outlineExpanded} aria-controls="inspector-outline" onClick={() => setOutlineExpanded(!outlineExpanded)}><span>OUTLINE</span>{outlineExpanded ? <ChevronDown size={13}/> : <ChevronRight size={13}/>}</button>
        <div className="outline-list" id="inspector-outline" hidden={!outlineExpanded}><span className="outline-item outline-active"><i/> {activeFile === 'project' ? activeProject.name : activeName}</span>{(activeFile === 'project' ? activeProject.scope.slice(0,5) : activeFile === 'career' ? ['AgapeCare Home Health Inc.', 'Brother Industries Philippines'] : activeFile === 'data' ? ['CCAP.Domain', 'Patient', 'Referral', 'PatientTask'] : activeFile === 'stack' ? skills.map(item => item[0]) : activeFile === 'contact' ? ['Email', 'Phone', 'Location'] : activeFile === 'welcome' ? ['Open a portfolio file', 'Browse projects'] : ['About', 'Selected work', 'Two years experience']).map(item => <span className="outline-item" key={item}><i/> {item}</span>)}</div>
        <div className="inspector-divider"/><button type="button" className="inspector-title" aria-expanded={profileExpanded} aria-controls="inspector-profile" onClick={() => setProfileExpanded(!profileExpanded)}><span>PROFILE</span>{profileExpanded ? <ChevronDown size={13}/> : <ChevronRight size={13}/>}</button>
        <div id="inspector-profile" hidden={!profileExpanded}><div className="profile-mini"><div className="avatar">PG<span>.</span></div><strong>Paulo Guevarra</strong><span>Full Stack Developer</span></div><div className="profile-contacts"><a href={`mailto:${email}`}><Mail size={13}/><span>{email}</span></a><a href="tel:+639285662603"><Phone size={13}/><span>+63 928 566 2603</span></a><a href="https://www.linkedin.com/in/paulo-guevarra-173a27290" target="_blank" rel="noopener noreferrer"><Linkedin size={13}/><span>LinkedIn profile</span><ExternalLink size={11}/></a><div><MapPin size={13}/><span>Sto. Tomas City, Batangas</span></div></div></div>
      </aside>
    </div>

    <footer className="statusbar"><div><span className="status-branch"><GitBranch size={12}/> portfolio</span><span>WORKSPACE</span></div><div><span>FULL STACK DEVELOPER</span><span>STO. TOMAS CITY, BATANGAS</span><span>Â© 2026 PAULO GUEVARRA</span></div></footer>
  </div>
}

function SimplePortfolio({ email, copied, onCopy, onToggleDev, onOpenProject }) {
  return <div className="simple-shell" id="home">
    <header className="simple-header"><a className="simple-brand" href="#home">Paulo Guevarra<span>.</span></a><nav aria-label="Main navigation"><a href="#projects">Projects</a><a href="#experience">Experience</a><a href="#about">About</a><a href="#contact">Contact</a></nav><ModeToggle enabled={false} onChange={onToggleDev}/></header>
    <main className="simple-main">
      <section className="simple-hero"><p className="simple-eyebrow"><i/> FULL STACK DEVELOPER <span>·</span> BATANGAS, PHILIPPINES</p><h1>Building software<br/>that helps work <em>flow.</em></h1><p className="simple-hero-copy">I develop web and desktop applications, APIs, and automation tools for healthcare, learning, and business operations.</p><div className="simple-hero-actions"><a className="simple-primary" href="#projects">Explore my work <ArrowRight size={16}/></a><a className="simple-secondary" href={`mailto:${email}`}>Get in touch <ArrowUpRight size={15}/></a></div><div className="simple-hero-meta"><span>2+ YEARS EXPERIENCE</span><span>C# · .NET · SQL · JAVASCRIPT</span></div></section>
      <section className="simple-section" id="projects"><div className="simple-section-heading"><div><p>SELECTED WORK</p><h2>Projects</h2></div><span>01 — 05</span></div><div className="simple-project-grid">{projects.map((project,index) => { const Icon = project.icon; return <article className="simple-project-card" key={project.id}><div className="simple-project-top"><span className={`simple-project-icon ${project.id}`}><Icon size={19} strokeWidth={1.7}/></span><span>0{index+1}</span></div><p className="simple-project-kind">{project.kind}</p><h3>{project.name}</h3><p className="simple-project-description">{project.description}</p><div className="simple-project-tags">{project.stack.slice(0,4).map(tag => <span key={tag}>{tag}</span>)}</div><button type="button" onClick={() => onOpenProject(project)}>Project details <ArrowUpRight size={14}/></button></article>})}</div></section>
      <section className="simple-section" id="experience"><div className="simple-section-heading"><div><p>CAREER</p><h2>Experience</h2></div><span>02 ROLES</span></div><div className="simple-experience-list">{jobs.map(job => <article className="simple-experience-item" key={job.company}><span className="simple-experience-dot"/><div><p>{job.date}</p><h3>{job.role}</h3><span>{job.company}</span></div><span className="simple-current-label">{job.head ? 'CURRENT' : 'PREVIOUS'}</span></article>)}</div></section>
      <section className="simple-about-grid" id="about"><div><p className="simple-eyebrow">A LITTLE ABOUT ME</p><h2>Practical software,<br/>made with care.</h2></div><div><p>I’m a full stack developer based in Sto. Tomas City, Batangas. I work across the software lifecycle, from shaping application features and APIs to connecting databases and supporting the people who use the finished tools.</p><p>I hold a Bachelor of Science in Information Technology from Batangas State University – JPLPC Malvar.</p><div className="simple-skills">{['C#', '.NET', 'Blazor', 'ASP.NET Core', 'SQL Server', 'PostgreSQL', 'PHP', 'JavaScript', 'Git', 'SAP automation'].map(skill => <span key={skill}>{skill}</span>)}</div></div></section>
      <section className="simple-contact" id="contact"><div><p className="simple-eyebrow">HAVE A PROJECT OR ROLE IN MIND?</p><h2>Let’s talk.</h2></div><div className="simple-contact-links"><a href={`mailto:${email}`}><Mail size={16}/>{email}<ArrowUpRight size={14}/></a><a href="tel:+639285662603"><Phone size={16}/>+63 928 566 2603</a><a href="https://www.linkedin.com/in/paulo-guevarra-173a27290" target="_blank" rel="noopener noreferrer"><Linkedin size={16}/>LinkedIn profile<ArrowUpRight size={14}/></a><button type="button" onClick={onCopy}>{copied ? <Check size={16}/> : <Copy size={16}/>} {copied ? 'Email copied' : 'Copy email'}</button></div></section>
    </main>
    <footer className="simple-footer"><span>PAULO GUEVARRA · FULL STACK DEVELOPER</span><a href="#home">Back to top ↑</a></footer>
  </div>
}

function WelcomeView({ onOpenFile }) {
  return <article className="view welcome-view"><div className="readme-overline"><span>PORTFOLIO WORKSPACE</span><span>NO OPEN FILES</span></div><p className="mini-label">START HERE</p><h1>Workspace is clear<span>.</span></h1><p className="readme-copy">Open a file from the explorer, or jump directly into one of these views.</p><div className="welcome-actions"><button onClick={() => onOpenFile('readme')}><FileText size={15}/> README.md <ArrowUpRight size={13}/></button><button onClick={() => onOpenFile('career')}><GitBranch size={15}/> career.log <ArrowUpRight size={13}/></button><button onClick={() => onOpenFile('data')}><Database size={15}/> ccap-schema.sql <ArrowUpRight size={13}/></button></div></article>
}

function ReadmeView({ onOpenProject, onOpenCareer }) {
  return <article className="view readme-view"><div className="readme-overline"><span>README.md</span><span>01 / PROFILE</span></div><p className="md-hash">#</p><h1>Paulo Guevarra<span>.</span></h1><p className="readme-role">Full Stack Developer <i>Â·</i> Sto. Tomas City, Batangas</p><div className="readme-rule"/><p className="readme-lead">I build web and desktop software for the busy, connected work behind healthcare, learning, and operations.</p><p className="readme-copy">Two years developing enterprise applications across APIs, databases, system integrations, and the full software development lifecycle. I care about maintainable code and tools that help people get through real work with less friction.</p>
    <div className="readme-actions"><button onClick={onOpenProject}><span>OPEN FEATURED PROJECT</span><ArrowUpRight size={15}/></button><button onClick={onOpenCareer}><span>VIEW CAREER LOG</span><GitBranch size={15}/></button></div>
    <div className="readme-lower"><div className="readme-stat"><span className="mini-label">CURRENT ROLE</span><strong>Full Stack Developer</strong><span>AgapeCare Home Health Inc. Â· May 2026â€”present</span></div><div className="readme-stat"><span className="mini-label">FOCUS AREAS</span><strong>Applications / APIs / Automation</strong><span>C# Â· .NET Â· PHP Â· JavaScript Â· SQL</span></div></div>
    <div className="readme-callout"><span className="callout-mark">i</span><p>Selected work, technical notes, and career history are available in the explorer. CCAP technical details are based on its project README.</p></div>
  </article>
}

function ProjectView({ project }) {
  const Icon = project.icon
  return <article className="view project-view"><div className="view-meta"><span>PROJECT NOTE / {project.id.toUpperCase()}</span><span>{project.kind}</span></div><div className="project-title-row"><div><p className="mini-label">WORK / {project.short}</p><h1>{project.name}<span>.</span></h1></div><div className={`project-glyph ${project.id}`}><Icon size={25}/></div></div><p className="project-description">{project.description}</p>
    {project.id === 'ccap' ? <><div className="project-section-head"><span>01</span><h2>Architecture map</h2><span className="source-note">FROM PROJECT README</span></div><div className="architecture-list">{project.architecture.map((line,index) => <div className="architecture-line" key={line}><span>{String(index+1).padStart(2,'0')}</span><i>{index < project.architecture.length-1 ? '│' : '└'}</i><b>{line.split(' Â· ')[0]}</b><small>{line.includes(' Â· ') ? line.substring(line.indexOf(' Â· ')+3) : ''}</small></div>)}</div><div className="project-caveat"><span>!</span><p>CCAP is a coordination tool, not a clinical EMR or the source of clinical visit documentation.</p></div><div className="project-section-head"><span>02</span><h2>Feature areas</h2><span className="source-note">NOT A SEQUENCE</span></div></> : <div className="project-section-head"><span>01</span><h2>Scope notes</h2><span className="source-note">PROJECT SUMMARY</span></div>}
    <div className="scope-list">{project.scope.map((item,index) => <div className="scope-item" key={item}><span>{String(index+1).padStart(2,'0')}</span><strong>{item}</strong><ArrowUpRight size={13}/></div>)}</div>
    <div className="tech-section"><span className="mini-label">TECHNOLOGIES</span><div className="tech-tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div></div>
  </article>
}

function CareerView() {
  return <article className="view career-view"><div className="readme-overline"><span>career.log</span><span>02 / HISTORY</span></div><p className="mini-label">$ git log --career</p><h1>Work history<span>.</span></h1><p className="career-intro">Two roles, with the latest first. A Git-inspired view of my work history.</p><div className="git-timeline">{jobs.map((job,index) => <div className="timeline-row" key={job.company}><div className={`timeline-rail ${job.head ? 'timeline-current' : ''}`}><i/></div><div className="timeline-content"><div><span className={job.head ? 'current-pill' : 'past-pill'}>{job.head ? 'CURRENT' : 'PREVIOUS'}</span><time>{job.date}</time></div><h2>{job.role}</h2><p>{job.company}</p></div><span className="timeline-index">0{index+1}</span></div>)}</div><div className="career-note"><ArrowRight size={12} aria-hidden="true"/> Project dates are not listed in the resume, so projects are shown separately in the explorer.</div></article>
}

function DataView({ activeEntity, setActiveEntity }) {
  const [databaseOpen, setDatabaseOpen] = React.useState(true)
  const [entitiesOpen, setEntitiesOpen] = React.useState(true)
  return <article className="view data-view"><div className="readme-overline"><span>ccap-schema.sql</span><span>03 / ENTITY EXPLORER</span></div><p className="mini-label">CCAP / DOMAIN MODEL</p><h1>Object explorer<span>.</span></h1><p className="data-intro">Select an entity to see a short note from the CCAP project documentation.</p><div className="schema-layout"><div className="schema-tree"><button type="button" className="schema-root" aria-expanded={databaseOpen} aria-controls="ccap-domain-tree" onClick={() => setDatabaseOpen(!databaseOpen)}>{databaseOpen ? <ChevronDown size={13}/> : <ChevronRight size={13}/>}<Database size={14}/> CCAP.Domain</button><div id="ccap-domain-tree" hidden={!databaseOpen}><button type="button" className="schema-folder" aria-expanded={entitiesOpen} aria-controls="ccap-entity-list" onClick={() => setEntitiesOpen(!entitiesOpen)}>{entitiesOpen ? <ChevronDown size={12}/> : <ChevronRight size={12}/>} Entities</button><div id="ccap-entity-list" hidden={!entitiesOpen}>{entities.map(entity => <button className={entity.name === activeEntity.name ? 'schema-entity chosen' : 'schema-entity'} key={entity.name} onClick={() => setActiveEntity(entity)}><span><FileText size={11} aria-hidden="true"/></span>{entity.name}</button>)}</div></div></div><div className="schema-details"><span className="mini-label">ENTITY / {activeEntity.name.toUpperCase()}</span><h2>{activeEntity.name}</h2><div className="schema-divider"/><p>{activeEntity.note}</p><div className="schema-warning"><span>MODEL NOTE</span><p>The current model is the source of truth for persisted fields and relationships.</p></div></div></div><p className="source-note data-source">ENTITY NAMES AND MODEL CAVEATS FROM CCAP README</p></article>
}

function StackView() {
  return <article className="view stack-view"><div className="readme-overline"><span>toolbox.json</span><span>04 / SKILLS</span></div><p className="mini-label">DEVELOPMENT TOOLCHAIN</p><h1>Tools I use<span>.</span></h1><p className="stack-intro">A practical toolkit used across web apps, desktop software, data, and automation.</p><div className="json-skills">{skills.map(([label, values],index) => <div className="json-row" key={label}><span className="json-number">{String(index+1).padStart(2,'0')}</span><span className="json-key">"{label.toLowerCase()}"</span><span className="json-colon">:</span><span className="json-value">{values}</span></div>)}</div><div className="education-panel"><div><span className="mini-label">EDUCATION / 2019â€”2023</span><strong>Bachelor of Science in Information Technology</strong><span>Batangas State University â€” JPLPC Malvar</span></div><div><span className="mini-label">EARLIER STUDY / 2017â€”2019</span><strong>ICT Major in Programming</strong><span>AMA Computer College, Lipa City</span></div></div><div className="cert-panel"><span className="mini-label">CERTIFICATES</span><p>Fundamentals of .NET Core and ASP.NET MVC <i>/</i> Java Fundamentals <i>/</i> Java Foundation</p></div></article>
}

function ContactView({ email, copied, onCopy }) {
  return <article className="view contact-view"><div className="readme-overline"><span>contact.md</span><span>05 / SAY HELLO</span></div><p className="mini-label">$ open a conversation</p><h1>Letâ€™s talk<span>.</span></h1><p className="contact-copy">Have a project, a role, or a useful problem to solve? Iâ€™d be glad to hear about it.</p><a className="contact-email" href={`mailto:${email}`}>{email}<ArrowUpRight size={16}/></a><button className="copy-contact" onClick={onCopy}>{copied ? <Check size={14}/> : <Copy size={14}/>} {copied ? 'COPIED' : 'COPY EMAIL'}</button><a className="contact-phone" href="tel:+639285662603"><Phone size={15}/> +63 928 566 2603</a><a className="contact-linkedin" href="https://www.linkedin.com/in/paulo-guevarra-173a27290" target="_blank" rel="noopener noreferrer"><Linkedin size={15}/> LinkedIn profile <ExternalLink size={13}/></a><div className="contact-place"><MapPin size={15}/> Sto. Tomas City, Batangas, Philippines</div></article>
}

if (typeof document !== 'undefined') {
  const rootElement = document.getElementById('root')
  if (rootElement) createRoot(rootElement).render(<React.StrictMode><App/></React.StrictMode>)
}
