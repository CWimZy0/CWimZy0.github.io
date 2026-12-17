(() => {
  const OWNER = "CWimZy0";
  const REPO = "CWimZy0.github.io";
  const FILE_PATH = "links.json";
  const TOKEN_KEY = "cwimzy_hub_gh_token";

  const profileAvatar = document.getElementById("profileAvatar");
  const profileName = document.getElementById("profileName");
  const profileBio = document.getElementById("profileBio");
  const linksList = document.getElementById("linksList");

  const adminToggleBtn = document.getElementById("adminToggleBtn");
  const adminModal = document.getElementById("adminModal");
  const adminCloseBtn = document.getElementById("adminCloseBtn");
  const tokenInput = document.getElementById("tokenInput");
  const nameInput = document.getElementById("nameInput");
  const avatarInput = document.getElementById("avatarInput");
  const bioInput = document.getElementById("bioInput");
  const adminLinksList = document.getElementById("adminLinksList");
  const addLinkForm = document.getElementById("addLinkForm");
  const saveGithubBtn = document.getElementById("saveGithubBtn");
  const adminStatus = document.getElementById("adminStatus");

  const ICONS = {
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.73.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3.01 3.01 0 0 0-2.12-2.13C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.57A3.01 3.01 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3.01 3.01 0 0 0 2.12 2.13C4.5 20.5 12 20.5 12 20.5s7.5 0 9.38-.57a3.01 3.01 0 0 0 2.12-2.13A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4L15.9 12l-6.3 3.6Z"/></svg>',
    telegram: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42Z"/></svg>',
    twitch: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.29 2 2 5.71v14.86h5.14V23l2.86-2.43h4.29L22 12.86V2H4.29Zm15.43 10-3.43 3.43h-4.57l-2.57 2.57v-2.57H5.43V4.29h14.29V12Zm-3.43-4.86h-2v5.14h2V7.14Zm-4.86 0h-2v5.14h2V7.14Z"/></svg>',
    discord: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.32 4.37a19.8 19.8 0 0 0-4.9-1.52.07.07 0 0 0-.08.04c-.21.38-.45.87-.61 1.25a18.3 18.3 0 0 0-5.46 0 12.6 12.6 0 0 0-.62-1.25.08.08 0 0 0-.08-.04 19.7 19.7 0 0 0-4.9 1.52.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06a.08.08 0 0 0 .03.05 19.9 19.9 0 0 0 5.99 3.03.08.08 0 0 0 .08-.03c.46-.63.87-1.3 1.23-2a.08.08 0 0 0-.04-.11 13.1 13.1 0 0 1-1.87-.89.08.08 0 0 1-.01-.13c.13-.09.25-.19.37-.29a.07.07 0 0 1 .08-.01c3.93 1.79 8.18 1.79 12.06 0a.07.07 0 0 1 .08.01c.12.1.25.2.37.29a.08.08 0 0 1-.01.13c-.6.35-1.22.65-1.87.89a.08.08 0 0 0-.04.11c.36.7.77 1.37 1.23 2a.08.08 0 0 0 .08.03 19.8 19.8 0 0 0 6-3.03.08.08 0 0 0 .03-.05c.5-5.18-.84-9.67-3.55-13.66a.06.06 0 0 0-.03-.03ZM8.02 15.33c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.96 2.42-2.16 2.42Zm7.97 0c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.95 2.42-2.16 2.42Z"/></svg>',
    gd: '<svg viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" clip-rule="evenodd" d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm3 4h3.5v3.5H7V7Zm6.5 0H17v3.5h-3.5V7ZM6.5 14.5h11V17h-11v-2.5Z"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>'
  };

  let editingIdx = -1;
  const addSubmitBtn = addLinkForm.querySelector('button[type="submit"]');

  let state = {
    name: "CWimZy",
    bio: "",
    avatar: "",
    links: []
  };

  function setFaviconHref(href) {
    const old = document.getElementById("faviconLink");
    if (old) old.remove();
    const link = document.createElement("link");
    link.id = "faviconLink";
    link.rel = "icon";
    link.type = "image/png";
    link.href = href;
    document.head.appendChild(link);
  }

  function updateRoundFavicon(url) {
    if (!url) return;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const size = 64;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        ctx.beginPath();
        ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();
        ctx.drawImage(img, 0, 0, size, size);
        setFaviconHref(canvas.toDataURL("image/png"));
      } catch {
        setFaviconHref(url);
      }
    };
    img.onerror = () => {
      setFaviconHref(url);
    };
    img.src = url;
  }

  function renderPublic() {
    profileName.textContent = state.name || "CWimZy";
    profileBio.textContent = state.bio || "";
    if (state.avatar) {
      profileAvatar.src = state.avatar;
      profileAvatar.style.display = "block";
      updateRoundFavicon(state.avatar);
    } else {
      profileAvatar.style.display = "none";
    }

    linksList.innerHTML = "";
    for (const item of state.links) {
      const a = document.createElement("a");
      a.className = "link-card";
      a.href = item.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";

      const left = document.createElement("div");
      left.className = "link-left";

      if (item.icon && ICONS[item.icon]) {
        const iconEl = document.createElement("span");
        iconEl.className = "link-icon";
        iconEl.innerHTML = ICONS[item.icon];
        left.appendChild(iconEl);
      }

      const main = document.createElement("div");
      main.className = "link-main";

      const title = document.createElement("span");
      title.className = "link-title";
      title.textContent = item.title;
      main.appendChild(title);

      if (item.subtitle) {
        const sub = document.createElement("span");
        sub.className = "link-sub";
        sub.textContent = item.subtitle;
        main.appendChild(sub);
      }

      left.appendChild(main);
      a.appendChild(left);

      if (item.tag) {
        const tag = document.createElement("span");
        tag.className = "link-tag";
        tag.textContent = item.tag;
        a.appendChild(tag);
      }

      linksList.appendChild(a);
    }
  }

  function renderAdminLinks() {
    adminLinksList.innerHTML = "";
    state.links.forEach((item, idx) => {
      const row = document.createElement("div");
      row.className = "admin-link-row";

      const info = document.createElement("div");
      info.className = "admin-link-info";
      info.innerHTML = `<strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(item.url)}</span>`;

      const btns = document.createElement("div");
      btns.className = "admin-link-btns";

      const upBtn = document.createElement("button");
      upBtn.type = "button";
      upBtn.className = "icon-btn";
      upBtn.textContent = "↑";
      upBtn.disabled = idx === 0;
      upBtn.onclick = () => {
        [state.links[idx - 1], state.links[idx]] = [state.links[idx], state.links[idx - 1]];
        renderAdminLinks();
        renderPublic();
      };

      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "icon-btn";
      editBtn.textContent = "Изменить";
      editBtn.onclick = () => {
        editingIdx = idx;
        document.getElementById("newTitle").value = item.title || "";
        document.getElementById("newSubtitle").value = item.subtitle || "";
        document.getElementById("newUrl").value = item.url || "";
        document.getElementById("newTag").value = item.tag || "";
        document.getElementById("newIcon").value = item.icon || "";
        addSubmitBtn.textContent = "Сохранить изменения";
        document.getElementById("newTitle").focus();
      };

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "icon-btn danger";
      delBtn.textContent = "Удалить";
      delBtn.onclick = () => {
        if (editingIdx === idx) {
          editingIdx = -1;
          addLinkForm.reset();
          addSubmitBtn.textContent = "+ Добавить ссылку";
        }
        state.links.splice(idx, 1);
        renderAdminLinks();
        renderPublic();
      };

      btns.append(upBtn, editBtn, delBtn);
      row.append(info, btns);
      adminLinksList.appendChild(row);
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function openAdmin() {
    tokenInput.value = localStorage.getItem(TOKEN_KEY) || "";
    nameInput.value = state.name || "";
    avatarInput.value = state.avatar || "";
    bioInput.value = state.bio || "";
    adminStatus.textContent = "";
    adminStatus.classList.remove("error");
    renderAdminLinks();
    adminModal.classList.add("open");
    adminModal.setAttribute("aria-hidden", "false");
  }

  function closeAdmin() {
    adminModal.classList.remove("open");
    adminModal.setAttribute("aria-hidden", "true");
  }

  adminToggleBtn.addEventListener("click", openAdmin);
  adminCloseBtn.addEventListener("click", closeAdmin);
  adminModal.addEventListener("click", (e) => {
    if (e.target === adminModal) closeAdmin();
  });

  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey && e.shiftKey && e.code === "KeyE") {
      e.preventDefault();
      if (adminModal.classList.contains("open")) closeAdmin();
      else openAdmin();
    } else if (e.key === "Escape" && adminModal.classList.contains("open")) {
      closeAdmin();
    }
  });

  addLinkForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("newTitle").value.trim();
    const subtitle = document.getElementById("newSubtitle").value.trim();
    const url = document.getElementById("newUrl").value.trim();
    const tag = document.getElementById("newTag").value.trim();
    const icon = document.getElementById("newIcon").value;
    if (!title || !url) return;

    if (editingIdx >= 0 && state.links[editingIdx]) {
      state.links[editingIdx] = { title, subtitle, url, tag, icon };
      editingIdx = -1;
      addSubmitBtn.textContent = "+ Добавить ссылку";
    } else {
      state.links.push({ title, subtitle, url, tag, icon });
    }
    addLinkForm.reset();
    renderAdminLinks();
    renderPublic();
  });

  saveGithubBtn.addEventListener("click", async () => {
    const token = tokenInput.value.trim();
    if (!token) {
      adminStatus.textContent = "Вставь GitHub-токен.";
      adminStatus.classList.add("error");
      return;
    }
    localStorage.setItem(TOKEN_KEY, token);

    state.name = nameInput.value.trim() || "CWimZy";
    state.avatar = avatarInput.value.trim();
    state.bio = bioInput.value.trim();
    renderPublic();

    saveGithubBtn.disabled = true;
    saveGithubBtn.textContent = "Сохранение...";
    adminStatus.textContent = "";
    adminStatus.classList.remove("error");

    try {
      const apiUrl = `https://api.github.com/repos/${OWNER}/${REPO}/contents/${FILE_PATH}`;
      const getResp = await fetch(apiUrl, {
        headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" }
      });
      if (!getResp.ok) throw new Error(`Ошибка чтения (${getResp.status})`);
      const fileData = await getResp.json();

      const jsonStr = JSON.stringify(state, null, 2) + "\n";
      const contentB64 = btoa(unescape(encodeURIComponent(jsonStr)));

      const putResp = await fetch(apiUrl, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/vnd.github+json",
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: "Update links.json from hub editor",
          content: contentB64,
          sha: fileData.sha
        })
      });

      if (!putResp.ok) {
        const err = await putResp.json().catch(() => ({}));
        throw new Error(err.message || `Ошибка записи (${putResp.status})`);
      }

      adminStatus.textContent = "Сохранено! Через минуту обновится на сайте.";
    } catch (err) {
      adminStatus.textContent = err.message || "Не удалось сохранить.";
      adminStatus.classList.add("error");
    } finally {
      saveGithubBtn.disabled = false;
      saveGithubBtn.textContent = "Сохранить на GitHub";
    }
  });

  async function init() {
    try {
      const resp = await fetch(`${FILE_PATH}?t=${Date.now()}`, { cache: "no-store" });
      if (resp.ok) {
        state = await resp.json();
      }
    } catch {}
    renderPublic();
  }

  init();
})();
