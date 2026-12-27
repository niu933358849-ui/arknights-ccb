(() => {
  const images = [...document.querySelectorAll('.scenes img')];
  const defaults = images.map(image => image.src);
  const tabs = [...document.querySelectorAll('.scene-tab')];
  const play = document.querySelector('#scene-play');
  const settings = document.querySelector('#scene-settings');
  const picker = document.querySelector('#scene-file');
  const status = document.querySelector('#scene-status');
  const reset = document.querySelector('#scene-reset');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = motion.matches;
  let current = 0;
  let timer, selection;
  let request = 0;

  function schedule() {
    clearTimeout(timer);
    if (!paused && !document.hidden && !settings.open) {
      timer = setTimeout(() => show((current + 1) % images.length), 7000);
    }
  }

  async function show(index) {
    clearTimeout(timer);
    const id = ++request;
    for (let step = 0; step < images.length; step++) {
      const next = (index + step) % images.length;
      try { await images[next].decode(); } catch { continue; }
      if (id !== request) return;
      current = next;
      images.forEach((image, i) => {
        image.classList.toggle('active', i === next);
        tabs[i].setAttribute('aria-pressed', String(i === next));
      });
      break;
    }
    if (id === request) schedule();
  }

  function setPaused(value) {
    paused = value;
    request++;
    play.title = paused ? '开始轮播' : '暂停轮播';
    play.setAttribute('aria-label', play.title);
    play.querySelector('path').setAttribute('d', paused ? 'M7 4L19 12 7 20Z' : 'M8 5v14M16 5v14');
    schedule();
  }
  tabs.forEach((tab, i) => tab.onclick = () => show(i));
  play.onclick = () => setPaused(!paused);
  motion.onchange = event => setPaused(event.matches);
  document.addEventListener('visibilitychange', schedule);
  document.querySelector('.scene-controls').hidden = false;
  setPaused(paused);

  // Store only user-selected files. Each slot falls back to a bundled image.
  const db = new Promise((resolve, reject) => {
    const open = indexedDB.open('ccb-backgrounds', 1);
    open.onupgradeneeded = () => open.result.createObjectStore('pictures');
    open.onsuccess = () => resolve(open.result);
    open.onerror = () => reject(open.error);
  }).catch(() => null);

  async function storeFile(index, file) {
    const database = await db;
    if (!database) throw new Error('Storage unavailable');
    return new Promise((resolve, reject) => {
      const tx = database.transaction('pictures', 'readwrite');
      tx.oncomplete = resolve;
      tx.onabort = reject;
      const store = tx.objectStore('pictures');
      if (file) store.put(file, index);
      else store.clear();
    });
  }

  const previews = images.map((image, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', '替换背景 ' + (i + 1));
    const thumb = new Image();
    thumb.alt = '';
    thumb.src = image.src;
    const label = document.createElement('span');
    label.textContent = '0' + (i + 1);
    button.append(thumb, label);
    button.onclick = () => {
      selection = i;
      picker.click();
    };
    document.querySelector('.scene-previews').append(button);
    return thumb;
  });

  function replace(index, url) {
    const image = images[index];
    if (image.src.startsWith('blob:')) URL.revokeObjectURL(image.src);
    image.classList.toggle('custom', Boolean(url));
    image.src = previews[index].src = url || defaults[index];
    reset.disabled = !images.some(item => item.classList.contains('custom'));
  }
  reset.disabled = true;
  db.then(database => {
    if (!database) return;
    const store = database.transaction('pictures').objectStore('pictures');
    images.forEach((_, i) => {
      store.get(i).onsuccess = event => {
        const file = event.target.result;
        if (file) replace(i, URL.createObjectURL(file));
      };
    });
  });

  document.querySelector('#scene-edit').onclick = () => {
    settings.showModal();
    schedule();
  };
  settings.onclose = schedule;
  picker.onchange = async () => {
    const file = picker.files[0];
    picker.value = '';
    if (!file) return;
    const index = selection;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 10 * 1024 * 1024) {
      status.textContent = '请选择 10 MB 以内的 JPG、PNG 或 WebP 图片。';
      return;
    }
    const probe = new Image();
    probe.src = URL.createObjectURL(file);
    try {
      await probe.decode();
    } catch {
      URL.revokeObjectURL(probe.src);
      status.textContent = '无法读取图片，请换一张重试。';
      return;
    }
    replace(index, probe.src);
    show(index);
    try {
      await storeFile(index, file);
      status.textContent = '背景 ' + (index + 1) + ' 已保存到此浏览器。';
    } catch {
      status.textContent = '浏览器未能保存图片，仅本次打开时生效。';
    }
  };
  reset.onclick = async () => {
    images.forEach((_, i) => replace(i));
    show(0);
    try {
      await storeFile();
      status.textContent = '已恢复默认背景。';
    } catch {
      status.textContent = '已临时恢复默认背景，浏览器未能保存设置。';
    }
  };
})();
