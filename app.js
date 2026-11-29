// =========================================================================
// DEVSTUDIO CENTRAL CONFIG — DIRECT GITHUB PAGES HOSTING (ZERO REDIRECT)
// =========================================================================
const HANA_RELEASE_CONFIG = {
  version: "v1.0.0-Test",
  apkInfo: "Direct Server Download • 59.2 MB • Android 8.0+",
  directApkUrl: "https://hanapanel.github.io/devstudio/Hana_Official_Test_v1.0.apk"
};

const DEVSTUDIO_PROJECTS = [
  {
    name: "Hana Voice Chat",
    status: "LIVE TEST",
    isSoon: false,
    version: "v1.0.0",
    desc: "Real-time group voice rooms, PK battles, SVIP club, 3D leaderboards & live private inbox.",
    btnText: "⬇ Download Test APK",
    url: HANA_RELEASE_CONFIG.directApkUrl,
    isDirectApk: true
  },
  {
    name: "Hana Master Admin Panel",
    status: "CLOUD LIVE",
    isSoon: false,
    version: "v2.0",
    desc: "Real-time Supabase cloud control center to manage users, coins, banners & live rooms.",
    btnText: "Open Admin Panel ↗",
    url: "https://github.io",
    isDirectApk: false
  },
  {
    name: "TitanForge IDE",
    status: "INTERNAL TOOL",
    isSoon: false,
    version: "v1.0",
    desc: "Mobile-native Android build & compilation system running directly on Termux.",
    btnText: "Native Java Engine",
    url: "#featured",
    isDirectApk: false
  },
  {
    name: "SVIP Badge Animator",
    status: "UTILITY",
    isSoon: false,
    version: "v1.0",
    desc: "Offline motion & particle studio for generating custom SVIP frames and animated badges.",
    btnText: "Offline Studio",
    url: "#featured",
    isDirectApk: false
  },
  {
    name: "DevStudio Global VPN",
    status: "COMING SOON",
    isSoon: true,
    version: "In Dev",
    desc: "Free high-speed VPN network with 100+ global servers including India, Pakistan & Bangladesh.",
    btnText: "Launching Soon",
    url: "#projects",
    isDirectApk: false
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const versionEl = document.getElementById("hanaVersion");
  const infoEl = document.getElementById("hanaApkInfo");
  const dlBtn = document.getElementById("hanaDownloadBtn");

  if (versionEl) versionEl.textContent = HANA_RELEASE_CONFIG.version;
  if (infoEl) infoEl.textContent = HANA_RELEASE_CONFIG.apkInfo;
  if (dlBtn) {
    dlBtn.href = HANA_RELEASE_CONFIG.directApkUrl;
    dlBtn.addEventListener("click", function (e) {
      e.preventDefault();
      window.location.href = HANA_RELEASE_CONFIG.directApkUrl;
    });
  }

  const grid = document.getElementById("projectsGrid");
  if (grid) {
    grid.innerHTML = DEVSTUDIO_PROJECTS.map(proj => `
      <article class="project-card">
        <div>
          <div class="p-header">
            <span class="p-tag ${proj.isSoon ? 'soon' : ''}">${proj.status}</span>
            <span class="pkg-name">${proj.version}</span>
          </div>
          <h3>${proj.name}</h3>
          <p>${proj.desc}</p>
        </div>
        <a href="${proj.url}"
           class="p-btn ${proj.isSoon ? '' : 'active'}"
           ${proj.isDirectApk ? 'download="Hana_Official_Test_v1.0.apk"' : ''}
           ${(!proj.isDirectApk && proj.url.startsWith('http')) ? 'target="_blank" rel="noopener"' : ''}>
          ${proj.btnText}
        </a>
      </article>
    `).join("");
  }

  const copyBtn = document.getElementById("copyShareBtn");
  const copyToast = document.getElementById("copyToast");

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        if (copyToast) {
          copyToast.style.display = "block";
          setTimeout(() => { copyToast.style.display = "none"; }, 3500);
        }
      } catch (err) {
        alert("Share Link: " + window.location.href);
      }
    });
  }
});
