/**
 * SP_ETH_Railway Presentation — navigation, data binding, sidebar
 */
(function () {
  const sidebar = document.getElementById('sidebar');
  const menuToggle = document.getElementById('menu-toggle');
  const overlay = document.getElementById('overlay');
  const navLinks = document.querySelectorAll('.nav-list a');

  function openSidebar() {
    sidebar.classList.add('open');
    overlay.classList.add('visible');
    menuToggle.setAttribute('aria-expanded', 'true');
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    overlay.classList.remove('visible');
    menuToggle.setAttribute('aria-expanded', 'false');
  }

  menuToggle.addEventListener('click', () => {
    if (sidebar.classList.contains('open')) closeSidebar();
    else openSidebar();
  });

  overlay.addEventListener('click', closeSidebar);

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 1024) closeSidebar();
    });
  });

  const sections = document.querySelectorAll('section[id]');

  function setActiveNav() {
    let current = '';
    const scrollY = window.scrollY + 120;

    sections.forEach((section) => {
      if (section.offsetTop <= scrollY) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  }

  window.addEventListener('scroll', setActiveNav, { passive: true });
  setActiveNav();

  function escapeHtml(str) {
    const d = document.createElement('div');
    d.textContent = String(str);
    return d.innerHTML;
  }

  async function loadData() {
    try {
      const [projectRes, metricsRes] = await Promise.all([
        fetch('data/project-data.json'),
        fetch('data/metrics-sample.json'),
      ]);

      if (!projectRes.ok || !metricsRes.ok) {
        throw new Error('Failed to load data files');
      }

      const project = await projectRes.json();
      const metrics = await metricsRes.json();

      bindProjectData(project);
      if (window.ReportCharts) {
        window.ReportCharts.init(metrics);
      }
    } catch (err) {
      console.error('[Report]', err);
      const errEl = document.getElementById('load-error');
      if (errEl) errEl.hidden = false;
    }
  }

  function bindProjectData(data) {
    const p = data.project;
    const o = data.overview;

    setText('hero-title', p.title);
    setText('hero-subtitle', p.subtitle);
    setText('hero-tagline', p.tagline);
    setText('overview-summary', o.summary);
    setText('footer-project', `${p.title} · 專題報告 ${p.date}`);

    const statsEl = document.getElementById('hero-stats');
    if (statsEl && o.highlights) {
      statsEl.innerHTML = o.highlights
        .map(
          (h) => `<div class="stat-card">
          <div class="value">${escapeHtml(h.value)}</div>
          <div class="label">${escapeHtml(h.label)}</div>
        </div>`
        )
        .join('');
    }

    const goalsEl = document.getElementById('goals-list');
    if (goalsEl && o.goals) {
      goalsEl.innerHTML = o.goals.map((g) => `<li>${escapeHtml(g)}</li>`).join('');
    }

    const mqttBody = document.getElementById('mqtt-table-body');
    if (mqttBody && data.mqtt?.topics) {
      mqttBody.innerHTML = data.mqtt.topics
        .map(
          (t) => `<tr>
          <td><code>smartplug/{id}/${escapeHtml(t.topic)}</code></td>
          <td>${escapeHtml(t.direction)}</td>
          <td><code>${escapeHtml(t.format)}</code></td>
        </tr>`
        )
        .join('');
    }

    const timelineEl = document.getElementById('timeline');
    if (timelineEl && data.milestones) {
      timelineEl.innerHTML = data.milestones
        .map((m) => {
          const statusLabel =
            m.status === 'done' ? '完成' : m.status === 'active' ? '進行中' : '規劃中';
          return `<div class="timeline-item ${escapeHtml(m.status)}">
            <h4>${escapeHtml(m.phase)} <span class="tag ${escapeHtml(m.status)}">${statusLabel}</span></h4>
            <div class="period">${escapeHtml(m.period)}</div>
          </div>`;
        })
        .join('');
    }

    const futureEl = document.getElementById('future-list');
    if (futureEl && data.future) {
      futureEl.innerHTML = data.future.map((f) => `<li>${escapeHtml(f)}</li>`).join('');
    }

    const hw = data.hardware;
    if (hw) {
      setText('hw-mcu', hw.mcu);
      setText('hw-eth', hw.ethernet);
      setText('hw-relays', `${hw.relays} 路 (GPIO ${hw.pins.join(', ')})`);
    }
  }

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  loadData();
})();
