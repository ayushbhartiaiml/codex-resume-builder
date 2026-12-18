const fields = ['name','role','bio','skills','project1','project1desc','project2','project2desc','email','website'];
const byId = id => document.getElementById(id);
const extraProjects = [];
function safeUrl(value) {
  const trimmed = value.trim();
  if (!trimmed) return '';
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}
function initials(name) { return name.trim().split(/\s+/).filter(Boolean).slice(0,2).map(part => part[0].toUpperCase()).join('') || '✳'; }
function updatePreview() {
  const name = byId('name').value.trim() || 'Your name';
  byId('previewName').innerHTML = `${escapeHtml(name)}<span>.</span>`;
  byId('avatarInitials').textContent = initials(name);
  byId('previewRole').textContent = byId('role').value.trim() || 'Your role or what you do';
  byId('previewBio').textContent = byId('bio').value.trim() || 'A little about you will show up here.';
  const skillWrap = byId('previewSkills'); skillWrap.replaceChildren();
  byId('skills').value.split(',').map(s => s.trim()).filter(Boolean).slice(0,12).forEach(skill => { const chip=document.createElement('span'); chip.className='skill-chip'; chip.textContent=skill; skillWrap.append(chip); });
  const projects = [1,2].map(i => ({name:byId(`project${i}`).value.trim(), desc:byId(`project${i}desc`).value.trim()})).concat(extraProjects.map(p=>({name:p.name.value.trim(),desc:p.desc.value.trim()}))).filter(p=>p.name);
  const list=byId('previewProjects'); list.replaceChildren();
  projects.forEach(project=>{ const item=document.createElement('div'); item.className='work-item'; const title=document.createElement('p'); title.className='work-name'; title.textContent=project.name; const desc=document.createElement('p'); desc.className='work-desc'; desc.textContent=project.desc || 'A project I care about.'; item.append(title,desc); list.append(item); });
  byId('workCount').textContent=String(projects.length).padStart(2,'0');
  const email=byId('email').value.trim(); const emailLink=byId('previewEmail'); emailLink.textContent=email || 'Add your email'; emailLink.href=email?`mailto:${email}`:'#';
  const website=byId('website').value.trim(); const websiteLink=byId('previewWebsite'); websiteLink.textContent=website?`${website.replace(/^https?:\/\//i,'').replace(/\/$/,'')} ↗`:'Add your website'; websiteLink.href=safeUrl(website)||'#';
  byId('previewYear').textContent=new Date().getFullYear();
  document.querySelector('.card-bottomline span:last-child').innerHTML=`© ${new Date().getFullYear()} ${escapeHtml(name.toUpperCase())}`;
  save();
}
function escapeHtml(value) { return value.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function save() { try { const data={}; fields.forEach(id=>data[id]=byId(id).value); data.extra=extraProjects.map(p=>({name:p.name.value,desc:p.desc.value})); localStorage.setItem('folio-profile',JSON.stringify(data)); } catch {} }
function restore() { try { const data=JSON.parse(localStorage.getItem('folio-profile')||'{}'); fields.forEach(id=>{if(typeof data[id]==='string')byId(id).value=data[id]}); (data.extra||[]).forEach(item=>addProject(item.name,item.desc)); } catch {} }
function addProject(name='',desc='') { if(extraProjects.length>=4)return; const idx=extraProjects.length+3; const wrap=document.createElement('div'); wrap.className='extra-project'; const label=document.createElement('label'); label.className='field-label'; label.textContent=`Project ${idx}`; const row=document.createElement('div'); row.className='project-inputs'; const n=document.createElement('input'), d=document.createElement('input'); n.placeholder='Project name'; d.placeholder='One-line description'; n.value=name; d.value=desc; n.setAttribute('aria-label',`Project ${idx} name`);d.setAttribute('aria-label',`Project ${idx} description`);n.maxLength=80;d.maxLength=120;row.append(n,d);wrap.append(label,row);byId('addProject').before(wrap);extraProjects.push({name:n,desc:d});wrap.addEventListener('input',updatePreview);updatePreview(); }
restore(); fields.forEach(id=>byId(id).addEventListener('input',updatePreview)); updatePreview();
byId('themeToggle').addEventListener('click',()=>{const dark=document.documentElement.dataset.theme!=='dark';document.documentElement.dataset.theme=dark?'dark':'light';byId('themeToggle').querySelector('.theme-label').textContent=dark?'Light mode':'Dark mode';byId('themeToggle').querySelector('.theme-icon').textContent=dark?'☼':'◐';byId('themeToggle').setAttribute('aria-label',`Switch to ${dark?'light':'dark'} theme`);try{localStorage.setItem('folio-theme',dark?'dark':'light')}catch{}});
try{if(localStorage.getItem('folio-theme')==='dark')byId('themeToggle').click()}catch{}
byId('printButton').addEventListener('click',()=>window.print());
byId('addProject').addEventListener('click',()=>addProject());
