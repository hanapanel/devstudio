// =========================================================================
// DEVSTUDIO CENTRAL CONFIG — DIRECT APK DOWNLOAD (NO NEW TAB REDIRECT)
// =========================================================================
const HANA_RELEASE_CONFIG = {
  version: "v1.0.0-Test",
  apkInfo: "Direct Official Build • 59.2 MB • Android 8.0+",
  // Agar GitHub se copy kiya link alag ho toh bas neeche paste kar dein:
  directApkUrl: "https://github.com"
};

const DEVSTUDIO_PROJECTS = [
  {
    name: "Hana Voice Chat",
    status: "LIVE TEST",
    isSoon: false,
    version: "v1.0.0",
    desc: "Real-time group voice rooms, PK battles, SVIP club, 3D leaderboards & live private inbox.",
    btnText: "⬇ Download Hana APK",
    isDownloadable: true,
    url: HANA_RELEASE_CONFIG.directApkUrl
  },
  {
    name: "Custom Admin & Cloud Panels",
    status: "WEB SYSTEMS",
    isSoon: false,
    version: "v2.0",
    desc: "We build high-speed real-time cloud dashboards, user management consoles, and live control panels for mobile apps.",
    btnText: "Engineered by DevStudio",
    isDownloadable: false
  },
  {
    name: "TitanForge IDE",
    status: "BUILD ENGINE",
    isSoon: false,
    version: "v1.0",
    desc: "Mobile-native Android compilation and APK packaging system designed for high-speed development.",
    btnText: "Native Java Compiler",
    isDownloadable: false
  },
  {
    name: "SVIP Badge Animator",
    status: "MOTION STUDIO",
    isSoon: false,
    version: "v1.0",
    desc: "Offline motion and particle engine for generating custom SVIP frames, ribbons, and animated badges.",
    btnText: "Offline Particle Engine",
    isDownloadable: false
  },
  {
    name: "DevStudio Global VPN",
    status: "COMING SOON",
    isSoon: true,
    version: "In Dev",
    desc: "Free high-speed VPN network with 100+ global servers including India, Pakistan & Bangladesh.",
    btnText: "Launching Soon",
    isDownloadable: false
  }
];

// =========================================================================
// INITIALIZE UI & DYNAMIC RENDERING
// =========================================================================
document.addEventListener("DOMContentLoaded", () => {
  const versionEl = document.getElementById("hanaVersion");
  const infoEl = document.getElementById("hanaApkInfo");
  const dlBtn = document.getElementById("hanaDownloadBtn");

  if (versionEl) versionEl.textContent = HANA_RELEASE_CONFIG.version;
  if (infoEl) infoEl.textContent = HANA_RELEASE_CONFIG.apkInfo;
  if (dlBtn) {
    dlBtn.href = HANA_RELEASE_CONFIG.directApkUrl;
    dlBtn.removeAttribute("target");
    dlBtn.setAttribute("download", "Hana_Official_Test_v1.0.apk");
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
        ${
          proj.isDownloadable
            ? `<a href="${proj.url}" class="p-badge-pill download-active" download="Hana_Official_Test_v1.0.apk">${proj.btnText}</a>`
            : `<span class="p-badge-pill">${proj.btnText}</span>`
        }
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
