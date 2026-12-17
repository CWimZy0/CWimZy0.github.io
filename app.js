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

  let editingIdx = -1;
  const addSubmitBtn = addLinkForm.querySelector('button[type="submit"]');

  let state = {
    name: "CWimZy",
    bio: "",
    avatar: "",
    links: []
  };

  function renderPublic() {
    profileName.textContent = state.name || "CWimZy";
    profileBio.textContent = state.bio || "";
    if (state.avatar) {
      profileAvatar.src = state.avatar;
      profileAvatar.style.display = "block";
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

      a.appendChild(main);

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
    if (!title || !url) return;

    if (editingIdx >= 0 && state.links[editingIdx]) {
      state.links[editingIdx] = { title, subtitle, url, tag };
      editingIdx = -1;
      addSubmitBtn.textContent = "+ Добавить ссылку";
    } else {
      state.links.push({ title, subtitle, url, tag });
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
