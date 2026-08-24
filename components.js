// Shared components for the portfolio site

// Footer component
function renderFooter() {
  const footer = document.getElementById('footer');
  if (!footer) return;
  
  // Add custom CSS for animations
  if (!document.getElementById('footer-styles')) {
    const style = document.createElement('style');
    style.id = 'footer-styles';
    style.textContent = `
      @keyframes steam {
        0%, 100% { transform: translateY(0) scale(1); opacity: 1; }
        50% { transform: translateY(-3px) scale(1.1); opacity: 0.8; }
      }
      @keyframes sleepy {
        0%, 100% { transform: rotate(-5deg); }
        50% { transform: rotate(5deg); }
      }
      @keyframes wave {
        0%, 100% { transform: rotate(0deg); }
        25% { transform: rotate(15deg); }
        75% { transform: rotate(-15deg); }
      }
      .status-emoji {
        display: inline-block;
        cursor: pointer;
        transition: transform 0.2s ease;
      }
      .status-emoji.working {
        animation: steam 2s ease-in-out infinite;
      }
      .status-emoji.sleeping {
        animation: sleepy 3s ease-in-out infinite;
      }
      .status-emoji:hover {
        animation: wave 0.5s ease-in-out;
        transform: scale(1.3);
      }
    `;
    document.head.appendChild(style);
  }
  
  footer.innerHTML = `
    <div class="max-w-5xl mx-auto">
      <div class="flex flex-col md:flex-row justify-between items-center gap-6">
        <p class="text-sm text-zinc-500">
          currently in new delhi (<span id="delhi-time"></span>) <span id="time-emoji"></span> <span id="status-emoji" class="status-emoji" title="Hover me!"></span>
        </p>
        <div class="flex items-center gap-6 text-sm text-zinc-600 dark:text-zinc-400">
          <a href="https://github.com/asentrix21" target="_blank" class="hover:text-zinc-900 dark:hover:text-zinc-100 transition">github</a>
          <a href="https://www.linkedin.com/in/sushant-behal-39a73b239" target="_blank" class="hover:text-zinc-900 dark:hover:text-zinc-100 transition">linkedin</a>
          <a href="mailto:sushantbehal.awge@gmail.com" class="hover:text-zinc-900 dark:hover:text-zinc-100 transition">email</a>
          <a href="resume.pdf" download class="hover:text-zinc-900 dark:hover:text-zinc-100 transition">resume</a>
        </div>
      </div>
    </div>
  `;
  
  updateDelhiTime();
  setInterval(updateDelhiTime, 60000);
}

// Update Delhi time (24-hour format) and context-aware emoji
function updateDelhiTime() {
  const timeEl = document.getElementById('delhi-time');
  const emojiEl = document.getElementById('time-emoji');
  const statusEl = document.getElementById('status-emoji');
  if (!timeEl || !emojiEl || !statusEl) return;
  
  const now = new Date();
  const delhiTime = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
  const hours = delhiTime.getHours();
  const minutes = delhiTime.getMinutes().toString().padStart(2, '0');
  
  timeEl.textContent = hours.toString().padStart(2, '0') + ':' + minutes;
  
  // Time-based emoji and status
  if (hours >= 9 && hours < 17) {
    // Working hours: 9 AM - 5 PM
    emojiEl.textContent = '☀️';
    statusEl.textContent = '☕';
    statusEl.className = 'status-emoji working';
    statusEl.title = 'Coding & coffee time!';
  } else if (hours >= 17 && hours < 21) {
    // Evening: 5 PM - 9 PM
    emojiEl.textContent = '🌅';
    statusEl.textContent = '💻';
    statusEl.className = 'status-emoji';
    statusEl.title = 'Side project time!';
  } else if (hours >= 21 || hours < 1) {
    // Late evening: 9 PM - 1 AM
    emojiEl.textContent = '🌙';
    statusEl.textContent = '😴';
    statusEl.className = 'status-emoji sleeping';
    statusEl.title = 'Winding down...';
  } else {
    // Night/early morning: 1 AM - 9 AM
    emojiEl.textContent = '🌙';
    statusEl.textContent = '💤';
    statusEl.className = 'status-emoji sleeping';
    statusEl.title = 'Zzz...';
  }
}

// Theme toggle
function toggleTheme() {
  if (document.documentElement.classList.contains('dark')) {
    document.documentElement.classList.remove('dark');
    localStorage.theme = 'light';
  } else {
    document.documentElement.classList.add('dark');
    localStorage.theme = 'dark';
  }
}

// Mobile menu toggle
function setupMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  if (btn && menu) {
    btn.addEventListener('click', () => menu.classList.toggle('hidden'));
  }
}

// Setup theme toggles
function setupThemeToggles() {
  const toggle = document.getElementById('theme-toggle');
  const toggleMobile = document.getElementById('theme-toggle-mobile');
  if (toggle) toggle.addEventListener('click', toggleTheme);
  if (toggleMobile) toggleMobile.addEventListener('click', toggleTheme);
}

// Initialize all components
function initComponents() {
  renderFooter();
  setupMobileMenu();
  setupThemeToggles();
}

// Run on DOM ready
document.addEventListener('DOMContentLoaded', initComponents);
