const pageData = {
  index: {
    active: 'index.html',
    eyebrow: 'YC-style structure',
    title: 'Mushee CampaignOS rebuilt to feel fundable, polished, and premium.',
    description: 'White and pink, heavier rhythm, more landing surfaces, stronger bars, richer dashboards, and a live-looking main app room with more than 20 working demo cards.',
    stats: [['Active campaigns','128'],['Verified partners','34'],['Reward actions today','18.4K'],['Charity routed','$148K']],
    body: 'brand',
    demoTitle: '24 working demo surfaces',
    demoCopy: 'More depth, more motion, more product realism.'
  },
  brand: {
    active: 'brand.html',
    eyebrow: 'Narrative surface',
    title: 'A stronger company story with a more capital-grade landing experience.',
    description: 'This page is designed to feel like a real company surface, not a quick grant mockup. It carries more trust, cleaner hierarchy, and more premium visual control.',
    stats: [['Brand polish','96%'],['Story clarity','91%'],['Product trust','94%'],['Reviewer fit','89%']],
    body: 'brand',
    demoTitle: 'Brand-facing product modules',
    demoCopy: 'Design depth and narrative depth now move together.'
  },
  'go-green': {
    active: 'go-green.html',
    eyebrow: 'Go green experience',
    title: 'Turn sustainable action into a beautiful habit loop.',
    description: 'Mission walls, reward energy, community proof, and premium cards help this page feel like a consumer product people would open every day.',
    stats: [['Live missions','56'],['Green streaks','9.4K'],['Community reach','140K'],['Proof completions','82%']],
    body: 'green',
    demoTitle: 'Go green action surfaces',
    demoCopy: 'Every demo card adds more product realism to the sustainability flow.'
  },
  charity: {
    active: 'charity.html',
    eyebrow: 'Public-good layer',
    title: 'Make charity part of the product, not a side note.',
    description: 'This page lets campaigns route a share of value toward NGOs and community outcomes while still looking like polished product software.',
    stats: [['NGO partners','12'],['Funds routed','$148K'],['Impact programs','26'],['Sponsor match','88%']],
    body: 'charity',
    demoTitle: 'Charity-linked product modules',
    demoCopy: 'Funding and public-good flows are visible, interactive, and easier to pitch.'
  },
  operator: {
    active: 'operator.html',
    eyebrow: 'Admin command',
    title: 'A founder dashboard with more weight, more control, and better bars.',
    description: 'This section is built to feel like serious operating software with launch control, treasury visibility, partner health, proof quality, and deployment readiness.',
    stats: [['Treasury live','$1.24M'],['Launch logs','48'],['Proof health','89%'],['Partner status','91%']],
    body: 'operator',
    demoTitle: 'Operator command modules',
    demoCopy: 'The product now looks deeper on the admin side, not just the front-end story.'
  },
  mainnet: {
    active: 'mainnet.html',
    eyebrow: 'Connected product room',
    title: 'A live-looking main app room with access, actions, and product doors.',
    description: 'Wallet state, mission entry, proof flows, and sponsor actions are all surfaced here so the project feels deeper than a landing page.',
    stats: [['Wallet sessions','4.6K'],['Mission entries','18.4K'],['Proof actions','7.3K'],['Launch readiness','88%']],
    body: 'mainnet',
    demoTitle: 'Mainnet-facing product modules',
    demoCopy: 'These modules add more hands-on product feel across the live access room.'
  },
  submitted: {
    active: 'submitted.html',
    eyebrow: 'Reviewer room',
    title: 'A cleaner, richer, more believable build to submit.',
    description: 'This last layer frames the whole product for review: stronger design, better operator depth, more landing surfaces, and a clearer path into the main app.',
    stats: [['Submission status','Ready'],['Landing surfaces','6'],['Working demos','24'],['Review flow','Clean']],
    body: 'submitted',
    demoTitle: 'Submission-ready demo wall',
    demoCopy: 'Everything is now grouped into something easier to pitch and easier to review.'
  }
};

const nav = [
  ['index.html', 'Overview'],
  ['brand.html', 'Brand Story'],
  ['go-green.html', 'Go Green'],
  ['charity.html', 'Charity'],
  ['operator.html', 'Operator'],
  ['mainnet.html', 'Mainnet'],
  ['submitted.html', 'Submitted']
];

const progress = [['Premium UI score',96],['Mainnet readiness',88],['Growth instrumentation',93],['Partner verification',91],['Charity routing',84]];
const modules = ['Mission Composer','Proof Studio','Charity Splitter','Campus Missions','Merchant QR','Treasury Balance','Impact Scoring','Partner KYC','Mainnet Relay','Live Leaderboard','Submission Desk','Smart Budget','Sponsor Rooms','Volunteer Proof','Receipt Scan','Identity Gate','Geo Rollout','Operator Alerts','Carbon Meter','Adoption Funnel','Performance Wall','NGO Board','Storefront Connect','Launch Capsule'];

function heroTemplate(page){
  return `
    <section class="hero">
      <div class="card pad-lg tint">
        <div class="eyebrow">✦ ${page.eyebrow}</div>
        <h1>${page.title}</h1>
        <p class="lead">${page.description}</p>
        <div class="actions-row" style="margin-top:22px">
          <a href="#demo-grid" class="btn">Open live experience</a>
          <a href="submitted.html" class="btn-secondary">View submission room</a>
        </div>
        <div class="stats-grid">
          ${page.stats.map(([k,v])=>`<div class="stat-pill"><span>${k}</span><strong>${v}</strong></div>`).join('')}
        </div>
      </div>
      <div class="card pad-lg">
        <div class="eyebrow">✦ Performance wall</div>
        <div class="section-title">Premium product confidence</div>
        <p class="section-copy">This rebuild adds better surfaces, better bars, more believable admin depth, and a cleaner path into the live-looking main app.</p>
        <div style="margin-top:24px">
          ${progress.map(([label,val])=>`<div class="progress-block"><div class="progress-meta"><span>${label}</span><strong>${val}%</strong></div><div class="progress-track"><div class="progress-fill" style="width:${val}%"></div></div></div>`).join('')}
        </div>
      </div>
    </section>`;
}

function demoGridTemplate(page){
  return `
    <section class="section" id="demo-grid">
      <div class="section-heading">
        <div>
          <div class="eyebrow">✦ Demo grid</div>
          <h2>${page.demoTitle}</h2>
          <p>${page.demoCopy}</p>
        </div>
        <div class="btn-secondary">Funding-grade product depth</div>
      </div>
      <div class="demo-grid">
        ${modules.map((title,index)=>`
          <div class="demo-card" data-card="${index}">
            <div class="demo-top">
              <div>
                <div class="icon-badge">${String(index+1).padStart(2,'0')}</div>
                <h3>${title}</h3>
                <p>Interactive module with working toggles, bars, and simulated operations for a deeper product feel.</p>
              </div>
              <button class="${index%3===0?'live-badge':'muted-badge'} state-btn">${index%3===0?'Live':'Start'}</button>
            </div>
            <div class="metric-mini" style="margin-top:14px">
              <div class="progress-meta"><span>Performance</span><strong class="score-label">${63+((index*7)%31)}%</strong></div>
              <div class="progress-track"><div class="progress-fill score-fill" style="width:${63+((index*7)%31)}%"></div></div>
            </div>
            <div class="actions-row">
              <button class="mini-btn boost-btn">Boost</button>
              <button class="mini-btn stress-btn">Stress test</button>
            </div>
          </div>`).join('')}
      </div>
    </section>`;
}

function brandSection(){
  return `
  <section class="section">
    <div class="mosaic two">
      <div class="card pad-lg">
        <div class="eyebrow">✦ Narrative page</div>
        <div class="section-title">Built like a company page, not a grant rush job.</div>
        <p class="section-copy">This surface is about trust. Cleaner hierarchy, heavier spacing, premium white and pink rhythm, and a more believable story for reviewers or investors.</p>
        <div class="mosaic three" style="margin-top:22px">
          ${[
            ['UK incorporated','Positioned like a European product company with public-good and partner campaign potential.'],
            ['Capital-grade design','Sharper panels, cleaner cards, and brighter structure improve first impression immediately.'],
            ['Operator-ready product','The software looks like something a team would actually run every day.']
          ].map(([title,body])=>`<div class="feature-card"><div class="icon-badge">✦</div><h3>${title}</h3><p>${body}</p></div>`).join('')}
        </div>
      </div>
      <div class="card pad-lg">
        <div class="eyebrow">✦ Signature stack</div>
        <div class="timeline" style="margin-top:20px">
          ${[
            ['Operator stack','Founder dashboard, alerts, treasury, and campaign control'],
            ['Verified partners','Merchant, sponsor, campus, and NGO launch gating'],
            ['Charity rails','Campaign-level routing into public-good destinations'],
            ['Mainnet access','Gateway into the live-looking product room']
          ].map(([t,b])=>`<div class="timeline-item"><div><strong>${t}</strong><span style="display:block;margin-top:4px">${b}</span></div><div class="live-badge">Live</div></div>`).join('')}
        </div>
      </div>
    </div>
  </section>`;
}

function greenSection(){
  return `
  <section class="section">
    <div class="mosaic two">
      <div class="card pad-lg">
        <div class="eyebrow">✦ Go green page</div>
        <div class="section-title">Push users toward greener action with more status and better mission design.</div>
        <p class="section-copy">This page makes sustainability feel active and premium. Missions, progress, community signals, and reward loops create something that feels like a product people would actually return to.</p>
        <div class="timeline" style="margin-top:20px">
          ${['Launch public missions with beautiful cards and proof prompts','Drive campus and merchant campaigns through one unified engine','Reward streaks, completion, and public-good action','Make sustainable behaviour feel social and worth sharing'].map(text=>`<div class="timeline-item"><strong>${text}</strong><div class="live-badge">Ready</div></div>`).join('')}
        </div>
      </div>
      <div class="card pad-lg">
        <div class="eyebrow">✦ Mission wall</div>
        <div class="mosaic two" style="margin-top:20px">
          ${['Walk-to-earn','Transit wave','Campus cleanup','Refill challenge','Merchant green day','Donation drive'].map((item,i)=>`<div class="feature-card"><div class="metric-box"><span>Mission ${i+1}</span><strong>${68+i*4}%</strong></div><h3>${item}</h3><p>Premium mission card with status, action bar, and community energy.</p></div>`).join('')}
        </div>
      </div>
    </div>
  </section>`;
}

function charitySection(){
  return `
  <section class="section">
    <div class="mosaic two">
      <div class="card pad-lg">
        <div class="eyebrow">✦ Charity surface</div>
        <div class="section-title">Route campaign value into visible public-good outcomes.</div>
        <p class="section-copy">This layer makes impact feel native to the product. Sponsors can push a portion of every campaign into NGOs and community funds without breaking the premium product flow.</p>
        <div class="range-wrap" style="margin-top:22px" id="charity-widget">
          <div class="progress-meta"><span>Charity split</span><strong id="charity-value">18%</strong></div>
          <input type="range" min="5" max="40" value="18" id="charity-range" />
          <div class="mosaic three" style="margin-top:18px">
            <div class="metric-box"><span>NGO pool</span><strong id="ngo-pool">$21,600</strong></div>
            <div class="metric-box"><span>Campaign rewards</span><strong id="campaign-pool">$98,400</strong></div>
            <div class="metric-box"><span>Projected reach</span><strong id="projected-reach">2,868</strong></div>
          </div>
        </div>
      </div>
      <div class="card pad-lg">
        <div class="eyebrow">✦ Fund destinations</div>
        <div class="timeline" style="margin-top:20px">
          ${['Food support','Youth climate','Local cleanup','Community education'].map((name,i)=>`<div class="timeline-item"><div><strong>${name}</strong><span style="display:block;margin-top:4px">Partner fund destination</span></div><div class="live-badge">${74+i*5}% funded</div></div>`).join('')}
        </div>
      </div>
    </div>
  </section>`;
}

function operatorSection(){
  return `
  <section class="section">
    <div class="mosaic two">
      <div class="card pad-lg">
        <div class="eyebrow">✦ Operator dashboard</div>
        <div class="section-title">A serious command room with bars, logs, treasury, and launch controls.</div>
        <div class="mosaic two" style="margin-top:22px">
          ${[['Treasury live','$1.24M'],['New users today','2,481'],['Partner payout','$48.2K'],['Charity batch','$12.8K']].map(([l,v])=>`<div class="metric-box"><span>${l}</span><strong>${v}</strong></div>`).join('')}
        </div>
        <div style="margin-top:22px">
          ${[['Campaign throughput',93],['Proof validation',89],['Partner health',91],['Wallet conversion',78]].map(([l,v])=>`<div class="progress-block"><div class="progress-meta"><span>${l}</span><strong>${v}%</strong></div><div class="progress-track"><div class="progress-fill" style="width:${v}%"></div></div></div>`).join('')}
        </div>
      </div>
      <div class="card pad-lg">
        <div class="eyebrow">✦ Launch log</div>
        <div class="timeline" style="margin-top:20px">
          ${['Mainnet module authenticated','Campaign batch submitted','Partner verification passed','Charity routing prepared','Wallet action room synced'].map(item=>`<div class="timeline-item"><strong>${item}</strong><div class="live-badge">Complete</div></div>`).join('')}
        </div>
      </div>
    </div>
  </section>`;
}

function mainnetSection(){
  return `
  <section class="section">
    <div class="mosaic two">
      <div class="card pad-lg">
        <div class="eyebrow">✦ Main app gateway</div>
        <div class="section-title">A live-looking access room for the product.</div>
        <p class="section-copy">This is the product-facing layer. Wallet state, mission entry, proof actions, and dashboard shortcuts make the build feel deeper than a landing page.</p>
        <div class="range-wrap" style="margin-top:20px">
          <div class="progress-meta"><span>Wallet state</span><strong id="wallet-state">Connected</strong></div>
          <div class="metric-box" style="margin-top:10px"><span>Active wallet</span><strong style="font-size:28px" id="wallet-address">0x84B2...9C21</strong></div>
          <div class="actions-row" style="margin-top:14px">
            <button class="btn-secondary" id="wallet-toggle">Disconnect</button>
            <button class="btn-secondary" id="wallet-switch">Switch wallet</button>
            <button class="btn">Enter mission hub</button>
          </div>
        </div>
      </div>
      <div class="card pad-lg">
        <div class="eyebrow">✦ Product doors</div>
        <div class="mosaic two" style="margin-top:20px">
          ${['Open campaign hub','Launch proof flow','Sponsor wallet','Impact monitor'].map(item=>`<div class="feature-card"><div class="icon-badge">↗</div><h3>${item}</h3><p>Working entry point into the live-looking main app surface.</p></div>`).join('')}
        </div>
      </div>
    </div>
  </section>`;
}

function submittedSection(){
  return `
  <section class="section">
    <div class="submission-grid">
      <div class="card pad-lg">
        <div class="eyebrow">✦ Submission page</div>
        <div class="section-title">Built to be submitted.</div>
        <p class="section-copy">This surface ties the story together: premium visuals, product depth, 24 working demo cards, operator software, charity routing, and a live-looking main app room.</p>
        <div class="actions-row" style="margin-top:18px">${['Deck ready','Demo ready','Mainnet surface','Partner story','Charity spec'].map(item=>`<div class="btn-secondary">${item}</div>`).join('')}</div>
      </div>
      <div class="card pad-lg">
        <div class="eyebrow">✦ Why this rebuild lands better</div>
        <div class="timeline" style="margin-top:20px">${['More than one landing surface','Cleaner visual hierarchy','Stronger YC-style structure','Richer dashboard depth','More believable product room','Better bars, stats, and motion'].map(item=>`<div class="timeline-item"><strong>${item}</strong><div class="live-badge">Upgraded</div></div>`).join('')}</div>
      </div>
    </div>
  </section>`;
}

function renderBody(key){
  if(key==='green') return greenSection();
  if(key==='charity') return charitySection();
  if(key==='operator') return operatorSection();
  if(key==='mainnet') return mainnetSection();
  if(key==='submitted') return submittedSection();
  return brandSection();
}

function render(){
  const pageKey = document.body.dataset.page;
  const page = pageData[pageKey];
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="page-shell">
      <div class="glow one"></div>
      <div class="glow two"></div>
      <div class="glow three"></div>
      <header class="site-header">
        <div class="container header-row">
          <div class="brand">
            <div class="brand-mark"><img src="assets/mushee-logo.jpg" alt="Mushee logo" /></div>
            <div class="brand-copy"><strong>Mushee CampaignOS</strong><span>VeBetter premium build</span></div>
          </div>
          <nav class="nav-links">${nav.map(([href,label])=>`<a class="nav-pill ${page.active===href?'active':''}" href="${href}">${label}</a>`).join('')}</nav>
          <div class="header-actions"><a class="btn-secondary" href="#demo-grid">Pitch mode</a><a class="btn" href="mainnet.html">Open main app</a></div>
        </div>
      </header>
      <main class="container">${heroTemplate(page)}${demoGridTemplate(page)}${renderBody(page.body)}</main>
      <div class="container footer-note">Premium multi-page static demo with 24 interactive modules, styled for a stronger fundable look.</div>
    </div>`;

  bindInteractions();
}

function bindInteractions(){
  document.querySelectorAll('.demo-card').forEach((card) => {
    const stateBtn = card.querySelector('.state-btn');
    const boostBtn = card.querySelector('.boost-btn');
    const stressBtn = card.querySelector('.stress-btn');
    const fill = card.querySelector('.score-fill');
    const label = card.querySelector('.score-label');
    let score = parseInt(label.textContent, 10);
    let live = stateBtn.textContent === 'Live';
    const sync = () => {
      label.textContent = `${score}%`;
      fill.style.width = `${score}%`;
      stateBtn.textContent = live ? 'Live' : 'Start';
      stateBtn.className = live ? 'live-badge state-btn' : 'muted-badge state-btn';
    };
    stateBtn.addEventListener('click', () => { live = !live; sync(); });
    boostBtn.addEventListener('click', () => { score = Math.min(100, score + 5); sync(); });
    stressBtn.addEventListener('click', () => { score = Math.max(22, score - 4); sync(); });
  });

  const range = document.getElementById('charity-range');
  if (range) {
    const value = document.getElementById('charity-value');
    const ngo = document.getElementById('ngo-pool');
    const campaign = document.getElementById('campaign-pool');
    const reach = document.getElementById('projected-reach');
    const update = () => {
      const split = Number(range.value);
      value.textContent = `${split}%`;
      ngo.textContent = `$${(split * 1200).toLocaleString()}`;
      campaign.textContent = `$${((100 - split) * 1200).toLocaleString()}`;
      reach.textContent = (2400 + split * 26).toLocaleString();
    };
    range.addEventListener('input', update);
    update();
  }

  const walletToggle = document.getElementById('wallet-toggle');
  if (walletToggle) {
    const state = document.getElementById('wallet-state');
    const address = document.getElementById('wallet-address');
    const walletSwitch = document.getElementById('wallet-switch');
    let connected = true;
    let current = '0x84B2...9C21';
    walletToggle.addEventListener('click', () => {
      connected = !connected;
      state.textContent = connected ? 'Connected' : 'Offline';
      walletToggle.textContent = connected ? 'Disconnect' : 'Connect wallet';
    });
    walletSwitch.addEventListener('click', () => {
      current = current === '0x84B2...9C21' ? '0x7A91...F081' : '0x84B2...9C21';
      address.textContent = current;
    });
  }
}

document.addEventListener('DOMContentLoaded', render);
