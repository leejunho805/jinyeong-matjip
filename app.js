(() => {
  const shops = window.SHOPS || [];
  const $ = id => document.getElementById(id);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const behavior = calm ? 'auto' : 'smooth';
  const total = s => s.ratingCount + s.blogCount;
  const stars = s => s.rating === null ? '별점 없음' : '별점 ' + s.rating.toFixed(1);
  const PIN = '<svg viewBox="30 10 140 180" aria-hidden="true"><path fill-rule="evenodd" d="M100 190C60 145 30 115 30 80a70 70 0 01140 0c0 35-30 65-70 110zM100 54a26 26 0 100 52 26 26 0 000-52z"/></svg>';

  const icons = {
    '전체': '<path d="M32 58C18 42 12 34 12 24a20 20 0 0140 0c0 10-6 18-20 34z" fill="#830932"/><circle cx="32" cy="24" r="8" fill="#fff"/>',
    '카페': '<path d="M12 24h34v14a17 17 0 01-34 0z" fill="#830932"/><path d="M46 28h4a8 8 0 010 16h-6" stroke="#830932" stroke-width="5" fill="none"/><path d="M22 16q-4-5 0-10M34 16q-4-5 0-10" stroke="#b98a9a" stroke-width="3" fill="none"/>',
    '고기': '<path d="M10 34c0-14 14-24 28-20s20 16 12 26-16 4-24 10-16-4-16-16z" fill="#830932"/><circle cx="40" cy="28" r="6" fill="#fbeaf1"/>',
    '국수': '<path d="M8 32h48c0 14-10 22-24 22S8 46 8 32z" fill="#830932"/><path d="M14 30q6-10 12 0t12 0 12 0" stroke="#b98a9a" stroke-width="4" fill="none"/><path d="M20 24L56 6M28 26L60 14" stroke="#2e2018" stroke-width="3"/>',
    '중식': '<path d="M10 44c0-18 10-30 22-30s22 12 22 30q-22 12-44 0z" fill="#830932"/><path d="M32 16v16M22 20l5 14M42 20l-5 14" stroke="#fbeaf1" stroke-width="3" fill="none"/>',
    '치킨': '<ellipse cx="26" cy="28" rx="18" ry="15" transform="rotate(35 26 28)" fill="#830932"/><path d="M36 38l14 14" stroke="#b98a9a" stroke-width="8" stroke-linecap="round"/><circle cx="54" cy="49" r="5" fill="#b98a9a"/>',
    '일식': '<ellipse cx="32" cy="38" rx="28" ry="18" fill="#fbeaf1" stroke="#b98a9a" stroke-width="2"/><rect x="14" y="28" width="36" height="18" rx="9" fill="#830932"/><path d="M26 28v18M38 28v18" stroke="#fbeaf1" stroke-width="3"/>',
    '한식': '<path d="M10 34h44c0 14-9 20-22 20S10 48 10 34z" fill="#830932"/><path d="M14 32c2-14 34-14 36 0z" fill="#fbeaf1" stroke="#b98a9a" stroke-width="2"/>',
    '국밥': '<path d="M8 32h48c0 14-10 22-24 22S8 46 8 32z" fill="#830932"/><path d="M24 22q-5-6 0-12M40 22q-5-6 0-12" stroke="#b98a9a" stroke-width="3" fill="none"/>',
    '해물': '<path d="M8 32c10-18 30-18 40 0-10 18-30 18-40 0z" fill="#830932"/><path d="M46 32l14-12v24z" fill="#830932"/><circle cx="20" cy="28" r="3" fill="#fff"/>',
    '빵·간식': '<path d="M8 36c0-22 48-22 48 0v12a4 4 0 01-4 4H12a4 4 0 01-4-4z" fill="#830932"/><path d="M20 26l5 12M32 23v13M44 26l-5 12" stroke="#fbeaf1" stroke-width="3"/>',
    '분식': '<rect x="10" y="26" width="44" height="12" rx="6" transform="rotate(-25 32 32)" fill="#830932"/><rect x="12" y="38" width="44" height="12" rx="6" transform="rotate(-25 34 44)" fill="#b98a9a"/>',
    '양식': '<path d="M32 58L8 14q24-12 48 0z" fill="#830932"/><circle cx="26" cy="22" r="5" fill="#fbeaf1"/><circle cx="38" cy="32" r="5" fill="#fbeaf1"/>',
    '주점': '<rect x="14" y="18" width="28" height="38" rx="5" fill="#830932"/><path d="M42 28h6a8 8 0 010 18h-6" stroke="#830932" stroke-width="5" fill="none"/><path d="M12 20a8 8 0 0110-9 9 9 0 0114 1 8 8 0 018 8z" fill="#fbeaf1" stroke="#b98a9a"/>'
  };
  // 예시 사진(음식 종류별). 파일을 넣은 뒤 { '카페': '사진/cafe.jpg' } 처럼 적어요.
  const PHOTOS = { '카페': '사진/cafe.jpg', '치킨': '사진/chicken.jpg', '고기': '사진/galbi.jpg', '국수': '사진/guksu.jpg', '돈까스': '사진/tonkatsu.jpg' };
  const photoKey = s => /돈까스/.test(s.kind) ? '돈까스' : s.group;
  const photo = s => PHOTOS[photoKey(s)]
    ? `<span class="photo"><img src="${PHOTOS[photoKey(s)]}" alt="${photoKey(s)} 예시 사진" loading="lazy"><em>예시 사진</em></span>`
    : `<span class="photo"><svg viewBox="0 0 64 64" aria-hidden="true">${icons[s.group]}</svg><em>사진 준비 중</em></span>`;
  const starBar = s => {
    const width = (s.rating || 0) * 20;
    const text = s.rating === null ? '별점 없음' : s.rating.toFixed(1);
    return `<span class="rate"><span class="stars" aria-hidden="true">★★★★★<b style="width:${width}%">★★★★★</b></span> <strong>${text}</strong> <i>(${s.ratingCount}명)</i></span>`;
  };
  const groups = ['전체', ...Object.keys(icons).slice(1).filter(g => shops.some(s => s.group === g))];
  let group = '전체', keyword = '', selected = -1, map = null;
  const markers = [];
  const visible = s => (group === '전체' || s.group === group) && s.name.includes(keyword);

  function setGroup(g) {
    group = g;
    selected = -1;
    renderList();
  }

  groups.forEach(g => {
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'tile';
    tile.innerHTML = `<svg viewBox="0 0 64 64" aria-hidden="true">${icons[g]}</svg>${g}`;
    tile.onclick = () => { location.hash = 'cat=' + g; };
    $('tiles').append(tile);
    const tab = document.createElement('a');
    tab.href = '#cat=' + g;
    tab.textContent = g;
    $('catChips').append(tab);
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.textContent = g;
    chip.onclick = () => setGroup(g);
    $('chips').append(chip);
  });

  // 음식 종류 줄 넘기기
  const tiles = $('tiles');
  const tileArrows = () => {
    $('tPrev').hidden = tiles.scrollLeft < 5;
    $('tNext').hidden = tiles.scrollLeft + tiles.clientWidth > tiles.scrollWidth - 5;
  };
  const slide = dir => tiles.scrollBy({ left: dir * tiles.clientWidth * .7, behavior });
  $('tPrev').onclick = () => slide(-1);
  $('tNext').onclick = () => slide(1);
  tiles.addEventListener('scroll', tileArrows, { passive: true });
  addEventListener('resize', tileArrows);
  addEventListener('hashchange', () => requestAnimationFrame(tileArrows));
  tileArrows();

  shops.slice(0, 10).forEach((s, i) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'card';
    card.innerHTML = `<span class="rank">${i + 1}위 · ${s.kind}</span><span class="name">${s.name}</span><span class="num" data-n="${total(s)}">${total(s)}</span><span class="sub">후기 · ${stars(s)} (평가 ${s.ratingCount}건)</span>`;
    card.onclick = () => showOnMap(i);
    $('cards').append(card);
  });
  function showOnMap(i) {
    keyword = '';
    $('search').value = '';
    if (location.hash.startsWith('#cat=')) { history.pushState(null, '', '#map'); route(); }
    setGroup('전체');
    $('map').scrollIntoView({ behavior });
    select(i);
  }

  function showCategory(g) {
    $('catTitle').textContent = g === '전체' ? `진영로 전체 ${shops.length}곳` : `${g} ${shops.filter(s => s.group === g).length}곳`;
    [...$('catChips').children].forEach(a => { a.classList.toggle('on', a.textContent === g); a.toggleAttribute('aria-current', a.textContent === g); });
    $('catGrid').textContent = '';
    shops.forEach((s, i) => {
      if (g !== '전체' && s.group !== g) return;
      const box = document.createElement('article');
      box.className = 'shop';
      box.style.animationDelay = $('catGrid').children.length * .07 + 's';
      box.innerHTML = `${photo(s)}<div class="body"><h3>${s.name}</h3><p>${s.kind} · 후기 ${total(s)}</p>${starBar(s)}<p>${s.address}</p><p>영업시간·메뉴 확인 필요</p><button type="button" class="more">자세히 보기</button><button type="button" class="go">지도에서 보기</button></div>`;
      box.querySelector('.more').onclick = () => openDrawer(i);
      box.querySelector('.go').onclick = () => showOnMap(i);
      $('catGrid').append(box);
    });
  }

  function route() {
    if (!$('drawer').hidden && !location.hash.startsWith('#map')) closeDrawer();
    const hash = decodeURIComponent(location.hash.slice(1));
    const g = hash.startsWith('cat=') ? hash.slice(4) : null;
    const category = g !== null && groups.includes(g);
    const wasCategory = !$('catview').hidden;
    $('catview').hidden = !category;
    document.querySelectorAll('.notice, .hero, main').forEach(el => el.hidden = category);
    if (category) {
      showCategory(g);
      scrollTo({ top: 0, behavior: 'instant' });
      $('catTitle').focus({ preventScroll: true });
    } else if (wasCategory) {
      map?.invalidateSize();
      fit();
      ($(hash) || document.body).scrollIntoView({ behavior: 'instant' });
      onScroll();
    }
  }
  addEventListener('hashchange', route);

  const step = () => ($('cards').firstElementChild?.offsetWidth || 300) + 20;
  $('prev').onclick = () => $('cards').scrollBy({ left: -step(), behavior });
  $('next').onclick = () => $('cards').scrollBy({ left: step(), behavior });

  const tagged = (...keys) => s => s.tags.some(t => keys.includes(t));
  [
    ['별점 높은 곳', '평가 5명 이상', s => s.ratingCount >= 5, (a, b) => b.rating - a.rating || b.ratingCount - a.ratingCount],
    ['회식·가족 모임', '카카오맵 태그 기준', tagged('회식장소', '친목모임', '가족모임', '단체석')],
    ['혼밥·점심', '카카오맵 태그 기준', tagged('혼밥', '점심식사', '점심특선')],
    ['오래된 노포', '카카오맵 태그 기준', tagged('노포')],
    ['주차되는 곳', '카카오맵 주차 표시 기준', s => s.parking],
    ['커피 한 잔', '후기 많은 카페', s => s.group === '카페']
  ].forEach(([title, note, match, order]) => {
    const found = shops.filter(match);
    if (order) found.sort(order);
    if (!found.length) return;
    const li = document.createElement('li');
    li.innerHTML = `<h3>${title}</h3><span>${note}</span>`;
    found.slice(0, 3).forEach(s => {
      const b = document.createElement('button');
      b.type = 'button';
      b.innerHTML = `<b>${s.name}</b><span>${s.kind} · ${s.rating === null ? '별점 없음' : '★ ' + s.rating.toFixed(1)} · 후기 ${total(s)}</span>`;
      b.onclick = () => openDrawer(shops.indexOf(s));
      li.append(b);
    });
    $('track').append(li);
  });

  function onScroll() {
    if (calm || $('road').offsetHeight === 0) return;
    const road = $('road'), track = $('track');
    const range = road.offsetHeight - innerHeight;
    const p = Math.min(1, Math.max(0, -road.getBoundingClientRect().top / range));
    const shift = p * Math.max(0, track.scrollWidth - innerWidth);
    track.style.transform = `translateX(${-shift}px)`;
    [...track.children].forEach(li => li.classList.toggle('on', li.offsetLeft - shift < innerWidth * .85));
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);

  function renderList() {
    $('list').textContent = '';
    [...$('chips').children].forEach(b => { b.classList.toggle('on', b.textContent === group); b.setAttribute('aria-pressed', b.textContent === group); });
    shops.forEach((s, i) => {
      if (markers[i]) visible(s) ? markers[i].addTo(map) : markers[i].remove();
      if (!visible(s)) return;
      const li = document.createElement('li');
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.i = i;
      b.innerHTML = `${photo(s)}<span class="info"><strong>${s.name}</strong><small>${s.kind} · 후기 ${total(s)}</small>${starBar(s)}<small>${s.address}</small></span>`;
      b.onclick = () => select(i);
      li.append(b);
      $('list').append(li);
    });
    if (!$('list').children.length) $('list').innerHTML = '<li class="empty">조건에 맞는 가게가 없어요.</li>';
    fit();
    mark();
  }

  function mark() {
    $('list').querySelectorAll('button').forEach(b => b.classList.toggle('on', Number(b.dataset.i) === selected));
    markers.forEach((m, i) => m.getElement()?.classList.toggle('on', i === selected));
  }

  let opener = null;
  function openDrawer(i) {
    const s = shops[i];
    if ($('drawer').hidden) opener = document.activeElement;
    const row = (label, value) => `<dt>${label}</dt><dd>${value}</dd>`;
    const link = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;
    const place = `https://place.map.kakao.com/${s.id}`;
    $('dBody').innerHTML = `${photo(s)}<div class="d-pad">
      <p class="d-kind">${s.kind}</p><h2 id="dName">${s.name}</h2>${starBar(s)}
      <p class="d-count">별점 평가 ${s.ratingCount} · 블로그 후기 ${s.blogCount}</p>
      <h3>음식</h3><p>${s.kind}</p>
      <h3>메뉴·가격</h3><p>확인 필요 — ${link(place, '카카오맵에서 메뉴판 보기 ›')}</p>
      <h3>정보</h3><dl>${row('주소', s.address)}${row('전화', s.tel || '확인 필요')}${row('영업시간', '확인 필요')}${row('주차', s.parking ? '가능 (카카오맵 표시)' : '확인 필요')}${s.home ? row('누리집', link(encodeURI(s.home).replace(/"/g, '%22'), '바로 가기 ›')) : ''}</dl>
      ${s.tags.length ? `<p class="d-tags">${s.tags.map(t => `<span>#${t}</span>`).join('')}</p>` : ''}
      <a class="d-more" href="${place}#review" target="_blank" rel="noopener">후기·사진 보기</a></div>`;
    $('drawer').hidden = false;
    $('dBody').parentElement.scrollTop = 0;
    $('dClose').focus({ preventScroll: true });
  }
  function closeDrawer() {
    if ($('drawer').hidden) return;
    $('drawer').hidden = true;
    selected = -1;
    mark();
    opener?.focus?.({ preventScroll: true });
  }
  $('dClose').onclick = closeDrawer;
  addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });

  function select(i) {
    openDrawer(i);
    selected = i;
    mark();
    if (!map) return;
    const s = shops[i];
    map.setView([s.lat, s.lon], 17, { animate: !calm });
    const hidden = innerWidth > 760 ? $('leaflet').getBoundingClientRect().right - (innerWidth - $('drawer').offsetWidth) : 0;
    if (hidden > 0) map.panBy([hidden / 2, 0], { animate: false });
  }

  function fit() {
    if (!map) return;
    const points = shops.filter(visible).map(s => [s.lat, s.lon]);
    if (points.length) map.fitBounds(points, { padding: [45, 45], maxZoom: 16, animate: false });
  }

  if (window.L) {
    map = L.map('leaflet', { scrollWheelZoom: false }).setView([35.302, 128.738], 14);
    // 배경지도: OpenFreeMap (가입·키 없이 사용)
    map.attributionControl.addAttribution('<a href="https://openfreemap.org">OpenFreeMap</a> © OpenMapTiles · 데이터 © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>');
    const drawTiles = () => {
      if (!L.maplibreGL) return;
      try { L.maplibreGL({ style: 'https://tiles.openfreemap.org/styles/positron' }).addTo(map); }
      catch (e) { $('leaflet').insertAdjacentHTML('afterend', '<p class="map-error">배경지도를 그릴 수 없는 브라우저예요.</p>'); }
    };
    if ('IntersectionObserver' in window) {
      const near = new IntersectionObserver(([en]) => { if (en.isIntersecting) { near.disconnect(); drawTiles(); } }, { rootMargin: '600px' });
      near.observe($('leaflet'));
    } else drawTiles();
    const icon = L.divIcon({ className: 'pin-icon', html: PIN, iconSize: [30, 39], iconAnchor: [15, 39], popupAnchor: [0, -40] });
    shops.forEach((s, i) => {
      markers[i] = L.marker([s.lat, s.lon], { icon, title: s.name, alt: s.name })
        .addTo(map);
      markers[i].on('click', () => { selected = i; mark(); openDrawer(i); });
      markers[i].on('add', mark);
    });
  } else {
    $('leaflet').innerHTML = '<p class="map-error">지도를 불러오지 못했어요. 인터넷 연결을 확인해 주세요.</p>';
  }

  $('search').oninput = e => { keyword = e.target.value.trim(); selected = -1; renderList(); };

  // 별점 흐름: 평가나 블로그 후기가 있는 가게만. 후기 글·사진은 옮기지 않고 원문 페이지로 연결해요.
  const reviewed = shops.filter(s => total(s) > 0).slice(0, 30);
  [$('run1'), $('run2')].forEach((row, r) => {
    const mine = reviewed.filter((_, i) => i % 2 === r);
    [false, true].forEach(copy => mine.forEach(s => {
      const a = document.createElement('a');
      a.className = 'tick';
      a.href = `https://place.map.kakao.com/${s.id}#review`;
      a.target = '_blank';
      a.rel = 'noopener';
      if (copy) { a.tabIndex = -1; a.setAttribute('aria-hidden', 'true'); a.dataset.copy = ''; }
      a.innerHTML = `<strong>${s.name}</strong>${starBar(s)}<span>별점 평가 ${s.ratingCount} · 블로그 후기 ${s.blogCount}</span><span class="go">후기·사진 보기 ›</span>`;
      row.append(a);
    }));
  });

  function countUp() {
    if (calm) return;
    const nums = $('cards').querySelectorAll('[data-n]');
    let start;
    requestAnimationFrame(function tick(t) {
      start ??= t;
      const p = Math.min(1, (t - start) / 1600), e = 1 - Math.pow(1 - p, 3);
      nums.forEach(n => n.textContent = Math.round(n.dataset.n * e));
      if (p < 1) requestAnimationFrame(tick);
    });
  }

  if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('js');
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add('show');
      if (en.target.id === 'cards') countUp();
      io.unobserve(en.target);
    }), { threshold: .12 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  }

  renderList();
  route();
  onScroll();
})();
