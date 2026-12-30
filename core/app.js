(function () {
  var BASE = 'https://cf.shopee.com.my/file/';
  var SHOP = '342407154';
  var CATS = [['all','All'],['peg','Pegboard & workshop'],['chg','Chargers & cables'],['home','Kitchen & home'],['fish','Fishing'],['pet','Pets'],['food','Food'],['car','Car & engine'],['misc','More']];
  // [product id, cover image id, min price, max price, stock, category, name]
  var P = [
['55962367703','my-11134207-820ld-mreakhsguux0f4',15,15.9,48,'peg','Punch-Free Pegboard Panel'],
['54264974859','my-11134207-820l4-mr74bpcmpk3q1a',15,15.9,17,'peg','On-Desk Pegboard Base'],
['46318677140','my-11134207-820l8-mts3vx5rb8qre5',13,15,18,'peg','Pegboard Organizer for IKEA Skadis'],
['46009995119','my-11134207-820l9-mnvljwhry8sj82',7.9,7.9,3,'peg','Pliers Holder / Hanger'],
['54252812826','my-11134207-820lg-mi1d6q06zax454',9,9,2,'peg','Replaceable Modular Wall Hooks'],
['48103702301','my-11134207-820l7-mioc2qqzsfev78',59,59,2,'peg','Engine Head Parts Organizer (2 pcs)'],
['56215662666','my-11134201-820ld-muhpzt9hjmyo04',9,12,17,'chg','meselle Sphere MagSafe Charger Stand'],
['50071866357','my-11134207-820lf-mvoniohcritfc1',9.9,9.9,60,'chg','meselle Sphere Stand, Stable Support'],
['50215259884','my-11134207-820l4-muyulq1wbsaodf',9,12,30,'chg','meselle Magnetic Charger Stand'],
['49365218441','my-11134201-820l5-mwbgxnw05csu6e',8.9,8.9,27,'chg','meselle 3-in-1 Magnetic Charger Dock'],
['49102864289','my-11134201-820ld-mwbgwhqqcl54d9',2,8.9,38,'chg','3-in-1 Magnetic Charging Stand'],
['50712677380','my-11134207-820ld-mpto266hc3ya22',2,8.9,15,'chg','SabreDesign MagSafe Charging Stand'],
['57519490281','my-11134207-820li-muhox5r4or9f16',9,12,29,'chg','Apple Watch Creative Charging Stand'],
['45471727926','my-11134207-820ld-mvikrc5np3b5e8',17,17,3,'chg','meselle TE37 Inspired Apple Watch Stand'],
['27496177010','my-11134207-820lb-muywcknwgqv895',13.9,13.9,3,'chg','meselle Axis Apple Watch Stand'],
['43382268181','my-11134201-820lh-mwbh7svwhkw688',6,6,16,'chg','meselle Cable Holder for 20W Adapter'],
['48302664671','my-11134207-820lf-mhw8kczvslqabc',15,15,1,'chg','Portable Cable Winder Case'],
['48159274439','my-11134207-820l4-mnblhyjvffnn95',2.85,7.9,17,'chg','Desk Cable Clip Organiser'],
['49862471373','my-11134207-820la-mpm7jwzsim1894',3,3,12,'chg','Micro USB 2A Data Cable, 0.8 m'],
['28445671922','my-11134201-820lf-msgrmd4bbj0k25',3,7.9,50,'home','meselle Sink Waste Strainer'],
['57516963582','my-11134201-820lg-msgvy4l9igau37',2.9,17,30,'home','Reusable Sink Waste Strainer'],
['53115348686','my-11134207-820l9-mrfwpedgdd70aa',2.9,18,25,'home','Kitchen Sink Reusable Strainer'],
['53060166402','my-11134207-820lh-mo6x9sw9makh78',3,9.9,60,'home','Double Bowl Sink Food Strainer'],
['41785217307','my-11134207-820lc-muda35x2lvd1ba',3,13,20,'home','Foldable Sink Filter Net Basket'],
['47465786292','my-11134207-820lc-mrpr7eqnmvif1b',3,15.5,10,'home','meselle Dirty Utensil Drainer'],
['57609232426','my-11134207-820l6-mnb8i57bglj76a',15,15,3,'home','Spray Bottle Wall Hooks (3 pcs)'],
['57453718809','my-11134207-820lg-mioq678mh1ja7c',60,60,1,'home','Stackable Storage Organizer Box'],
['48320064086','my-11134207-820lf-muudwsfs5nup40',3,8,20,'home','Food Storage Sealing Clip'],
['48810124919','my-11134207-820l5-mnye9x1csu88bb',3.9,3.9,12,'home','Multi-Purpose Cup Coaster'],
['53502758978','my-11134207-820li-mhzypafzx24lab',9,9,1,'home','Weekly Pill Organizer Box'],
['27744769446','my-11134207-820lb-mnyjffad5a88ff',25,25,2,'home','F1 Tyre Vase'],
['57902761293','my-11134207-820li-mptipqm5w6xbc3',15,15,17,'fish','Belt Fishing Rod Holder'],
['45518489316','my-11134207-820ld-mtmbwc74tukl38',13,25,75,'fish','meselle Belt Rod Holder'],
['40885586290','my-11134207-820l8-muyur11w7m681a',15,15,12,'fish','meselle CASTER Belt-Clip Rod Holder'],
['43880846155','my-11134207-820li-mo6pyo72egao3e',3.9,18,28,'fish','Fishing Hook Holder Box'],
['50416075282','my-11134207-820l8-mrwztjc41ybpbf',13,13.5,10,'pet','Guinea Pig Stackable Fruit Plate'],
['45115723936','my-11134207-820l7-mrogwn590zd479',12,12,10,'pet','meselle Guinea Pig Eating Tray'],
['51516392350','my-11134201-820lc-ms5af0tu169z0a',7.9,15,13,'food','Dubai Chewy Cookie'],
['51616410703','my-11134201-820la-ms5hzrvum8sla6',5.5,9.9,44,'food','Mini Dubai Chewy Cookie'],
['57270045406','my-11134207-820lb-muu5wioc9rlz00',5.8,40,44,'food','Dubai Chewy Cookie, Pistachio Kunafa'],
['56170046147','my-11134207-820l7-muu8jlli09vtb5',40,40,1,'food','Dubai Chewy Cookie, Pistachio XL'],
['49601480796','my-11134207-820l5-mh35vy90lkp4eb',220,220,5,'car','S-OIL 5W-40 Fully Synthetic Engine Oil'],
['47051469088','my-11134207-820le-mgyyeza5njm362',220,220,5,'car','S-OIL Seven 5W-30 Engine Oil'],
['46402494710','my-11134207-820lc-mgyyezbrint5e6',240,240,5,'car','Honda Engine Oil and Filter Set'],
['58051457146','my-11134207-820l7-mh3abgy2jymm1c',40,40,5,'car','Honda Fit Oil Filter'],
['42126920681','my-11134207-820le-mhqd7kym90ck2e',15,15,2,'car','Perodua Cap Dust Cover Absorber'],
['53402649430','my-11134207-820l7-mhw7e6r9qxad9b',10,10,1,'car','Hydraulic Jack Release Valve Tool v3'],
['50069231783','my-11134207-820li-muamp5bni5mqfa',9.8,9.8,18,'misc','A6 Thermal AWB Label Roll, 350 pcs'],
['45760069630','my-11134207-820lc-mnx66ad6drt454',6.9,23,6,'misc','PS4 Controller Stand'],
['58153693347','my-11134207-820lh-mioestq99nggad',6,6,6,'misc','Mini Ruler Keychain'],
['52472485424','my-11134207-820le-mw1hvv20qrynca',0,0,0,'home','meselle Sliding Tray, Hidden Under Desk Storage']
  ];
  // custom size trays: [height mm, product id, price]
  var TR = [[10,'45813457861',8],[20,'54063400612',8],[30,'55213550980',9],[40,'56763554747',9],[50,'44913620745',10],[60,'55963625442',10],[70,'45414064190',10.5],[80,'57114056520',10.5],[90,'45364081690',11]];

  var HOME_CLS = { home: 'in', h2s_a: 'near', h2s_b: 'near hid', shop: 'far hid', s2h_a: 'far hid', s2h_b: 'far' };
  var SHOP_CLS = { home: 'far hid', h2s_a: 'far hid', h2s_b: 'far', shop: 'in', s2h_a: 'near', s2h_b: 'near hid' };
  var PITCH = 292;

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function rm(n) { return 'RM ' + n.toFixed(2); }
  function range(a, b) { if (!a) return 'See price on Shopee'; return a === b ? rm(a) : rm(a) + ' – ' + b.toFixed(2); }
  function link(id) { return 'https://shopee.com.my/product/' + SHOP + '/' + id; }
  function wrap(x) { return (((x + 180) % 360) + 360) % 360 - 180; }
  function layoutOf(n) {
    var rings = Math.max(1, Math.ceil(n / 17));
    var nR = Math.ceil(n / rings);
    var R = Math.max(330, nR * 200 / (2 * Math.PI));
    var halfH = ((rings - 1) / 2) * PITCH + 131;
    return {
      R: R, halfH: halfH,
      pos: function (i) {
        var ring = Math.floor(i / nR);
        var k = i - ring * nR;
        var inRing = Math.min(nR, n - ring * nR);
        return { a: (k / inRing) * 360 + ring * (180 / nR), y: (ring - (rings - 1) / 2) * PITCH };
      }
    };
  }

  // products
  var label = {};
  CATS.forEach(function (c) { label[c[0]] = c[1]; });
  var ALL = [{
    cat: 'peg', name: 'meselle Custom Size Tray & Cup', price: range(8, 11),
    img: BASE + 'my-11134207-820l5-mqlmo8dlz40b00', isTray: true, link: '',
    chips: TR.map(function (t) { return { label: t[0] + ' mm', sub: rm(t[2]), aria: 'Custom tray and cup, ' + t[0] + ' mm height, ' + rm(t[2]), link: link(t[1]) }; })
  }, {
    cat: 'misc', name: 'meselle Roller Stamp (your own design)', price: 'Custom order', img: '', isRoller: true, link: '', chips: []
  }, {
    cat: 'misc', name: 'meselle Plate Number Keychain', price: 'RM 5.00 each', img: 'data:image/jpeg;base64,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', isKey: true, link: '', chips: []
  }, {
    cat: 'chg', name: 'meselle Wrap Around', price: 'Price on WhatsApp', img: 'data:image/jpeg;base64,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', isWrap: true, link: '', chips: []
  }].concat(P.map(function (p) {
    return { cat: p[5], name: p[6], price: range(p[2], p[3]), img: BASE + p[1], isTray: false, link: link(p[0]), chips: [] };
  }));

  var st = { phase: 'home', hrx: -16, hry: 30, srx: -6, sry: 0, ssy: 0, tx: -22, ty: 32, mx: -22, my: 32, kx: -16, ky: 0, pi: 0, px: 0, py: 0, mode: 'rotate', cat: 'all' };
  var cur = null; // current product ring
  var wasDrag = false, drag = null, lastSel = -1, t1, t2;

  var homeGrp = $('homeGrp'), shopGrp = $('shopGrp'), homeUi = $('homeUi'), shopUi = $('shopUi'), veil = $('veil');
  var homeDrag = $('homeDrag'), shopDrag = $('shopDrag'), cylpos = $('cylpos'), sfloor = $('sfloor');

  // ---------- home scene ----------
  var F6 = '<div class="f f1"></div><div class="f f2"></div><div class="f f3"></div><div class="f f4"></div><div class="f f5"></div><div class="f f6"></div>';
  var F5 = '<div class="f f1"></div><div class="f f2"></div><div class="f f3"></div><div class="f f4"></div><div class="f f6"></div>';
  var PEG = '<div class="f f1 peg"></div><div class="f f2 peg"></div><div class="f f3"></div><div class="f f4"></div><div class="f f5"></div><div class="f f6"></div>';
  function box(cls, faces) { return '<div class="cb ' + cls + '">' + faces + '</div>'; }
  function letters(word, step, y, r, small) {
    return word.split('').map(function (ch, i) {
      return '<div class="ltw" style="transform: translateY(' + y + 'px) rotateY(' + (i * step) + 'deg) translateZ(' + r + 'px)"><span class="lt' + (small ? ' sm' : '') + '">' + ch + '</span></div>';
    }).join('');
  }
  // "meselle" repeated all the way round a circle; inward=true flips the letters to face the centre so the back of the ring reads too
  function wrapWord(r, y, inward, small, tone) {
    var pitch = small ? 36 : 52, unit = 'meselle  ';
    var n = Math.max(9, Math.round(2 * Math.PI * r / pitch / unit.length) * unit.length), out = '', i;
    for (i = 0; i < n; i++) {
      var ch = (inward ? 'ellesem  ' : unit).charAt(i % unit.length);
      if (ch === ' ') continue;
      out += '<div class="ltw" style="transform: translateY(' + y + 'px) rotateY(' + (i * 360 / n).toFixed(2) + 'deg) translateZ(' + r + 'px)' + (inward ? ' rotateY(180deg)' : '') + '"><span class="lt' + (small ? ' sm' : '') + '" style="' + (tone || '') + '">' + ch + '</span></div>';
    }
    return out;
  }
  // small floating stand (the new product) that turns slowly above the home structure
  function adStand() {
    var o = '', i, x;
    o += mBoxAd(130, 6, 90, 'translate3d(0,35px,0)');
    for (i = 0; i < 4; i++) {
      x = -62 + i * 41.3;
      o += mBoxAd(6, 76, 90, 'translate3d(' + x.toFixed(1) + 'px,0,0)');
    }
    return o;
  }
  function mBoxAd(w, h, d, tf) {
    return '<div class="cb cl-tan" style="--w:' + w + 'px;--h:' + h + 'px;--d:' + d + 'px;transform:' + tf + '">' + F6 + '</div>';
  }
  var units = [['k0', 'cl-dark', 'cl-tan'], ['k1', 'cl-tan', 'cl-dark'], ['k2', 'cl-dark', 'cl-cream'], ['k3', 'cl-tan', 'cl-dark']];
  var rings = '';
  for (var i = 0; i < 8; i++) rings += '<div class="ring" style="transform: rotateY(' + (i * 22.5) + 'deg)"></div>';
  rings += '<div class="ring" style="border-color: #D9B48C; transform: rotateX(90deg)"></div>';
  $('homeSpin').innerHTML =
    '<div class="floor"></div><div class="floor2"></div>' +
    box('slab sA cl-cream', PEG) + box('slab sB cl-cream', PEG) +
    units.map(function (u) {
      return '<div class="u ' + u[0] + '">' + box('tray ' + u[1], F5) + box('cup ' + u[2], F5) + box('hk1 cl-tan', F6) + box('hk2 cl-tan', F6) + '</div>';
    }).join('') +
    '<div class="sph">' + rings + '</div>' +
    '<div class="lring">' + letters('ESSENTIALS', 36, -300, 175, true) + '</div>' +
    box('fc fc1 cl-tan', F6) + box('fc fc2 cl-cream', F6) + box('fc fc3 cl-tan', F6) + box('fc fc4 cl-cream', F6) +
    box('fl1 cl-cream', F6) + box('fl2 cl-tan', F6) +
    '<div class="adwrap"><div class="adspin">' + adStand() + '<div class="lring">' + letters('NEW', 120, -80, 105, true) + '</div></div></div>';

  // floating cubes and columns around the product ring
  shopDrag.insertAdjacentHTML('beforeend',
    box('sf sf1 cl-tan', F6) + box('sf sf2 cl-cream', F6) + box('sf sf3 cl-tan', F6) + box('sf sf4 cl-cream', F6) +
    box('sfc1 cl-cream', F6) + box('sfc2 cl-tan', F6));

  function applyHome() {
    homeDrag.style.transform = 'rotateX(' + st.hrx + 'deg) rotateY(' + st.hry + 'deg)';
  }

  // ---------- product ring ----------
  // the chosen card is pulled out in front of the ring; the rest sit back and dim
  function cardTf(i, sel) {
    var p = cur.pos[i];
    return 'translateY(' + p.y + 'px) rotateY(' + p.a + 'deg) translateZ(' + (cur.L.R + (sel ? 70 : 0)) + 'px)' + '';
  }
  var holderEl = $('cards');
  function buildShop() {
    var list = ALL.filter(function (i) { return st.cat === 'all' || i.cat === st.cat; });
    var L = layoutOf(list.length);
    var pos = list.map(function (it, i) { return L.pos(i); });
    cur = { list: list, L: L, pos: pos, els: [] };
    var holder = $('cards');
    holder.innerHTML = '';
    list.forEach(function (it, i) {
      var el = document.createElement('div');
      el.className = 'card';
      el.style.transform = cardTf(i, false);
      el.innerHTML =
        '<div class="cf"><div style="position:relative;height:176px;flex:none;background:#EDE7DD;display:flex;align-items:center;justify-content:center">' +
        '<span aria-hidden="true" style="font-family:Montserrat,sans-serif;font-weight:800;font-size:72px;color:#D4C7B0">' + esc(it.name.replace(/^meselle\s+/i, '').charAt(0).toUpperCase()) + '</span>' +
        (it.img ? '<img src="' + esc(it.img) + '" alt="" loading="lazy" draggable="false" referrerpolicy="no-referrer" style="position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover" onerror="this.style.display=\'none\'">' : '') + '</div>' +
        '<div style="display:flex;flex-direction:column;gap:4px;padding:10px 12px;flex:1"><h3 class="cname">' + esc(it.name) + '</h3><span class="cprice">' + esc(it.price) + '</span></div></div>' +
        '<div class="cbk"><span>meselle</span></div>';
      el.addEventListener('click', function () { if (!wasDrag) snapTo(i); });
      holder.appendChild(el);
      cur.els.push(el);
    });
    $('sLetters').innerHTML = letters('PRODUCTS', 45, -(L.halfH + 100), Math.round(L.R * 0.7), false);
    var wr = Math.round(L.R + 60), wy = -Math.round(L.halfH + 40);
    $('sWrap').innerHTML = wrapWord(wr, wy, false, true, 'animation:none') + wrapWord(wr, wy, true, true, 'animation:none') +
      wrapWord(Math.round(L.R * 0.6), 0, true, false, 'opacity:0.16;animation:none');
    cylpos.style.transform = 'translateZ(' + (470 - Math.round(L.R)) + 'px)';
    sfloor.style.transform = 'translateY(' + Math.round(L.halfH + 24) + 'px) rotateX(90deg)';
    lastSel = -1;
  }

  function nearest() {
    var best = 1e12, sel = 0;
    cur.pos.forEach(function (p, i) {
      var arc = wrap(p.a + st.sry) * Math.PI / 180 * cur.L.R;
      var dy = p.y + st.ssy;
      var d = arc * arc + dy * dy;
      if (d < best) { best = d; sel = i; }
    });
    return sel;
  }

  function applyShop() {
    shopDrag.style.transform = 'translateY(' + st.ssy + 'px) rotateX(' + st.srx + 'deg) rotateY(' + st.sry + 'deg)';
    var sel = nearest();
    if (sel === lastSel) return;
    if (lastSel >= 0 && cur.els[lastSel]) {
      cur.els[lastSel].classList.remove('sel');
      cur.els[lastSel].style.transform = cardTf(lastSel, false);
    }
    cur.els[sel].classList.add('sel');
    cur.els[sel].style.transform = cardTf(sel, true);
    holderEl.classList.add('hasSel');
    lastSel = sel;
    var it = cur.list[sel];
    $('pTag').textContent = label[it.cat] + ' · ' + (sel + 1) + ' of ' + cur.list.length;
    $('pName').textContent = it.name;
    $('pPrice').textContent = it.price;
    var buy = $('pBuy');
    buy.hidden = it.isTray || !!it.isMade || !!it.isWrap || !!it.isKey || !!it.isRoller;
    buy.href = it.link || '#';
    buy.setAttribute('aria-label', 'Buy ' + it.name + ' on Shopee');
    $('pWa').href = 'https://wa.me/60179016630?text=' + encodeURIComponent("Hi meselle, I'd like to order: " + it.name);
    $('pCustom').hidden = !it.isTray;
    $('pMade').hidden = !it.isMade;
    $('pWrap').hidden = !it.isWrap;
    $('pKey').hidden = !it.isKey;
    $('pRoller').hidden = !it.isRoller;
    $('pPick').hidden = !it.isTray;
    var chips = $('pChips');
    chips.hidden = !it.isTray;
    chips.innerHTML = it.chips.map(function (ch) {
      return '<a class="pchip" href="' + esc(ch.link) + '" target="_blank" rel="noopener" aria-label="' + esc(ch.aria) + '"><span style="font-weight:600">' + esc(ch.label) + '</span><span style="font-size:12px;opacity:.8">' + esc(ch.sub) + '</span></a>';
    }).join('');
  }

  function snapTo(i) {
    var p = cur.pos[i];
    st.sry = -p.a + 360 * Math.round((st.sry + p.a) / 360);
    st.ssy = -p.y;
    shopDrag.classList.add('anim');
    applyShop();
  }

  function buildCats() {
    var box2 = $('cats');
    box2.innerHTML = '';
    CATS.forEach(function (c) {
      var n = c[0] === 'all' ? ALL.length : ALL.filter(function (i) { return i.cat === c[0]; }).length;
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'catbtn' + (st.cat === c[0] ? ' on' : '');
      b.textContent = c[1] + ' (' + n + ')';
      b.addEventListener('click', function () {
        st.cat = c[0];
        buildShop();
        var p = cur.pos[0];
        st.sry = 0; st.ssy = -p.y;
        shopDrag.classList.add('anim');
        applyShop();
        buildCats();
      });
      box2.appendChild(b);
    });
  }

  // ---------- page changes: zoom into the scene, swap while dark, fly into the other ----------
  var GRP = { home: homeGrp, shop: shopGrp, tray: $('trayGrp'), made: $('madeGrp'), pick: $('pickGrp'), wrap: $('wrapGrp'), key: $('keyGrp') };
  var UI = { home: homeUi, shop: shopUi, tray: $('trayUi'), made: $('madeUi'), pick: $('pickUi'), wrap: $('wrapUi'), key: $('keyUi') };
  function setIdle(mode) {
    st.phase = mode;
    Object.keys(GRP).forEach(function (k) {
      GRP[k].className = 'grp ' + (k === mode ? 'in' : 'far hid');
      UI[k].className = 'ui' + (k === mode ? '' : ' off');
    });
    veil.className = 'veil';
    $('glBox').classList.toggle('on', mode === 'made' || mode === 'pick' || mode === 'wrap' || mode === 'key');
    $('adBox').classList.toggle('on', mode === 'home');
    if (gv) gv.active = mode === 'made' || mode === 'pick' || mode === 'wrap' || mode === 'key';
    $('hero').setAttribute('data-view', mode);
    window.scrollTo(0, 0);
  }
  function setStep(from, to, step) {
    st.phase = 'go';
    Object.keys(GRP).forEach(function (k) {
      var c = 'far hid';
      if (k === from) c = step === 'a' ? 'near' : 'near hid';
      else if (k === to && step === 'b') c = 'far';
      GRP[k].className = 'grp ' + c;
      UI[k].className = 'ui off';
    });
    veil.className = 'veil on';
    $('glBox').classList.remove('on'); $('adBox').classList.remove('on');
  }
  function prepare(from, to) {
    if (to === 'shop' && from === 'home') {
      st.srx = -6; st.sry = 0; st.ssy = -cur.pos[0].y;
      shopDrag.classList.remove('anim');
      applyShop();
    } else if (to === 'home') {
      st.hrx = -16; st.hry = 30; applyHome();
    } else if (to === 'tray') {
      st.tx = -22; st.ty = 32; st.px = 0; st.py = 0; applyTray();
    } else if (to === 'pick') {
      pkKey = -3; applyPick();
    } else if (to === 'made') {
      madeCam = true; applyMade();
    } else if (to === 'wrap') {
      wrapCam = true; applyWrap();
    } else if (to === 'key') {
      kCam = true; applyKey();
    }
  }
  // zoom into the current scene, swap while the screen is dark, fly into the next one
  function go(to) {
    var from = st.phase;
    if (!GRP[from] || from === to) return;
    if (to !== 'made' && to !== 'key') ownBtn.hidden = true;
    clearTimeout(t1); clearTimeout(t2);
    setStep(from, to, 'a');
    t1 = setTimeout(function () {
      setStep(from, to, 'b');
      t2 = setTimeout(function () {
        // a short window can leave the old page scrolled down (the page buttons sit low); the next page must start at the top
        Array.prototype.forEach.call(document.querySelectorAll('section'), function (s) { s.scrollTop = 0; });
        prepare(from, to);
        setIdle(to);
      }, 60);
    }, 800);
  }

  // ---------- dragging ----------
  var stage = $('stage');
  stage.addEventListener('pointerdown', function (e) {
    wasDrag = false;
    drag = { x: e.clientX, y: e.clientY, id: e.pointerId, moved: false, hrx: st.hrx, hry: st.hry, sry: st.sry, ssy: st.ssy, tx: st.tx, ty: st.ty, mx: st.mx, my: st.my, px: st.px, py: st.py, kx: st.kx, ky: st.ky };
  });
  stage.addEventListener('pointermove', function (e) {
    if (!drag) return;
    var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.moved) {
      if (Math.sqrt(dx * dx + dy * dy) < 6) return;
      drag.moved = true; wasDrag = true;
      try { stage.setPointerCapture(drag.id); } catch (err) {}
    }
    if (st.phase === 'home') {
      st.hry = drag.hry + dx * 0.4;
      st.hrx = Math.max(-70, Math.min(70, drag.hrx - dy * 0.3));
      applyHome();
    } else if (st.phase === 'tray') {
      if (st.mode === 'move') { st.px = drag.px + dx; st.py = drag.py + dy; } else {
      st.ty = drag.ty + dx * 0.5;
      st.tx = Math.max(-80, Math.min(80, drag.tx - dy * 0.4)); }
      applyTray();
    } else if (st.phase === 'shop') {
      shopDrag.classList.remove('anim');
      st.sry = drag.sry + dx * 0.35;
      st.ssy = Math.max(-cur.L.halfH, Math.min(cur.L.halfH, drag.ssy + dy));
      applyShop();
    }
  });
  function endDrag() {
    var d = drag;
    drag = null;
    if (d && d.moved && st.phase === 'shop') snapTo(nearest());
  }
  var wheelT = 0;
  stage.addEventListener('wheel', function (e) {
    if (st.phase !== 'shop') return;
    e.preventDefault();
    shopDrag.classList.remove('anim');
    if (e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) st.sry -= (e.deltaX || e.deltaY) * 0.25;
    else st.ssy = Math.max(-cur.L.halfH, Math.min(cur.L.halfH, st.ssy - e.deltaY * 0.9));
    applyShop(); clearTimeout(wheelT); wheelT = setTimeout(function () { snapTo(nearest()); }, 260);
  }, { passive: false });
  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);


  // ---------- movable floating blocks on the front page: drag one anywhere, it keeps spinning there ----------
  var homeFloat = document.createElement('div'); homeFloat.className = 'flt0'; homeDrag.appendChild(homeFloat);
  var movables = [], mo = null, MKEY = 'meselle-blocks';
  (function () {
    var saved = {}; try { saved = JSON.parse(localStorage.getItem(MKEY) || '{}') || {}; } catch (e) {}
    var spin = $('homeSpin');
    ['fc1', 'fc2', 'fc3', 'fc4', 'fl1', 'fl2', 'adwrap'].forEach(function (k, i) {
      var el = spin.querySelector('.' + k); if (!el) return;
      var m = new DOMMatrix(getComputedStyle(el).transform), pos = [m.m41, m.m42, m.m43];
      var mv = document.createElement('div'); mv.className = 'mvo'; mv.setAttribute('data-k', k);
      var halo = document.createElement('div'); halo.className = 'mvh'; mv.appendChild(halo);
      if (k === 'adwrap') { el.style.transform = 'scale(1.35)'; mv.appendChild(el); }
      else {
        var sp = document.createElement('div'); sp.className = 'mvs'; sp.style.animationDuration = (9 + i * 2) + 's'; sp.style.setProperty('--k', k.indexOf('fl') === 0 ? 1.5 : 1.9);
        el.style.transform = 'none'; sp.appendChild(el); mv.appendChild(sp);
      }
      mv.dataset.x0 = pos[0]; mv.dataset.y0 = pos[1]; mv.dataset.z0 = pos[2];
      var p = saved[k] || pos; setPos(mv, p[0], p[1], p[2]);
      homeFloat.appendChild(mv); movables.push(mv);
    });
  })();
  function setPos(mv, x, y, z) { mv.dataset.x = x; mv.dataset.y = y; mv.dataset.z = z; mv.style.transform = 'translate3d(' + x + 'px,' + y + 'px,' + z + 'px)'; }
  function saveBlocks() { var o = {}; movables.forEach(function (m) { o[m.getAttribute('data-k')] = [+m.dataset.x, +m.dataset.y, +m.dataset.z]; }); try { localStorage.setItem(MKEY, JSON.stringify(o)); } catch (e) {} }
  stage.addEventListener('pointerdown', function (e) {
    if (st.phase !== 'home') return;
    var t = e.target.closest && e.target.closest('.mvo'); if (!t) return;
    e.stopPropagation(); e.preventDefault();
    mo = { el: t, x: e.clientX, y: e.clientY, px: +t.dataset.x, py: +t.dataset.y, pz: +t.dataset.z, id: e.pointerId };
    t.classList.add('grab'); try { stage.setPointerCapture(e.pointerId); } catch (err) {}
  }, true);
  window.addEventListener('pointermove', function (e) {
    if (!mo) return;
    var hs = new DOMMatrix(getComputedStyle(document.querySelector('#homeGrp .hsc')).transform).a || 1;
    var dx = (e.clientX - mo.x) / hs, dy = (e.clientY - mo.y) / hs;
    var a = st.hrx * Math.PI / 180, b = st.hry * Math.PI / 180;
    var y1 = dy * Math.cos(a), z1 = -dy * Math.sin(a);
    var lx = dx * Math.cos(b) - z1 * Math.sin(b), lz = dx * Math.sin(b) + z1 * Math.cos(b);
    var cl = function (v) { return Math.max(-650, Math.min(650, v)); };
    setPos(mo.el, Math.round(cl(mo.px + lx)), Math.round(cl(mo.py + y1)), Math.round(cl(mo.pz + lz)));
  });
  function endMo() { if (!mo) return; mo.el.classList.remove('grab'); mo = null; saveBlocks(); }
  window.addEventListener('pointerup', endMo); window.addEventListener('pointercancel', endMo);
  $('hReset').addEventListener('click', function () { movables.forEach(function (m) { setPos(m, +m.dataset.x0, +m.dataset.y0, +m.dataset.z0); }); saveBlocks(); });

  // ---------- scale helpers: grid floor, dimension labels, bank card for comparison ----------
  var SCM = 1.5; // fixed pixels per millimetre, so a bigger size really looks bigger
  function dlab(k, txt, x, y, z, rx, ry, act) {
    return '<div class="dl' + (act === k ? ' act' : '') + '" style="transform:translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,' + z.toFixed(1) + 'px) rotateY(' + (-ry) + 'deg) rotateX(' + (-rx) + 'deg) translateZ(90px) translate(-50%,-50%)">' + txt + '</div>';
  }
  function dbar(k, w, h, tf, act) {
    return '<div class="dbar' + (act === k ? ' act' : '') + '" style="width:' + w.toFixed(1) + 'px;height:' + h.toFixed(1) + 'px;left:' + (-w / 2).toFixed(1) + 'px;top:' + (-h / 2).toFixed(1) + 'px;transform:' + tf + '"></div>';
  }
  function annot(wm, dm, hm, rx, ry, act, cup, card) {
    var W = wm * SCM, D = dm * SCM, H = hm * SCM, o = '';
    var yb = H / 2 + 10;
    o += dbar('w', W, 2, 'translate3d(0,' + yb + 'px,' + (D / 2 + 10) + 'px)', act);
    o += dlab('w', (cup ? 'Ø ' : '') + wm + ' mm', 0, yb + 18, D / 2 + 22, rx, ry, act);
    if (!cup) {
      o += dbar('d', D, 2, 'translate3d(' + (W / 2 + 10) + 'px,' + yb + 'px,0) rotateY(90deg)', act);
      o += dlab('d', dm + ' mm', W / 2 + 78, yb + 10, 0, rx, ry, act);
    }
    o += dbar('h', 2, H, 'translate3d(' + (-W / 2 - 10) + 'px,0,' + (D / 2 + 10) + 'px)', act);
    o += dlab('h', hm + ' mm', -W / 2 - 44, 0, D / 2 + 10, rx, ry, act);
    if (card) {
      var cw = 54 * SCM, cl = 86 * SCM;
      o += '<div class="dcard" style="width:' + cw.toFixed(1) + 'px;height:' + cl.toFixed(1) + 'px;left:' + (-cw / 2).toFixed(1) + 'px;top:' + (-cl / 2).toFixed(1) + 'px;transform:translate3d(' + (-W / 2 - cw / 2 - 36) + 'px,' + (H / 2 + 1) + 'px,' + (D / 2 - cl / 2) + 'px) rotateX(90deg)"><span>Bank card<br>86 × 54 mm</span></div>';
    }
    return o;
  }
  function gridCss(y) {
    var g = 400 * SCM;
    return 'width:' + g + 'px;height:' + g + 'px;left:' + (-g / 2) + 'px;top:' + (-g / 2) + 'px;transform:translateY(' + y + 'px) rotateX(90deg)';
  }
  // ---------- tray designer ----------
  var SC = SCM; // pixels per millimetre in the 3D preview (shared fixed scale)
  var trayDrag = $('trayDrag');
  var tray = { h: 40, w: 120, d: 50 };
  var TRAY_ID = {}, TRAY_PRICE = {};
  TR.forEach(function (t) { TRAY_ID[t[0]] = t[1]; TRAY_PRICE[t[0]] = t[2]; });
  // sizes sold on each height listing
  function avail(h) {
    var w = [], i;
    for (i = 60; i <= (h >= 60 ? 240 : 200); i += 20) w.push(i);
    return { w: w, d: h >= 70 ? [10, 20, 30, 40, 50, 60, 80, 100] : [10, 20, 30, 40, 50, 60, 70, 80, 90, 100] };
  }
  function nearestIn(list, v) {
    var best = list[0];
    list.forEach(function (x) { if (Math.abs(x - v) < Math.abs(best - v)) best = x; });
    return best;
  }
  trayDrag.insertAdjacentHTML('beforeend',
    '<div class="tfloor" id="tFloor"></div><div class="dgrid" id="tGrid"></div><div id="tAnn" style="position:absolute;left:0;top:0;transform-style:preserve-3d"></div>' +
    '<div class="cb cl-cream" id="tPanel">' + PEG + '</div>' +
    '<div class="cb cl-tan" id="tBase">' + F6 + '</div>' +
    '<div class="cb cl-tan" id="tFront">' + F6 + '</div>' +
    '<div class="cb cl-tan" id="tBack">' + F6 + '</div>' +
    '<div class="cb cl-tan" id="tLeft">' + F6 + '</div>' +
    '<div class="cb cl-tan" id="tRight">' + F6 + '</div>');
  var trayAct = '', trayT;
  function flashTray(k) { trayAct = k; clearTimeout(trayT); trayT = setTimeout(function () { trayAct = ''; applyTray(); }, 1500); }
  var segBox = $('tHeights');
  TR.forEach(function (t) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'segb';
    b.textContent = t[0];
    b.setAttribute('data-h', t[0]);
    b.setAttribute('aria-label', 'Height ' + t[0] + ' mm');
    b.addEventListener('click', function () {
      tray.h = t[0];
      var a = avail(tray.h);
      tray.w = nearestIn(a.w, tray.w);
      tray.d = nearestIn(a.d, tray.d);
      flashTray('h');
      applyTray();
    });
    segBox.appendChild(b);
  });
  $('tW').addEventListener('input', function () { tray.w = avail(tray.h).w[+this.value]; flashTray('w'); applyTray(); });
  $('tD').addEventListener('input', function () { tray.d = avail(tray.h).d[+this.value]; flashTray('d'); applyTray(); });
  function setBox(id, w, h, d, x, y, z) {
    var el = $(id);
    el.style.setProperty('--w', w + 'px');
    el.style.setProperty('--h', h + 'px');
    el.style.setProperty('--d', d + 'px');
    el.style.transform = 'translate3d(' + x + 'px,' + y + 'px,' + z + 'px)';
  }
  function applyTray() {
    var a = avail(tray.h);
    var W = tray.w * SC, D = tray.d * SC, H = tray.h * SC, t = Math.max(4, 2.4 * SC);
    setBox('tBase', W, t, D, 0, H / 2 - t / 2, 0);
    setBox('tFront', W, H, t, 0, 0, D / 2 - t / 2);
    setBox('tBack', W, H, t, 0, 0, -D / 2 + t / 2);
    setBox('tLeft', t, H, Math.max(1, D - 2 * t), -W / 2 + t / 2, 0, 0);
    setBox('tRight', t, H, Math.max(1, D - 2 * t), W / 2 - t / 2, 0, 0);
    var PAN = 240 * SCM; // pegboard panel is a fixed 24 cm x 24 cm
    setBox('tPanel', PAN, PAN, 8, 0, Math.round(H / 2 + 24 - PAN / 2), -D / 2 - 5);
    $('tFloor').style.transform = 'translateY(' + Math.round(H / 2 + 62) + 'px) rotateX(90deg)';
    $('tAnn').innerHTML = annot(tray.w, tray.d, tray.h, st.tx, st.ty, trayAct, false, false);
    $('tGrid').style.cssText = gridCss(Math.round(H / 2 + 8));
    trayDrag.style.transform = 'rotateX(' + st.tx + 'deg) rotateY(' + st.ty + 'deg)';
    $('trayGrp').firstChild.style.translate = st.px + 'px ' + st.py + 'px';
    var sw = $('tW'), sd = $('tD');
    sw.max = a.w.length - 1; sw.value = a.w.indexOf(tray.w);
    sd.max = a.d.length - 1; sd.value = a.d.indexOf(tray.d);
    sw.setAttribute('aria-valuetext', tray.w + ' millimetres');
    sd.setAttribute('aria-valuetext', tray.d + ' millimetres');
    $('tWv').textContent = tray.w + ' mm';
    $('tDv').textContent = tray.d + ' mm';
    $('tHv').textContent = tray.h + ' mm';
    $('tPrice').textContent = rm(TRAY_PRICE[tray.h]);
    $('tVar').textContent = 'On Shopee, open the ' + tray.h + ' mm height listing and pick the variation “' + tray.w + 'mm,' + tray.d + 'mm”.';
    $('tBuy').href = link(TRAY_ID[tray.h]);
    Array.prototype.forEach.call(segBox.children, function (b) {
      b.setAttribute('aria-pressed', String(+b.getAttribute('data-h') === tray.h));
    });
  }
  $('pCustom').addEventListener('click', function () { made.shape = 'tray'; Object.keys(DEFAULTS.tray).forEach(function (k) { made[k] = DEFAULTS.tray[k]; }); madeCam = true; go('made'); });
  $('tBackBtn').addEventListener('click', function () { go('shop'); });
  $('tLeft2').addEventListener('click', function () { st.ty -= 30; applyTray(); });
  $('tRight2').addEventListener('click', function () { st.ty += 30; applyTray(); });

  // ---------- WebGL viewer shared by the designer, the picker and the wrap-around viewer ----------
  var gv = null, av = null, glFail = false, decoded = {};
  function dec(k) { if (!decoded[k]) decoded[k] = GLV.decode(MODELS[k]); return decoded[k]; }
  function ensureGL() {
    if (gv || glFail) return gv;
    try { gv = new GLV.Viewer($('glc'), { yaw: 0.7, pitch: 0.42, dist: 400, minD: 60, maxD: 1500 }); } catch (e) { gv = null; }
    if (!gv || !gv.ok) { glFail = true; gv = null; $('glNo').hidden = false; }
    return gv;
  }
  function setLabels(list, act) {
    var box = $('glLab'), v = gv; if (!v) return;
    box.innerHTML = '';
    v.labels = list.map(function (L) {
      var el = document.createElement('div'); el.className = 'dl' + (act && act === L.k ? ' act' : ''); el.textContent = L.txt; el.style.visibility = 'hidden'; box.appendChild(el);
      return { el: el, p: L.p, ref: !!L.ref };
    });
  }
  function fit(W, D, H, cy, extra) {
    var span = Math.max(Math.sqrt(W * W + D * D), H, extra || 0);
    var nar = $('glc').clientWidth < 700 ? 1.6 : 1;
    return { yaw: 0.9, pitch: 0.4, dist: Math.max(170, span * 1.55 + 50) * nar, t: [0, cy, 0] };
  }
  function r1(x) { return Math.round(x * 10) / 10; }
  var camWant = null;

  // ---- owner-only 3MF export (open the site once with ?owner to switch it on) ----
  var OWNER = false;
  try { if (/[?&]owner\b/.test(location.search)) localStorage.setItem('meselle-owner', '1'); OWNER = localStorage.getItem('meselle-owner') === '1'; } catch (e) { OWNER = /[?&]owner\b/.test(location.search); }
  var ownBtn = document.createElement('button');
  ownBtn.id = 'ownExp'; ownBtn.type = 'button'; ownBtn.hidden = true; ownBtn.textContent = 'Download 3MF (owner)';
  ownBtn.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);top:84px;z-index:50;padding:9px 16px;border-radius:99px;border:1px solid rgba(245,241,235,.5);background:rgba(20,20,22,.85);color:#f5f1eb;font:600 13px/1 inherit;cursor:pointer';
  document.body.appendChild(ownBtn);
  var expData = null;
  function crc32(u8) { var t = crc32.t; if (!t) { t = crc32.t = new Uint32Array(256); for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } } var c2 = 0xFFFFFFFF; for (var i = 0; i < u8.length; i++) c2 = t[(c2 ^ u8[i]) & 255] ^ (c2 >>> 8); return (c2 ^ 0xFFFFFFFF) >>> 0; }
  function zipStore(files) {
    var enc = new TextEncoder(), chunks = [], cd = [], off = 0;
    function u16(v) { return [v & 255, (v >> 8) & 255]; } function u32(v) { return [v & 255, (v >> 8) & 255, (v >> 16) & 255, (v >>> 24) & 255]; }
    files.forEach(function (f) {
      var nm = enc.encode(f[0]), d = enc.encode(f[1]), c = crc32(d);
      var lh = new Uint8Array([0x50, 0x4b, 3, 4].concat(u16(20), u16(0), u16(0), u16(0), u16(0x21), u32(c), u32(d.length), u32(d.length), u16(nm.length), u16(0)));
      chunks.push(lh, nm, d);
      cd.push(new Uint8Array([0x50, 0x4b, 1, 2].concat(u16(20), u16(20), u16(0), u16(0), u16(0), u16(0x21), u32(c), u32(d.length), u32(d.length), u16(nm.length), u16(0), u16(0), u16(0), u16(0), u32(0), u32(off))), nm);
      off += lh.length + nm.length + d.length;
    });
    var cdSize = 0; cd.forEach(function (c) { cdSize += c.length; });
    var end = new Uint8Array([0x50, 0x4b, 5, 6].concat(u16(0), u16(0), u16(files.length), u16(files.length), u32(cdSize), u32(off), u16(0)));
    return new Blob(chunks.concat(cd, [end]), { type: 'model/3mf' });
  }
  function build3mf(ex) {
    var map = {}, V = [], T = [], mnY = 1e9;
    function xf(m, p) { return [m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12], m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13], m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14]]; }
    var I = MS.T(0, 0, 0);
    if (!ex.flat) ex.parts.forEach(function (p) { var m = p.mat || I; for (var i = 0; i < p.pos.length; i += (p.stride || 5)) mnY = Math.min(mnY, xf(m, [p.pos[i], p.pos[i + 1], p.pos[i + 2]])[1]); });
    ex.parts.forEach(function (p) {
      var m = p.mat || I, loc = [], i;
      for (i = 0; i < p.pos.length; i += (p.stride || 5)) {
        var q = xf(m, [p.pos[i], p.pos[i + 1], p.pos[i + 2]]), o = ex.flat ? [q[0], q[1], q[2] + ex.dz] : [q[0], -q[2], q[1] - mnY];
        var key = Math.round(o[0] * 1000) + ',' + Math.round(o[1] * 1000) + ',' + Math.round(o[2] * 1000);
        if (map[key] === undefined) { map[key] = V.length; V.push(o); }
        loc.push(map[key]);
      }
      for (i = 0; i < p.idx.length; i += 3) { var a = loc[p.idx[i]], b = loc[p.idx[i + 1]], c = loc[p.idx[i + 2]]; if (a !== b && b !== c && a !== c) T.push([a, b, c]); }
    });
    var vol = 0; T.forEach(function (t) { var A = V[t[0]], B = V[t[1]], C = V[t[2]]; vol += A[0] * (B[1] * C[2] - B[2] * C[1]) - A[1] * (B[0] * C[2] - B[2] * C[0]) + A[2] * (B[0] * C[1] - B[1] * C[0]); });
    if (vol < 0) T = T.map(function (t) { return [t[0], t[2], t[1]]; });
    var x = ['<?xml version="1.0" encoding="UTF-8"?><model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02"><metadata name="Title">' + ex.name + '</metadata><resources><object id="1" type="model"><mesh><vertices>'];
    V.forEach(function (v) { x.push('<vertex x="' + v[0].toFixed(3) + '" y="' + v[1].toFixed(3) + '" z="' + v[2].toFixed(3) + '"/>'); });
    x.push('</vertices><triangles>'); T.forEach(function (t) { x.push('<triangle v1="' + t[0] + '" v2="' + t[1] + '" v3="' + t[2] + '"/>'); });
    x.push('</triangles></mesh></object></resources><build><item objectid="1"/></build></model>');
    return zipStore([
      ['[Content_Types].xml', '<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>'],
      ['_rels/.rels', '<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>'],
      ['3D/3dmodel.model', x.join('')]
    ]);
  }
  ownBtn.addEventListener('click', function () {
    if (!expData) return;
    if (expData.lazy) { var lz = expData.lazy; expData.parts = lz.call(expData); }
    var blob = build3mf(expData), a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = expData.file + '.3mf'; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  });
  function setExport(ex) {
    expData = ex; var pub = !!(ex && ex.pub);
    ownBtn.hidden = !(ex && (OWNER || pub));
    ownBtn.textContent = pub ? 'Download 3MF' : 'Download 3MF (owner)';
  }

  function pbox(ps) {
    var mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
    ps.forEach(function (p) {
      var m = p.mat || MS.T(0, 0, 0), a = p.pos, i, k;
      for (i = 0; i < a.length; i += (p.stride || 5)) for (k = 0; k < 3; k++) { var v = m[k] * a[i] + m[4 + k] * a[i + 1] + m[8 + k] * a[i + 2] + m[12 + k]; if (v < mn[k]) mn[k] = v; if (v > mx[k]) mx[k] = v; }
    });
    return { mn: mn, mx: mx };
  }
  // every group of parts turns on its own spot, about its own vertical axis
  function setSpin(v, parts, groups) {
    v.sg = (groups || []).map(function (g) {
      var b = pbox(g.i.map(function (i) { return parts[i]; }));
      return { i: g.i, w: g.w, a: g.a0 || 0, cx: (b.mn[0] + b.mx[0]) / 2, cz: (b.mn[2] + b.mx[2]) / 2, base: g.i.map(function (i) { return parts[i].mat || MS.T(0, 0, 0); }) };
    });
    v.lt = 0;
    v.tick = v.sg.length ? function (now) {
      var dt = v.lt ? Math.min(0.05, (now - v.lt) / 1000) : 0; v.lt = now;
      v.sg.forEach(function (g) {
        g.a += g.w * dt;
        var M = MS.mul(MS.T(g.cx, 0, g.cz), MS.mul(MS.RY(g.a), MS.T(-g.cx, 0, -g.cz)));
        g.i.forEach(function (pi, j) { if (v.parts[pi]) v.parts[pi].mat = MS.mul(M, g.base[j]); });
      });
      v.dirty = true;
    } : null;
  }
  var ru = { on: false, pts: [], hv: null, el: null, hvT: 0 };
  function sendScene(parts, lines, labs, cam, act, auto, spin) {
    var v = ensureGL(); if (!v) return;
    if (!spKeep) spHide();
    v.refBox = null; v.refIdx = -1; v.refCard = null;
    if (ru.on && st.phase !== 'made') rulerOff(); else rulerClear();
    v.setParts(parts); setSpin(v, parts, spin);
    // start a drag ON the product to move it, anywhere else to turn the view
    parts.forEach(function (q, n) {
      if (n === 0 || q._bb) return;
      var mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9], a = q.pos, i, k;
      for (i = 0; i < a.length; i += (q.stride || 5)) for (k = 0; k < 3; k++) { if (a[i + k] < mn[k]) mn[k] = a[i + k]; if (a[i + k] > mx[k]) mx[k] = a[i + k]; }
      q._bb = [mn, mx];
    });
    v.onGrab = function (x, y) {
      for (var n = 1; n < parts.length; n++) {
        var q = parts[n], vp = v.parts[n]; if (!q._bb || !vp || q.nohit) continue;
        var m = vp.mat, x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, ok = true;
        for (var c = 0; c < 8; c++) {
          var px = q._bb[c & 1 ? 1 : 0][0], py = q._bb[c & 2 ? 1 : 0][1], pz = q._bb[c & 4 ? 1 : 0][2];
          var sp = v.project([m[0] * px + m[4] * py + m[8] * pz + m[12], m[1] * px + m[5] * py + m[9] * pz + m[13], m[2] * px + m[6] * py + m[10] * pz + m[14]]);
          if (!sp) { ok = false; break; }
          x0 = Math.min(x0, sp[0]); x1 = Math.max(x1, sp[0]); y0 = Math.min(y0, sp[1]); y1 = Math.max(y1, sp[1]);
        }
        if (ok && x > x0 - 4 && x < x1 + 4 && y > y0 - 4 && y < y1 + 4) return { pan: true };
      }
      return null;
    };
    v.onDrag = function (o, dx, dy) { v.pan(dx, dy); };
    v.onDrop = null; v.setLines(lines); setLabels(labs, act);
    v.auto = auto || 0; v.noPan = false;
    if (cam && camWant !== false) { v.reset(cam); }
    camWant = null; v.dirty = true;
  }

  // ---------- made-to-order designer ----------
  var made = { txt: 'HELLO', bs: 'full', peg: 1, shape: 'stand', w: 85, d: 45, h: 80, tp: 45, s: 20, f: 10, t: 6, div: 2, n: 3, tex: 'reed', ps: 22, cr: 8, peak: 'back', col: 'white', qty: 1, note: '' };
  var LIMS = {
    stand: { w: [40, 300], d: [30, 300], h: [40, 250] }, tray: { w: [108, 400], d: [30, 300], h: [14, 200] },
    balloon: { w: [40, 600], d: [8, 50], h: [40, 220] }, divided: { w: [108, 400], d: [40, 300], h: [14, 200] }, raiser: { w: [90, 400], d: [20, 300], h: [25, 250] }, cup: { w: [68, 200], d: [30, 200], h: [20, 250] }
  };
  var SHAPES = [['stand', 'Stand'], ['tray', 'Tray'], ['cup', 'Cup'], ['divided', 'Divided tray'], ['raiser', 'Cabinet raiser'], ['balloon', 'Balloon letters']];
  // products that live in their own files (products/*.js) register themselves in MZ; the core only talks to them through this door
  MZ.core = { dec: dec, MS: MS, GLV: GLV, MODELS: MODELS, balloonGeo: balloonGeo, refresh: function () { applyMade(); } };
  MZ.products.forEach(function (pr) { if (pr.custom !== false) SHAPES.push([pr.id, pr.name]); });
  function isBalS(s) { return s === 'balloon'; }
  var TEXN = { solid: 'Smooth', reed: 'Flute ribbed', diag: 'Diagonal gear', hex: 'Mech modern', diamond: 'Diamond', wave: 'Spiral wave' };
  var COLN = { black: 'Black', white: 'White', grey: 'Grey', tan: 'Tan', gold: 'Gold', rose: 'Rose gold', silver: 'Silver', blue: 'Blue', purple: 'Purple', red: 'Red', green: 'Green', pink: 'Pink' }, SILK = [['gold', 'Gold'], ['rose', 'Rose gold'], ['silver', 'Silver'], ['pink', 'Pink'], ['blue', 'Blue'], ['purple', 'Purple'], ['red', 'Red'], ['green', 'Green']], BASIC = [['black', 'Black'], ['white', 'White'], ['grey', 'Grey'], ['tan', 'Tan']], colMode = '';
  function standSw() { return made.s; }
  function minStandW() { return 40; }
  function limOf(k) { var PL = MZ.get(made.shape); if (PL) return PL.limits(made)[k]; return (LIMS[made.shape] || LIMS.tray)[k]; }
  function madeName() { var PL = MZ.get(made.shape); if (PL) return PL.title(made); return made.shape === 'balloon' ? 'balloon letters' : made.shape === 'cup' ? 'cup' : made.shape === 'divided' ? 'divided tray' : made.shape === 'stand' ? 'multipurpose stand' : made.shape === 'raiser' ? 'cabinet raiser' : 'tray'; }
  function madeDims() {
    var PL = MZ.get(made.shape); if (PL) return PL.dims(made);
    if (made.shape === 'balloon') return 'text "' + String(made.txt || '').toUpperCase() + '", letter height ' + made.h + ' mm, ' + (made.d * 2) + ' mm thick, ' + (made.bs === 'full' ? 'full balloon (puffed on both sides)' : 'flat back, puffed front') + ', for silk filament';
    if (made.shape === 'raiser') return 'width ' + made.w + ' mm, depth ' + made.d + ' mm, height ' + made.h + ' mm, corner radius ' + made.cr + ' mm, wall 3.5 mm, fixed 35 mm wide bottom feet, open front and back, stands on its feet with the arch on top';
    if (made.shape === 'stand') return 'width ' + made.w + ' mm (front view), base ' + made.d + ' mm and top ' + made.tp + ' mm (side view), height ' + made.h + ' mm, one slot ' + made.s + ' mm wide with its floor ' + made.f + ' mm from the bottom';
    return made.w + ' x ' + made.d + ' x ' + made.h + ' mm (W x D x H)' + (made.shape === 'tray' || made.shape === 'cup' || made.shape === 'divided' ? ', meselle design, hooks ' + madeGap + ' mm apart on the pegboard holes' + (madeLock ? ', with the real snap lock (' + madeLock + ' lock' + (madeLock > 1 ? 's' : '') + ' under the hooks)' : '') : ', wall ' + made.t + ' mm');
  }
  function madeExtra() {
    var e = '', PL = MZ.get(made.shape); if (PL) return (PL.extra ? PL.extra(made) : '') + (PL.use && PL.use.col === false ? ', ' + (PL.matText || 'standard colour') : ', colour ' + COLN[made.col].toLowerCase());
    if (made.shape === 'divided') e += ', ' + made.div + ' divider' + (made.div > 1 ? 's' : '');
    if (made.shape === 'stand') e += ', ' + TEXN[made.tex].toLowerCase() + ' outer shape' + (made.tex === 'solid' ? '' : ' (' + ({ 8: 'small', 14: 'medium', 22: 'big', 36: 'huge' }[made.ps] || 'big') + ' pattern)') + ', corner radius ' + made.cr + ' mm';
    else if (made.shape === 'divided') e += ', your meselle tray hooks';
    return e + ', colour ' + COLN[made.col].toLowerCase();
  }
  function madeMsg() {
    var m = "Hi meselle, I'd like a made-to-order " + madeName() + ': ' + madeDims() + madeExtra();
    m += ', qty ' + made.qty + '.';
    if (made.shape === 'raiser' || isBalS(made.shape) || (MZ.get(made.shape) && MZ.get(made.shape).askPrice)) m += ' Could you tell me the price please?';
    if (made.note) m += ' Note: ' + made.note;
    return m;
  }
  function clampN(v, lo, hi) { v = Math.round(+v); if (isNaN(v)) v = lo; return Math.max(lo, Math.min(hi, v)); }
  var madeT, madeCam = true;
  function flashMade(k) {
    made.act = k;
    clearTimeout(madeT);
    madeT = setTimeout(function () { made.act = ''; applyMade(); }, 1500);
  }
  function glPhase() { return st.phase === 'go' || st.phase === 'made' || st.phase === 'pick' || st.phase === 'wrap' || st.phase === 'key'; }
  var balT = 0, balCache = null, madeFine = false, resT = 0, madeGap = 0, madeLock = 0, lockParts = [], divParts = [];

  // ---------- balloon letters: inflated, wrinkled, silk-friendly 3D letters ----------
  function bhash(x, y) { var n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); }
  function bnoise(x, y) {
    var xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    var a = bhash(xi, yi), b = bhash(xi + 1, yi), c = bhash(xi, yi + 1), d = bhash(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  }
  function bedt(inside, w, h) {
    var INF = 1e20, n = w * h, g = new Float32Array(n), i, x, y, f, v = new Int32Array(Math.max(w, h)), z = new Float32Array(Math.max(w, h) + 1), d1 = new Float32Array(Math.max(w, h));
    for (i = 0; i < n; i++) g[i] = inside[i] ? INF : 0;
    function pass(len, get, set) {
      var k = 0, q, sv; v[0] = 0; z[0] = -INF; z[1] = INF;
      for (q = 1; q < len; q++) {
        for (;;) { var pp = v[k]; sv = ((get(q) + q * q) - (get(pp) + pp * pp)) / (2 * q - 2 * pp); if (sv <= z[k] && k > 0) k--; else break; }
        if (sv <= z[k]) { v[k] = q; z[k] = -INF; z[k + 1] = INF; continue; }
        k++; v[k] = q; z[k] = sv; z[k + 1] = INF;
      }
      k = 0; for (q = 0; q < len; q++) { while (z[k + 1] < q) k++; var dq = q - v[k]; d1[q] = dq * dq + get(v[k]); }
      for (q = 0; q < len; q++) set(q, d1[q]);
    }
    for (x = 0; x < w; x++) pass(h, function (q) { return g[q * w + x]; }, function (q, val) { g[q * w + x] = val; });
    for (y = 0; y < h; y++) pass(w, function (q) { return g[y * w + q]; }, function (q, val) { g[y * w + q] = val; });
    for (i = 0; i < n; i++) g[i] = Math.sqrt(g[i]);
    return g;
  }
  function bblur(a, w, h, r) {
    if (r < 1) return a;
    var t = new Float32Array(a.length), x, y, k, s, c;
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) { s = 0; c = 0; for (k = -r; k <= r; k++) { var xx = x + k; if (xx >= 0 && xx < w) { s += a[y * w + xx]; c++; } } t[y * w + x] = s / c; }
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) { s = 0; c = 0; for (k = -r; k <= r; k++) { var yy = y + k; if (yy >= 0 && yy < h) { s += t[yy * w + x]; c++; } } a[y * w + x] = s / c; }
    return a;
  }
  function balloonGeo(txt, LH, P, full, cell, maxLen, opt) {
    full = true;
    var fo = !!(opt && opt.font);
    txt = fo ? (String(txt || 'Hi').replace(/[^A-Za-z0-9!?&+\-.,' ]/g, '').replace(/^ +| +$/g, '').slice(0, maxLen || 12) || 'Hi') : String(txt || 'HI').toUpperCase().replace(/[^A-Z0-9!?&+\-.<> ]/g, '').replace(/^ +| +$/g, '').slice(0, maxLen || 10) || 'HI';
    var cv = document.createElement('canvas'), cx = cv.getContext('2d'), fpx = LH / cell / 0.72, gap = LH / cell * 0.1, pad = 6, i, adv = [], tw = 0;
    var font = fo ? (opt.weight || 600) + ' ' + Math.round(fpx) + 'px ' + opt.font + ', "Arial Rounded MT Bold", Arial, sans-serif' : '900 ' + Math.round(fpx) + 'px Montserrat, "Arial Black", "Helvetica Neue", Arial, sans-serif'; cx.font = font;
    // flat-letter mode (cake topper): the whole string is drawn in one go so script fonts stay joined; border = sticker outline, deco = heart/star at both ends
    var bd = fo ? ((opt.border || 0) + (opt.bold || 0) / 2) / cell : 0, ds = fo && opt.deco ? LH / cell * 0.7 : 0, dg = ds ? ds + 1.2 / cell : 0;
    if (fo) { tw = cx.measureText(txt).width; adv = [tw]; } else for (i = 0; i < txt.length; i++) { var ww = cx.measureText(txt[i]).width; adv.push(ww); tw += ww + gap; }
    var CW = Math.ceil(tw + pad * 2 + 2 * bd + 2 * dg), CH = Math.ceil(fpx * 1.3 + pad * 2 + 2 * bd); cv.width = CW; cv.height = CH;
    cx = cv.getContext('2d'); cx.font = font; cx.fillStyle = '#fff'; cx.textBaseline = 'alphabetic'; cx.lineJoin = 'round';
    if (fo) {
      var by = pad + bd + fpx * 1.0, lw = (opt.bold || 0) + (opt.border || 0) * 2, xs = pad + bd + dg;
      var shape = function (kind, sx, sy, s) {
        var a, r;
        cx.beginPath();
        if (kind === 'heart') { cx.moveTo(sx, sy + 0.45 * s); cx.bezierCurveTo(sx - 0.75 * s, sy - 0.05 * s, sx - 0.55 * s, sy - 0.55 * s, sx, sy - 0.2 * s); cx.bezierCurveTo(sx + 0.55 * s, sy - 0.55 * s, sx + 0.75 * s, sy - 0.05 * s, sx, sy + 0.45 * s); }
        else { var np = kind === 'spark' ? 4 : 5, ri = kind === 'spark' ? 0.14 : 0.24; for (a = 0; a < np * 2; a++) { r = (a % 2 ? ri : 0.5) * s * 1.15; var an = -Math.PI / 2 + a * Math.PI / np; if (a) cx.lineTo(sx + r * Math.cos(an), sy + r * Math.sin(an)); else cx.moveTo(sx + r * Math.cos(an), sy + r * Math.sin(an)); } }
        cx.closePath(); cx.fill(); if (lw > 0) cx.stroke();
      };
      cx.strokeStyle = '#fff'; cx.lineJoin = 'round'; cx.lineWidth = lw / cell;
      cx.fillText(txt, xs, by); if (lw > 0) cx.strokeText(txt, xs, by);
      if (ds) { var dy = by - LH / cell * 0.38; shape(opt.deco, pad + bd + ds * 0.5, dy, ds); shape(opt.deco, CW - pad - bd - ds * 0.5, dy, ds); }
    } else { var xx = pad; for (i = 0; i < txt.length; i++) { cx.fillText(txt[i], xx, pad + fpx * 1.0); xx += adv[i] + gap; } }
    var im = cx.getImageData(0, 0, CW, CH).data, ins = new Uint8Array(CW * CH), x, y, x0 = 1e9, x1 = -1, y0 = 1e9, y1 = -1;
    for (y = 0; y < CH; y++) for (x = 0; x < CW; x++) if (im[(y * CW + x) * 4 + 3] > 127) { ins[y * CW + x] = 1; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    var w = x1 - x0 + 5, h = y1 - y0 + 5, m = new Uint8Array(w * h), al = new Float32Array(w * h);
    for (y = y0; y <= y1; y++) for (x = x0; x <= x1; x++) { m[(y - y0 + 2) * w + (x - x0 + 2)] = ins[y * CW + x]; al[(y - y0 + 2) * w + (x - x0 + 2)] = im[(y * CW + x) * 4 + 3] / 255; }
    var rc = Math.max(1, Math.round(LH * 0.028 / cell)); al = bblur(bblur(al, w, h, rc), w, h, rc);
    for (var k0 = 0; k0 < al.length; k0++) m[k0] = al[k0] > 0.5 ? 1 : 0;
    var d = bedt(m, w, h), k;
    for (k = 0; k < d.length; k++) d[k] = m[k] ? Math.max(0, (d[k] - 0.5) * cell) : 0;
    d = bblur(bblur(d, w, h, Math.max(1, Math.round(1.6 / cell))), w, h, Math.max(1, Math.round(1.2 / cell)));
    var dg = bblur(new Float32Array(d), w, h, Math.max(2, Math.round(3.5 / cell))), sW = Math.max(2.4, Math.min(4, LH * 0.03)), L = 1.6, Rt = Math.max(6, Math.min(15, LH * 0.11)), Hh = new Float32Array(w * h), WR = new Float32Array(w * h), gx, gy, gl, tx, ty, X, Y;
    // corner strength: curvature of the blurred outline (wrinkles gather at the corners, like a real foil balloon)
    var mf = new Float32Array(w * h), rb = Math.max(2, Math.round(3.2 / cell)), cs0 = new Float32Array(w * h), cs;
    for (k = 0; k < mf.length; k++) mf[k] = m[k];
    mf = bblur(bblur(mf, w, h, rb), w, h, rb);
    for (y = 1; y < h - 1; y++) for (x = 1; x < w - 1; x++) {
      k = y * w + x; var ax0 = (mf[k + 1] - mf[k - 1]) * 0.5, ay0 = (mf[k + w] - mf[k - w]) * 0.5, g0 = Math.sqrt(ax0 * ax0 + ay0 * ay0) + 1e-6;
      var gl1 = Math.sqrt(Math.pow((mf[k + 2 > w * h - 1 ? k : k + 2] - mf[k]) , 2)) * 0;
      var kx1 = ((mf[k + 1] - mf[k]) / (Math.sqrt(Math.pow(mf[k + 1] - mf[k], 2) + Math.pow((mf[k + w + 1] - mf[k + 1 - w]) * 0.5, 2)) + 1e-6)) - ((mf[k] - mf[k - 1]) / (Math.sqrt(Math.pow(mf[k] - mf[k - 1], 2) + Math.pow((mf[k + w - 1] - mf[k - w - 1]) * 0.5, 2)) + 1e-6));
      var ky1 = ((mf[k + w] - mf[k]) / (Math.sqrt(Math.pow(mf[k + w] - mf[k], 2) + Math.pow((mf[k + w + 1] - mf[k + w - 1]) * 0.5, 2)) + 1e-6)) - ((mf[k] - mf[k - w]) / (Math.sqrt(Math.pow(mf[k] - mf[k - w], 2) + Math.pow((mf[k + 1 - w] - mf[k - 1 - w]) * 0.5, 2)) + 1e-6));
      cs0[k] = g0 > 0.004 ? Math.min(1, Math.abs(kx1 + ky1) * rb * 0.9) : 0;
    }
    cs = bblur(cs0, w, h, rb);
    for (k = 0; k < cs.length; k++) cs[k] = Math.min(1, cs[k] * 2.2);
    for (y = 1; y < h - 1; y++) for (x = 1; x < w - 1; x++) {
      k = y * w + x; if (!m[k]) continue;
      var dd = d[k]; gx = (dg[k + 1] - dg[k - 1]) / (2 * cell); gy = (dg[k + w] - dg[k - w]) / (2 * cell); gl = Math.sqrt(gx * gx + gy * gy);
      if (gl < 1e-4) { tx = 1; ty = 0; } else { tx = -gy / gl; ty = gx / gl; }
      X = x * cell; Y = y * cell;
      var s = Math.max(0, dd - sW), q = Math.min(1, s / Rt), base = Math.pow(Math.sqrt(1 - (1 - q) * (1 - q)), 0.6) * P;
      var u = (X * tx + Y * ty);
      // crimped seam: small scallops along the sealed border
      var seamW = 1 - Math.min(1, Math.max(0, (dd - sW * 0.35) / (sW * 0.65))), scal = (0.5 + 0.5 * Math.sin(u / 1.7 * 6.2832 / 2)) * 0 * seamW;
      // creases: radiate from the corners toward the middle, fade away quickly
      var rn = bnoise(u / 5.5 + 11, dd / 22 + 3) * 0.7 + bnoise(u / 2.6 + 5, dd / 16) * 0.3, ridge = 1 - Math.abs(rn * 2 - 1);
      var reach = Math.exp(-Math.max(0, dd - sW) / (LH * 0.045 + 1.5)), wr = Math.pow(ridge, 3) * (1.2 * cs[k] * cs[k]) * reach * Math.min(1, s / 1.5);
      Hh[k] = Math.max(L, L + base + scal - wr * 0.55);
      var rn2 = bnoise(u / 3.0 + 21, dd / 11 + 9) * 0.65 + bnoise(u / 1.6 + 3, dd / 7) * 0.35, rg2 = 1 - Math.abs(rn2 * 2 - 1), gate = Math.max(0, (cs[k] - 0.12) / 0.88) * (bnoise(X / 37 + 7, Y / 37 + 2) > 0.12 ? 1 : 0);
      WR[k] = Math.pow(rg2, 2.5) * gate * Math.exp(-Math.max(0, dd - sW) / (LH * 0.2 + 6)) * 1.0 * Math.min(1, s / 1.2);
    }
    var Hs = bblur(bblur(bblur(Hh, w, h, 2), w, h, 2), w, h, 2);
    for (k = 0; k < Hh.length; k++) { var tt = Math.min(1, Math.max(0, (d[k] - sW - Rt * 0.5) / (Rt * 0.7))); Hh[k] = Math.max(L, Hh[k] * (1 - tt) + Hs[k] * tt - WR[k]); }
    Hh = bblur(Hh, w, h, 1);
    if (opt && opt.flat) for (k = 0; k < Hh.length; k++) Hh[k] = m[k] ? opt.flat : 0;
    var id = new Int32Array(w * h).fill(-1), pos = [], n = 0, zs = full ? 1 : 0;
    var maxZ = 0; for (k = 0; k < Hh.length; k++) if (Hh[k] > maxZ) maxZ = Hh[k];
    var ymax = (h - 3) * cell, xmid = (w * cell) / 2, bRuns = [], rr0 = h - 3 - Math.round(4 / cell), rx0 = -1, rxx;
    for (rxx = 2; rxx <= w - 2; rxx++) { var on = rxx < w - 2 && m[rr0 * w + rxx]; if (on && rx0 < 0) rx0 = rxx; if (!on && rx0 >= 0) { bRuns.push([rx0 * cell - xmid, rxx * cell - xmid]); rx0 = -1; } }
    var offX = new Float32Array(w * h), offY = new Float32Array(w * h);
    function edgeT(k, j) { var ak = al[k], aj = al[j]; return Math.max(0, Math.min(1, (ak - 0.5) / Math.max(ak - aj, 0.02))); }
    for (y = 1; y < h - 1; y++) for (x = 1; x < w - 1; x++) { k = y * w + x; if (!m[k]) continue;
      if (!m[k + 1]) offX[k] += edgeT(k, k + 1); if (!m[k - 1]) offX[k] -= edgeT(k, k - 1); if (!m[k + w]) offY[k] += edgeT(k, k + w); if (!m[k - w]) offY[k] -= edgeT(k, k - w); }
    var curK = 0, bX = new Float32Array(w * h), bY = new Float32Array(w * h), isB = new Uint8Array(w * h), it, jj, dx8, dy8;
    for (y = 1; y < h - 1; y++) for (x = 1; x < w - 1; x++) { k = y * w + x; if (!m[k]) continue; bX[k] = x + offX[k]; bY[k] = y + offY[k]; isB[k] = (!m[k - 1] || !m[k + 1] || !m[k - w] || !m[k + w]) ? 1 : 0; }
    for (it = 0; it < 8; it++) {
      var nX = new Float32Array(bX), nY = new Float32Array(bY);
      for (y = 1; y < h - 1; y++) for (x = 1; x < w - 1; x++) { k = y * w + x; if (!isB[k]) continue; var sx = bX[k], sy = bY[k], sn = 1;
        for (dy8 = -1; dy8 <= 1; dy8++) for (dx8 = -1; dx8 <= 1; dx8++) { if (!dx8 && !dy8) continue; jj = k + dy8 * w + dx8; if (isB[jj]) { sx += bX[jj]; sy += bY[jj]; sn++; } }
        nX[k] = sx / sn; nY[k] = sy / sn; }
      bX = nX; bY = nY;
    }
    function vtx(px, py, z, nx, ny, nz) { pos.push(bX[curK] * cell - xmid, ymax - bY[curK] * cell, z, 0, 0, nx, ny, nz); return n++; }
    var tid = new Int32Array(w * h).fill(-1), bid = new Int32Array(w * h).fill(-1);
    for (y = 1; y < h - 1; y++) for (x = 1; x < w - 1; x++) {
      k = y * w + x; if (!m[k]) continue;
      var hl = m[k - 1] ? Hh[k - 1] : Hh[k], hr = m[k + 1] ? Hh[k + 1] : Hh[k], hu = m[k - w] ? Hh[k - w] : Hh[k], hd = m[k + w] ? Hh[k + w] : Hh[k];
      var ax = (hr - hl) / (2 * cell), ay = (hd - hu) / (2 * cell), nl = Math.sqrt(ax * ax + ay * ay + 1);
      curK = k; tid[k] = vtx(x, y, Hh[k], -ax / nl, ay / nl, 1 / nl);
      bid[k] = full ? vtx(x, y, -Hh[k], ax / nl, -ay / nl, -1 / nl) : vtx(x, y, 0, 0, 0, -1);
    }
    var idx = [];
    function full4(k) { return m[k] && m[k + 1] && m[k + w] && m[k + w + 1]; }
    function tri3(k) { return (m[k] + m[k + 1] + m[k + w] + m[k + w + 1]) === 3; }
    function cellOK(k) { return full4(k) || tri3(k); }
    var alN = bblur(bblur(al, w, h, 2), w, h, 2);
    function wnrm(k0, fx, fy) { var gx = (alN[k0 + 1] - alN[k0 - 1]), gy = (alN[k0 + w] - alN[k0 - w]), gl = Math.sqrt(gx * gx + gy * gy); if (gl < 1e-5) return [fx, fy]; return [-gx / gl, gy / gl]; }
    function wallQ(t0, t1, b0, b1, nx, ny, kA, kB) {
      var p0 = t0 * 8, p1 = t1 * 8, q0 = b0 * 8, q1 = b1 * 8, w0, w1, w2, w3, nA = wnrm(kA, nx, ny), nB = wnrm(kB, nx, ny);
      w0 = n++; pos.push(pos[p0], pos[p0 + 1], pos[p0 + 2], 0, 0, nA[0], nA[1], 0); w1 = n++; pos.push(pos[p1], pos[p1 + 1], pos[p1 + 2], 0, 0, nB[0], nB[1], 0);
      w2 = n++; pos.push(pos[q0], pos[q0 + 1], pos[q0 + 2], 0, 0, nA[0], nA[1], 0); w3 = n++; pos.push(pos[q1], pos[q1 + 1], pos[q1 + 2], 0, 0, nB[0], nB[1], 0);
      var ex0 = pos[p1] - pos[p0], dz0 = pos[q0 + 2] - pos[p0 + 2], dir = (pos[p1 + 1] - pos[p0 + 1]) * dz0 * nx + (0 - ex0 * dz0) * ny;
      if (dir >= 0) idx.push(w0, w1, w2, w1, w3, w2); else idx.push(w0, w2, w1, w1, w2, w3);
    }
    for (y = 1; y < h - 2; y++) for (x = 1; x < w - 2; x++) {
      k = y * w + x; if (!full4(k)) continue;
      var a = tid[k], b = tid[k + 1], c = tid[k + w], e = tid[k + w + 1], a2 = bid[k], b2 = bid[k + 1], c2 = bid[k + w], e2 = bid[k + w + 1];
      idx.push(a, c, b, b, c, e); idx.push(a2, b2, c2, b2, e2, c2);
      var sides = [[-1, 0, k, k + w, tid[k], tid[k + w], bid[k], bid[k + w], -1, 0], [1, 0, k + 1, k + w + 1, tid[k + 1], tid[k + w + 1], bid[k + 1], bid[k + w + 1], 1, 0], [0, -1, k, k + 1, tid[k], tid[k + 1], bid[k], bid[k + 1], 0, 1], [0, 1, k + w, k + w + 1, tid[k + w], tid[k + w + 1], bid[k + w], bid[k + w + 1], 0, -1]];
      var nb = [cellOK(k - 1), cellOK(k + 1), cellOK(k - w), cellOK(k + w)], si;
      for (si = 0; si < 4; si++) {
        if (nb[si]) continue; var S = sides[si], t0 = S[4], t1 = S[5], b0 = S[6], b1 = S[7], nx = S[0], ny = -S[1];
        wallQ(t0, t1, b0, b1, nx, ny, S[2], S[3]);
      }
    }
    for (y = 1; y < h - 2; y++) for (x = 1; x < w - 2; x++) {
      k = y * w + x; if (!tri3(k)) continue;
      var ca = m[k], cb = m[k + 1], cc = m[k + w], ce = m[k + w + 1], A = tid[k], B = tid[k + 1], C = tid[k + w], E = tid[k + w + 1], A2 = bid[k], B2 = bid[k + 1], C2 = bid[k + w], E2 = bid[k + w + 1], hx, hy, hp, hq, hp2, hq2, hk1, hk2;
      if (!ce) { idx.push(A, C, B); idx.push(A2, B2, C2); hp = B; hq = C; hp2 = B2; hq2 = C2; hx = 1; hy = 1; hk1 = k + 1; hk2 = k + w; }
      else if (!ca) { idx.push(B, C, E); idx.push(B2, E2, C2); hp = B; hq = C; hp2 = B2; hq2 = C2; hx = -1; hy = -1; hk1 = k + 1; hk2 = k + w; }
      else if (!cb) { idx.push(A, C, E); idx.push(A2, E2, C2); hp = A; hq = E; hp2 = A2; hq2 = E2; hx = 1; hy = -1; hk1 = k; hk2 = k + w + 1; }
      else { idx.push(A, E, B); idx.push(A2, B2, E2); hp = A; hq = E; hp2 = A2; hq2 = E2; hx = -1; hy = 1; hk1 = k; hk2 = k + w + 1; }
      wallQ(hp, hq, hp2, hq2, hx * 0.7071, -hy * 0.7071, hk1, hk2);
      // grid-aligned legs next to cells without a surface
      if (ca && cc && !cellOK(k - 1)) wallQ(A, C, A2, C2, -1, 0, k, k + w);
      if (cb && ce && !cellOK(k + 1)) wallQ(B, E, B2, E2, 1, 0, k + 1, k + w + 1);
      if (ca && cb && !cellOK(k - w)) wallQ(A, B, A2, B2, 0, 1, k, k + 1);
      if (cc && ce && !cellOK(k + w)) wallQ(C, E, C2, E2, 0, -1, k + w, k + w + 1);
    }
    return { pos: new Float32Array(pos), idx: n > 65535 ? new Uint32Array(idx) : new Uint16Array(idx), W: (w - 4) * cell, H: (h - 4) * cell, zmax: maxZ, tris: idx.length / 3, txt: txt, runs: bRuns };
  }
  function sceneMade() {
    if (!glPhase()) return;
    var PLG = MZ.get(made.shape); if (PLG) { scenePlugin(PLG); return; }
    var m = made, raiser = m.shape === 'raiser', stand = m.shape === 'stand', cup = false, realm = m.shape === 'tray' || m.shape === 'cup' || m.shape === 'divided', parts = [], lines = [], labs = [], W = m.w, D = m.d, H = m.h, lift = 0, cy, ex = 0, ok = ensureGL();
    if (!ok) return;
    var col = MS.COLS[m.col] || MS.COLS.black, act = m.act;
    var flr = MS.floor(230); flr.nopick = true; parts.push(flr);
    var balloon = isBalS(m.shape);
    if (balloon) {
      var bk = [m.shape, m.txt, m.h, m.d, m.bs].join('|');
      if (!balCache || balCache.k !== bk) { var est = (m.txt || 'HI').length * m.h * 0.95, cl = Math.max(0.55, Math.sqrt(est * m.h * 1.3 / 160000)); balCache = { k: bk, g: balloonGeo(m.txt, m.h, m.d, m.bs === 'full', cl, 10) }; }
      var BG = balCache.g; W = Math.round(BG.W); H = Math.round(BG.H); D = Math.max(6, Math.round(BG.zmax * (m.bs === 'full' ? 2 : 1)));
      var bp = { stride: 8, pos: BG.pos, idx: BG.idx, col: col, pat: 0, spec: 0.95, bump: 0, mat: MS.T(0, lift, 0) }; parts.push(bp); cy = lift + H / 2;
    } else if (raiser) {
      var RS = MS.raiser(m); parts = parts.concat(RS.parts); cy = H / 2;
    } else if (stand) {
      m.res = madeFine ? 0.6 : 1.1; if (!madeFine) { clearTimeout(resT); resT = setTimeout(function () { madeFine = true; sceneMade(); madeFine = false; }, 380); }
      var S = MS.stand(m); parts = parts.concat(S.parts); cy = H / 2;
    } else if (realm) {
      var isCup = m.shape === 'cup', lkMin = isCup ? 83 : 61, lkOn = !!m.lock && H >= lkMin;
      var RM = isCup ? MS.stretch(dec('cupB'), lkOn ? CUPCFG : Object.assign({}, CUPCFG, { nolock: true }), W, D, H, col) : lkOn ? MS.stretch(dec('trayD'), TRAYDCFG, W, D, H, col) : MS.stretch(dec('trayC'), TRAYCFG, W, D, H, col);
      W = RM.W; D = RM.D; H = RM.H; madeGap = RM.gap;
      var hh2 = RM.gap / 2, evenCol = hh2 % 40 === 0;
      lift = m.peg ? Math.max(0, Math.min(190, (evenCol ? 205 : 225) - RM.tot)) : 0;
      RM.part.mat = MS.T(0, lift, 0); parts.push(RM.part);
      lockParts = []; madeLock = 0; divParts = [];
      if (m.shape === 'divided') {
        var dmb = new GLV.MB(), nd = m.div, wl = 1.6, zf = RM.D / 2 - wl + 0.2, zk = RM.zbIn - 0.2, iw = RM.W - 2 * wl, k0;
        for (k0 = 1; k0 <= nd; k0++) { var dx = -RM.W / 2 + wl + iw * k0 / (nd + 1); dmb.box(dx - 0.8, 1.4, zk, dx + 0.8, Math.max(6, RM.H - 1), zf); }
        var DV = MS.part(dmb, col, { mat: MS.T(0, lift, 0) }); parts.push(DV); divParts.push(DV);
      }
      madeLock = lkOn ? (isCup ? 1 : 2) : 0;
      $('mLockNote').textContent = lkOn ? (isCup ? 'Your real lock: 1 snap lock on the centre, below the hooks.' : 'Your real lock: 2 snap locks, one under each hook.') : (m.lock ? 'Too short for the lock. Make it at least ' + lkMin + ' mm tall.' : 'Off. No lock.');
      if (m.peg) { parts.push(MS.panelPart(MODELS.panel, D - 8, lift)); ex = 240; }
      cy = m.peg ? 120 : lift + RM.tot / 2;
    } else {
      var C = MS.container(m, col);
      lift = m.peg ? Math.max(10, Math.min(80, 230 - H)) : 0;
      parts.push(MS.part(C.mb, col, { mat: MS.T(0, lift, 0) }));
      parts.push(MS.part(MS.tabs(m, C.d, lift, col), col, { mat: MS.T(0, lift, 0) }));
      if (m.peg) { parts.push(MS.panelPart(MODELS.panel, C.d, lift)); ex = 240; }
      D = C.d; cy = m.peg ? 120 : lift + H / 2;
    }
    if (balloon) {
      var bm = m;
      setExport({ name: 'meselle balloon letters', file: 'meselle-balloon-' + (m.txt || 'letters') + '-' + m.h + 'mm', flat: true, dz: 0, parts: [], lazy: function () { var g2 = balloonGeo(bm.txt, bm.h, bm.d, bm.bs === 'full', 0.55, 10); this.dz = bm.bs === 'full' ? g2.zmax : 0; return [{ stride: 8, pos: g2.pos, idx: g2.idx }]; } });
    } else {
    var expParts = realm ? [RM.part].concat(divParts, lockParts) : raiser ? RS.parts : stand ? S.parts : [parts[parts.length - (m.peg ? 3 : 2)], parts[parts.length - (m.peg ? 2 : 1)]];
    if (!stand && !raiser && !realm && m.peg) expParts = [parts[parts.length - 3], parts[parts.length - 2]];
    setExport({ name: 'meselle ' + m.shape, file: 'meselle-' + m.shape + '-' + m.w + 'x' + m.d + 'x' + m.h, parts: expParts });
    }
    var cpart = MS.cardPart(-W / 2 - 80, -D / 2 + 50); cpart.nohit = true; if (!balloon) parts.push(cpart);
    var y0 = lift, ls = [
      ['w', [-W / 2, y0, D / 2 + 12], [W / 2, y0, D / 2 + 12], [0, 0, 4]],
      ['h', [-W / 2 - 12, y0, D / 2], [-W / 2 - 12, y0 + H, D / 2], [4, 0, 0]]
    ];
    labs.push({ k: 'w', txt: (cup ? 'Ø ' : stand || raiser || balloon ? 'Width ' : 'Base ') + W + ' mm', p: [0, y0 + 2, D / 2 + 30] });
    labs.push({ k: 'h', txt: H + ' mm', p: [-W / 2 - 34, y0 + H / 2, D / 2] });
    if (!cup) {
      ls.push(['d', [W / 2 + 12, y0, -D / 2], [W / 2 + 12, y0, D / 2], [0, 0, 0].map(function () { return 0; })]);
      ls[2][3] = [4, 0, 0];
      labs.push({ k: 'd', txt: (stand ? 'Base ' : '') + D + ' mm', p: [W / 2 + 36, y0 + 2, 0] });
    }
    if (stand) {
      ls.push(['s', [W / 2 + 6, H, -S.S / 2], [W / 2 + 6, H, S.S / 2], [4, 0, 0]]);
      labs.push({ k: 's', txt: 'slot ' + S.S + ' mm', p: [W / 2 + 6, H + 14, 0] });
    }
    if (!balloon) labs.push({ k: 'c', txt: 'bank card', p: [-W / 2 - 80, 5, -D / 2 + 50] });
    lines = [MS.grid(200, 20)].concat(MS.lineSet(ls, act));
    labs.forEach(function (L) { L.ref = true; });
    sendScene(parts, lines, labs, madeCam ? fit(W, D, H, cy, ex) : null, act, 0);
    gv.refBox = [-W / 2, lift, -D / 2, W / 2, lift + H, D / 2]; gv.refIdx = balloon ? -1 : parts.length - 1; gv.refCard = [-W / 2 - 80, 5, -D / 2 + 50]; gv.refAny = !!balloon; gv.dirty = true;
    madeCam = false;
  }

  // ---------- products from products/*.js: the core only draws what they hand back ----------
  function scenePlugin(PL) {
    if (!ensureGL()) return;
    var m = made, r = PL.build(m, MZ.core), flr = MS.floor(230); flr.nopick = true;
    var parts = [flr].concat(r.parts), labs = [], W = Math.round(r.W * 10) / 10, D = Math.round(r.D * 10) / 10, H = Math.round(r.H * 10) / 10, lift = r.lift || 0, y0 = lift, act = m.act;
    setExport(r.exp);
    var cpart = MS.cardPart(-W / 2 - 80, -D / 2 + 50); cpart.nohit = true; if (!r.noCard) parts.push(cpart);
    var ls = [['w', [-W / 2, y0, D / 2 + 12], [W / 2, y0, D / 2 + 12], [0, 0, 4]], ['h', [-W / 2 - 12, y0, D / 2], [-W / 2 - 12, y0 + H, D / 2], [4, 0, 0]], ['d', [W / 2 + 12, y0, -D / 2], [W / 2 + 12, y0, D / 2], [4, 0, 0]]];
    labs.push({ k: 'w', txt: (r.wTxt || 'Width ') + W + ' mm', p: [0, y0 + 2, D / 2 + 30] });
    labs.push({ k: 'h', txt: H + ' mm', p: [-W / 2 - 34, y0 + H / 2, D / 2] });
    labs.push({ k: 'd', txt: D + ' mm', p: [W / 2 + 36, y0 + 2, 0] });
    if (r.noDims) { labs = []; ls = []; }
    (r.labs || []).forEach(function (L) { labs.push(L); }); (r.ls || []).forEach(function (L) { ls.push(L); });
    if (!r.noCard) labs.push({ k: 'c', txt: 'bank card', p: [-W / 2 - 80, 5, -D / 2 + 50] });
    labs.forEach(function (L) { L.ref = true; });
    sendScene(parts, [MS.grid(200, 20)].concat(MS.lineSet(ls, act)), labs, madeCam ? Object.assign(fit(W, D, r.fitH || H, r.cy != null ? r.cy : lift + H / 2, r.ex || 0), r.cam || {}) : null, act, 0);
    gv.refBox = [-W / 2, lift, -D / 2, W / 2, lift + H, D / 2]; gv.refIdx = r.noCard ? -1 : parts.length - 1; gv.refCard = [-W / 2 - 80, 5, -D / 2 + 50]; gv.refAny = false; gv.dirty = true;
    if (r.anim) { var an0 = null; gv.tick = function (now) { if (an0 == null) an0 = now; r.anim(gv, (now - an0) / 1000, 1); gv.dirty = true; }; }
    madeCam = false;
  }
  var plugFor = null, plugT = 0;
  function syncPlug(PL) {
    var box = $('mPlug');
    if (!PL) { if (plugFor) { box.innerHTML = ''; plugFor = null; } return; }
    if (plugFor !== PL.id) {
      plugFor = PL.id; box.innerHTML = '';
      (PL.controls || []).forEach(function (c) {
        var wrap = document.createElement('div'), tag = document.createElement('span'); wrap.style.cssText = 'display:flex;flex-direction:column;gap:6px'; tag.className = 'ptag'; tag.textContent = c.label; wrap.appendChild(tag);
        if (c.type === 'text') {
          var inp = document.createElement('input'); inp.className = 'txtin'; inp.type = 'text'; inp.id = 'mp_' + c.key; inp.maxLength = c.max || 12; inp.placeholder = c.placeholder || ''; inp.autocomplete = 'off'; inp.setAttribute('aria-label', c.label);
          inp.addEventListener('input', function () { var v = this.value; if (c.upper) v = v.toUpperCase(); if (c.allow) v = v.replace(new RegExp('[^' + c.allow + ']', 'g'), ''); made[c.key] = v; this.value = v; clearTimeout(plugT); plugT = setTimeout(applyMade, 250); });
          wrap.appendChild(inp);
        } else {
          var sg = document.createElement('div'); sg.className = 'seg3'; sg.id = 'mp_' + c.key; sg.setAttribute('role', 'group'); sg.setAttribute('aria-label', c.label);
          mkSeg(sg, c.options, c.key, function () { if (c.onChange) c.onChange(made); if (c.recam) madeCam = true; });
          wrap.appendChild(sg);
        }
        box.appendChild(wrap);
      });
    }
    (PL.controls || []).forEach(function (c) {
      var el = $('mp_' + c.key); if (!el) return;
      if (c.type === 'text') { if (document.activeElement !== el) el.value = made[c.key] || ''; }
      else Array.prototype.forEach.call(el.children, function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-v') === String(made[c.key]))); });
    });
  }
  function renderPanelState() {
    var stand = made.shape === 'stand', raiser = made.shape === 'raiser', cup = false, realm = made.shape === 'tray' || made.shape === 'cup' || made.shape === 'divided';
    function press(id, val) { Array.prototype.forEach.call($(id).children, function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-v') === String(val))); }); }
    var bal = isBalS(made.shape), PL = MZ.get(made.shape), plu = (PL && PL.use) || {}, silk = bal || !!(PL && PL.colors === 'silk');
    syncPlug(PL);
    $('mBalRow').hidden = !bal; $('mBalRow').style.display = bal ? 'flex' : 'none'; $('mWctl').style.display = (bal || plu.w === false) ? 'none' : ''; $('mW').style.display = (bal || plu.w === false) ? 'none' : '';
    $('mHn').parentNode.style.display = plu.h === false ? 'none' : ''; $('mH').style.display = plu.h === false ? 'none' : '';
    $('mhSize').style.display = PL && plu.w === false && plu.d === false && plu.h === false ? 'none' : '';
    $('mHl').textContent = PL ? PL.labels(made).h : bal ? 'Letter height (mm)' : 'Height (up)';
    $('mHl').parentNode.style.display = plu.h === false ? 'none' : ''; $('mHl').parentNode.hidden = plu.h === false;
    $('mBTxt').maxLength = 10; if (document.activeElement !== $('mBTxt')) $('mBTxt').value = made.txt || '';
    if (colMode !== (silk ? 'silk' : 'basic')) { colMode = silk ? 'silk' : 'basic'; $('mCol').innerHTML = ''; mkSeg($('mCol'), silk ? SILK : BASIC, 'col'); if (!COLN[made.col] || (silk && !SILK.some(function (c) { return c[0] === made.col; })) || (!silk && !BASIC.some(function (c) { return c[0] === made.col; }))) made.col = silk ? 'gold' : 'white'; }
    $('mDrow').hidden = cup || bal || plu.d === false; if (bal) made.d = 8;
    $('mCol').parentNode.hidden = plu.col === false; if (plu.col === false && PL.fixedCol) made.col = PL.fixedCol;
    $('mDivRow').hidden = made.shape !== 'divided';
    $('mSlotRow').hidden = !stand; $('mTopRow').hidden = !stand; $('mFloorRow').hidden = !stand; $('mWallRow').hidden = stand || realm || bal || !!PL;
    $('mTexRow').hidden = !stand; $('mCrRow').hidden = !stand && !raiser; $('mPsRow').hidden = !stand || made.tex === 'solid';
    $('mPegRow').hidden = stand || bal || !!(PL && !PL.peg); $('mLockRow').hidden = !realm;
    $('mSlotInfo').hidden = true;
    $('mWalls').hidden = stand || realm || bal || !!PL;
    $('mWallsS').hidden = !stand;
    $('mShapes').hidden = true; $('mShapes').parentNode.querySelector('.ptag').textContent = PL && PL.custom === false ? 'Ready-made' : 'Made to order'; $('mShapes').parentNode.querySelector('.ptitle').textContent = PL && PL.custom === false ? PL.name : 'Design your own';
    $('mSend').querySelector('span').textContent = raiser || bal || !!(PL && PL.askPrice) ? 'Ask the price on WhatsApp' : 'Order on WhatsApp';
    if (raiser) { $('mTexRow').hidden = true; $('mPsRow').hidden = true; $('mWallRow').hidden = true; $('mPegRow').hidden = true; $('mWalls').hidden = true; }
    $('mWallL').textContent = stand ? 'Stand thickness at the top (mm)' : 'Wall thickness (mm)';
    $('mWl').textContent = PL ? PL.labels(made).w : 'Width (left to right)';
    $('mDl').textContent = PL ? PL.labels(made).d : bal ? 'Puffiness (how fat the balloon is, mm)' : stand ? 'Base depth (front to back)' : 'Depth (front to back)';
    [['W', 'w'], ['D', 'd'], ['H', 'h']].forEach(function (p) {
      var sl = $('m' + p[0]), nm = $('m' + p[0] + 'n'), lm = limOf(p[1]);
      if (p[1] === 'w' && stand) lm = [Math.max(lm[0], minStandW()), lm[1]];
      sl.min = lm[0]; sl.max = lm[1]; sl.value = made[p[1]];
      if (document.activeElement !== nm) nm.value = made[p[1]];
    });
    press('mShapes', made.shape); press('mWalls', made.t); press('mWallsS', made.t); press('mPeg', made.peg); press('mLock', made.lock ? 1 : 0);
    press('mDivs', made.div); press('mTex', made.tex); press('mPs', made.ps); press('mCol', made.col);
    if (stand || raiser) [['mS', 'mSn', 's', 10, made.tp - 6], ['mTp', 'mTpn', 'tp', 20, made.d], ['mF', 'mFn', 'f', 4, made.h - 14], ['mCr', 'mCrn', 'cr', raiser ? 3 : 0, raiser ? Math.min(60, Math.floor(Math.min(made.w / 2 - 2, made.h - 8))) : Math.min(30, Math.floor(Math.min(made.w, made.d) / 2 - 2))]].forEach(function (r) { var sl = $(r[0]), nn = $(r[1]); sl.min = r[3]; sl.max = Math.max(r[3] + 1, r[4]); sl.value = made[r[2]]; if (document.activeElement !== nn) nn.value = made[r[2]]; });
    $('mhLook').hidden = $('mTexRow').hidden;
    $('mSum').textContent = 'Your ' + madeName() + ': ' + madeDims() + madeExtra() + ', qty ' + made.qty + '.';
  }
  function applyMade() {
    var lm;
    ['w', 'd', 'h'].forEach(function (k) {
      lm = limOf(k); if (k === 'w' && made.shape === 'stand') lm = [Math.max(lm[0], minStandW()), lm[1]];
      made[k] = Math.max(lm[0], Math.min(lm[1], made[k]));
    });
    made.tp = Math.max(20, Math.min(made.d, made.tp)); made.s = Math.max(10, Math.min(Math.max(11, made.tp - 6), made.s)); made.f = Math.max(4, Math.min(Math.max(5, made.h - 14), made.f));
    if (made.shape === 'raiser') made.cr = Math.max(3, Math.min(60, Math.floor(Math.min(made.w / 2 - 2, made.h - 8)), made.cr)); else made.cr = Math.max(0, Math.min(30, Math.floor(Math.min(made.w, made.d) / 2 - 2), made.cr));
    if (made.shape !== 'stand') made.t = Math.min(made.t, Math.max(1, Math.round(Math.min(made.w, made.shape === 'cup' ? made.w : made.d) / 2 - 1)));
    renderPanelState();
    sceneMade();
    $('mSum').textContent = 'Your ' + madeName() + ': ' + madeDims() + madeExtra() + ', qty ' + made.qty + '.';
    waUpdate();
  }
  function mkSeg(box, items, key, after) {
    items.forEach(function (it) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'segb';
      b.textContent = it[1]; b.setAttribute('data-v', it[0]);
      b.addEventListener('click', function () { made[key] = it[0]; if (after) after(); applyMade(); });
      box.appendChild(b);
    });
  }
  mkSeg($('mShapes'), SHAPES, 'shape', function () { var d0 = DEFAULTS[made.shape]; Object.keys(d0).forEach(function (k) { made[k] = d0[k]; }); madeCam = true; });
  mkSeg($('mWalls'), [[1.2, '1.2'], [2, '2'], [3, '3'], [4, '4']], 't');
  mkSeg($('mWallsS'), [[3, '3'], [4, '4'], [6, '6'], [8, '8']], 't');
  [['mS', 'mSn', 's'], ['mTp', 'mTpn', 'tp'], ['mF', 'mFn', 'f'], ['mCr', 'mCrn', 'cr']].forEach(function (r) {
    $(r[0]).addEventListener('input', function () { made[r[2]] = clampN(this.value, 0, 400); flashMade(r[2]); applyMade(); });
    $(r[1]).addEventListener('input', function () { if (this.value !== '') { made[r[2]] = clampN(this.value, 0, 400); flashMade(r[2]); applyMade(); } });
    $(r[1]).addEventListener('blur', function () { this.value = made[r[2]]; });
  });
  mkSeg($('mTex'), [['solid', 'Smooth'], ['reed', 'Flute ribbed'], ['hex', 'Mech modern'], ['wave', 'Spiral wave'], ['diag', 'Diagonal gear'], ['diamond', 'Diamond']], 'tex');
  mkSeg($('mPs'), [[8, 'Small'], [14, 'Medium'], [22, 'Big'], [36, 'Huge']], 'ps');
  $('mBTxt').addEventListener('input', function () { made.txt = this.value.toUpperCase().replace(/[^A-Z0-9!?&+\-.<> ]/g, ''); this.value = made.txt; clearTimeout(balT); balT = setTimeout(function () { applyMade(); }, 250); });
  mkSeg($('mPeg'), [[1, 'Show'], [0, 'Hide']], 'peg', function () { madeCam = true; });
  mkSeg($('mLock'), [[1, 'On'], [0, 'Off']], 'lock');
  mkSeg($('mDivs'), [[1, '1'], [2, '2'], [3, '3'], [4, '4']], 'div');
  ['W', 'D', 'H'].forEach(function (c) {
    var k = c.toLowerCase();
    function setv(v) {
      var lm = limOf(k); if (k === 'w' && made.shape === 'stand') lm = [Math.max(lm[0], minStandW()), lm[1]];
      made[k] = clampN(v, lm[0], lm[1]);
      flashMade(k === 'w' && made.shape === 'stand' ? 'w' : k);
      applyMade();
    }
    $('m' + c).addEventListener('input', function () { setv(this.value); });
    $('m' + c + 'n').addEventListener('input', function () { if (this.value !== '') setv(this.value); });
    $('m' + c + 'n').addEventListener('blur', function () { this.value = made[k]; });
  });
  (function () {
    var STEP = { mWn: 5, mDn: 5, mHn: 5, mQty: 1 };
    function heading(before, txt) { var h = document.createElement('div'); h.className = 'mh'; h.textContent = txt; before.parentNode.insertBefore(h, before); return h; }
    Array.prototype.forEach.call(document.querySelectorAll('#madeUi .ctl2'), function (row) {
      var inp = row.querySelector('input.numin'); if (!inp) return;
      var sp = STEP[inp.id] || 1, grp = document.createElement('div'); grp.className = 'stp';
      function mk(sign) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'stb'; b.textContent = sign < 0 ? '\u2212' : '+'; b.setAttribute('aria-label', (sign < 0 ? 'Less ' : 'More ') + inp.id);
        var tm = 0, iv = 0;
        function bump() { var v = parseFloat(inp.value); if (isNaN(v)) v = 0; inp.value = v + sign * sp; inp.dispatchEvent(new Event('input', { bubbles: true })); }
        function stop() { clearTimeout(tm); clearInterval(iv); }
        b.addEventListener('pointerdown', function (e) { e.preventDefault(); stop(); try { b.setPointerCapture(e.pointerId); } catch (x) { } bump(); tm = setTimeout(function () { iv = setInterval(bump, 90); }, 380); });
        ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (ev) { b.addEventListener(ev, stop); });
        ['contextmenu', 'selectstart', 'dragstart', 'dblclick'].forEach(function (ev) { b.addEventListener(ev, function (e) { e.preventDefault(); }); });
        b.addEventListener('touchstart', function (e) { e.preventDefault(); }, { passive: false });
        b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); bump(); } });
        return b;
      }
      var mm = document.createElement('span'); mm.className = 'stu'; mm.textContent = inp.id === 'mQty' ? 'pcs' : 'mm';
      row.appendChild(grp); grp.appendChild(mk(-1)); grp.appendChild(inp); grp.appendChild(mk(1)); grp.appendChild(mm);
    });
    var first = document.querySelector('#madeUi .ctl2'); heading(first, 'Size').id = 'mhSize';
    var pat = $('mTexRow'); heading(pat, 'Look').id = 'mhLook';
    heading($('mCol').parentNode, 'Colour');
  })();
  $('mQty').addEventListener('input', function () { made.qty = clampN(this.value || 1, 1, 999); applyMade(); });
  $('mQty').addEventListener('blur', function () { this.value = made.qty; });
  $('mNote').addEventListener('input', function () { made.note = this.value.trim(); applyMade(); });
  $('pMade').addEventListener('click', function () { go('made'); });
  Array.prototype.forEach.call(document.querySelectorAll('button.cust'), function (b) {
    b.addEventListener('click', function () { if (b.getAttribute('data-go') === 'pick') setRoom(b.classList.contains('sphb') ? 'sphere' : 'custom'); go(b.getAttribute('data-go')); });
  });
  $('mBackBtn').addEventListener('click', function () { go('pick'); });
  function nudge(d) { var v = ensureGL(); if (v) { v.cam.yaw += d; v.dirty = true; } }
  $('mLeft2').addEventListener('click', function () { nudge(-0.5); });
  $('mRight2').addEventListener('click', function () { nudge(0.5); });

  // ---------- custom product picker (character-select style, spinning in 3D) ----------
  var PICKS = [
    { id: 'tray', name: 'Pegboard tray', shape: 'tray', desc: 'You choose: width, depth, height, wall thickness and colour. Hangs on your pegboard.' },
    { id: 'cup', name: 'Pegboard cup', shape: 'cup', desc: 'You choose: width, depth, height, wall thickness and colour. For pens and tools on the pegboard.' },
    { id: 'stand', name: 'Laptop & multipurpose stand', shape: 'stand', desc: 'You choose: size, slot, pattern texture and colour. Holds a laptop or tablet upright.' },
    { id: 'balloon', name: 'Balloon letters', shape: 'balloon', desc: 'You choose: your letters, size, base style and silk colour. They print puffed up like real balloons.' },
    { id: 'raiser', name: 'Cabinet raiser', shape: 'raiser', desc: 'You choose: width, depth, height, corner radius and colour. Price on WhatsApp.' },
    { id: 'divided', name: 'Divided tray', shape: 'divided', desc: 'You choose: width, depth, height, number of sections and colour. For small parts.' },
    { id: 'key', name: 'Plate number keychain', shape: '', desc: 'You choose: your plate number, board shape and colour. Only RM5.', key: true },
    { id: 'roller', name: 'Roller stamp maker', shape: '', desc: 'You choose: upload your own design, then the roller size.', href: 'roller-stamp.html' },
    { id: 'other', name: 'Something else', shape: '', desc: 'Tell us your idea on WhatsApp.', wa: true }
  ];
  // only products the buyer can actually change (size, text, texture...) are listed under Custom product; ready-made ones (custom:false) get a button on the front page instead
  MZ.products.filter(function (pr) { return pr.custom !== false; }).forEach(function (pr, n) { PICKS.splice(3 + n, 0, { id: pr.id, name: pr.pickName || pr.name, shape: pr.id, desc: pr.desc }); });
  var DEFAULTS = {
    balloon: { w: 100, d: 8, h: 90, txt: 'HELLO', bs: 'full', col: 'gold', peg: 0 },
    tray: { w: 160, d: 80, h: 30, t: 2, peg: 1, lock: 1 },
    cup: { w: 70, d: 71, h: 91, t: 2, peg: 1, lock: 1 },
    stand: { w: 85, d: 45, h: 80, tp: 45, s: 20, f: 10, t: 6, tex: 'reed', ps: 22, cr: 8, col: 'white' },
    divided: { w: 160, d: 100, h: 40, t: 2, div: 2, peg: 1, lock: 1 },
    raiser: { w: 150, d: 75, h: 75, cr: 10, col: 'white' }
  };
  MZ.products.forEach(function (pr) { DEFAULTS[pr.id] = pr.defaults; });
  var pkHover = -1;
  var TRAYCFG = { hx: 42.8, hc: 38.1, w: 4.7, h0: 40, Lh: 8.6, m: 11, fl: 2.5, mb: 9, mf: 6 }, CUPCFG = { hx: 22.8, hc: 18.1, w: 4.7, h0: 20, Lh: 8.6, m: 11, fl: 3, mb: 9, mf: 6, lk: { x: 0, hw: 4.5, lo: -27.2, c: -20.37 } }, TRAYDCFG = { hx: 42.8, hc: 38.1, w: 4.7, h0: 40, Lh: 8.6, m: 11, fl: 1.9, mb: 9, mf: 6, lk: { x: 40, hw: 4.2, lo: -21.2, c: -14.37 } };
  var showStand = null;
  function mkLaptop(y) {
    if (MZ.realLaptop) { try { return MZ.realLaptop().map(function (q) { var c = {}, k; for (k in q) c[k] = q[k]; c.mat = MS.mul(MS.T(0, y, 0), q.mat || MS.T(0, 0, 0)); return c; }); } catch (e) {} }
    var lapb = new GLV.MB(); lapb.box(-152, 0, -8, 152, 212, 8);
    var lap = MS.part(lapb, [0.78, 0.79, 0.81], { spec: 0.95, mat: MS.T(0, y, 0) });
    var lc = document.createElement('canvas'); lc.width = 1024; lc.height = 724; var lx = lc.getContext('2d');
    lx.fillStyle = '#fff'; lx.textAlign = 'center'; lx.textBaseline = 'middle'; lx.font = '800 150px Montserrat, "Helvetica Neue", Arial, sans-serif'; lx.fillText('meselle', 512, 372);
    var lgm = new GLV.MB(); lgm.q([-152, 0, 8.08], [152, 0, 8.08], [152, 212, 8.08], [-152, 212, 8.08], function (q) { return [(q[0] + 152) / 304, 1 - q[1] / 212]; });
    var logo = MS.part(lgm, [0.78, 0.79, 0.81], { spec: 0.95, bump: 0.25, mat: MS.T(0, y, 0) }); logo.tex = lc; logo.texCol = [0.17, 0.17, 0.19];
    return [lap, logo];
  }
  // everything in use, at real size: pegboard tray and cups, laptop in the stand, keychains, cabinet raiser
  function showcase(parts) {
    var col = MS.COLS.black, tan = MS.COLS.tan, grey = MS.COLS.grey, spin = [], labs = [], i;
    var Gx = -330, panel = MS.panelPart(MODELS.panel, 72, 0); panel.mat = MS.mul(MS.T(Gx, 0, 0), panel.mat); parts.push(panel);
    var tr = MS.stretch(dec('trayC'), TRAYCFG, 160, 80, 30, col), c1 = MS.stretch(dec('cupB'), CUPCFG, 70, 71, 91, tan), c2 = MS.stretch(dec('cupB'), CUPCFG, 70, 71, 91, grey);
    tr.part.mat = MS.T(Gx, 205 - tr.tot, 0); c1.part.mat = MS.T(Gx - 60, 125 - c1.tot, -4.5); c2.part.mat = MS.T(Gx + 60, 125 - c2.tot, -4.5);
    parts.push(tr.part, c1.part, c2.part);
    if (!showStand) showStand = MS.stand({ w: 190, d: 90, h: 80, tp: 42, s: 20, f: 10, tex: 'diamond', ps: 26, cr: 10, res: 1.0, col: 'white' }).parts;
    showStand.forEach(function (q) { var c = {}; for (var k in q) c[k] = q[k]; c.mat = MS.T(0, 0, 0); parts.push(c); });
    mkLaptop(10).forEach(function (q) { parts.push(q); });
    var kp = kParts('', { l1: 'ABC 1234', l2: 'MESELLE', font: 0, size: 100, th: 3, col: 'black', tcol: 'white' });
    for (i = 1; i < kp.length; i++) { kp[i].mat = MS.mul(MS.T(330, 0, 150), kp[i].mat); parts.push(kp[i]); }
    kp.groups.forEach(function (g, n) { spin.push({ i: g.map(function (x) { return parts.length - (kp.length - 1) + (x - 1); }), w: 0.7 + n * 0.15 }); });
    var rs = MS.raiser({ w: 150, d: 75, h: 75, cr: 10, col: 'white' }); rs.parts.forEach(function (q) { q.mat = MS.T(330, 0, -110); parts.push(q); });
    var cab = new GLV.MB(); cab.box(-80, 75, -45, 80, 170, 45); parts.push(MS.part(cab, [0.50, 0.37, 0.25], { spec: 0.25, mat: MS.T(330, 0, -110) }));
    labs = [{ k: '', txt: 'Pegboard tray & cups', p: [Gx, 262, 0] }, { k: '', txt: 'Laptop stand', p: [0, 228, 0] }, { k: '', txt: 'Plate keychains', p: [330, 70, 150] }, { k: '', txt: 'Cabinet raiser', p: [330, 182, -110] }];
    sendScene(parts, [MS.grid(520, 40)], labs, { yaw: 0.32, pitch: 0.27, dist: window.innerWidth < 700 ? 1450 : 900, t: [0, 100, 0] }, '', 0, spin);
    gv.minD = 200;
  }
  function scenePick() {
    if (!glPhase()) return;
    if (!ensureGL()) return;
    if (pkRoom === 'sphere') { sceneSphere(); return; }
    var id = pkHover >= 0 ? PICKS[pkHover].id : 'show', parts = [MS.floor(id === 'show' ? 520 : 210)], col = MS.COLS.black, tan = MS.COLS.tan;
    function box(m, x, c) {
      var C = MS.container(m, c);
      parts.push(MS.part(C.mb, c, { mat: MS.T(x, 0, 0) }));
      parts.push(MS.part(MS.tabs(m, C.d, 0, c), c, { mat: MS.T(x, 0, 0) }));
    }
    var spin = [], k0;
    function real(key, c, x) { var d = dec(key), cx = (d.min[0] + d.max[0]) / 2, cz = (d.min[2] + d.max[2]) / 2; return { pos: d.pos, idx: d.idx, col: c, spec: 0.3, mat: MS.T(x - cx, -d.min[1], -cz) }; }
    if (id === 'show') { showcase(parts); return; }
    var pkAnim = null, pkOff = 0;
    if (id === 'roller' && MZ.stampHero) { pkAnim = MZ.stampHero(MZ.core); parts = pkAnim.parts.slice(); }
    else if (id === 'tray' || id === 'cup') { var rr0 = MS.stretch(dec(id === 'cup' ? 'cupB' : 'trayC'), id === 'cup' ? CUPCFG : TRAYCFG, DEFAULTS[id].w, DEFAULTS[id].d, DEFAULTS[id].h, id === 'cup' ? tan : col); parts.push(rr0.part); spin.push({ i: [parts.length - 1], w: 0.7 }); }
    else if (id === 'traycup') { [['trayC', col, -95], ['cupA', tan, 5], ['cupB', MS.COLS.grey, 85]].forEach(function (r, n) { parts.push(real(r[0], r[1], r[2])); spin.push({ i: [parts.length - 1], w: 0.7 - n * 0.12 }); }); }
    else if (id === 'stand') { var S = MS.stand({ w: 85, d: 45, h: 80, tp: 45, s: 20, f: 10, tex: 'reed', ps: 22, cr: 8, res: 0.8, col: 'white' }); k0 = parts.length; parts = parts.concat(S.parts); spin.push({ i: [k0], w: 0.6 }); }
    else if (id === 'balloon') { var bgp = balloonGeo('HI!', 60, 12, false, 0.9); k0 = parts.length; parts.push({ stride: 8, pos: bgp.pos, idx: bgp.idx, col: MS.COLS.gold, pat: 0, spec: 0.95, bump: 0, mat: MS.T(0, 0, 0) }); spin.push({ i: [k0], w: 0.6 }); }
    else if (MZ.get(id) && MZ.get(id).pickAnim) { pkAnim = MZ.get(id).pickAnim(MZ.core); pkOff = parts.length; pkAnim.parts.forEach(function (q) { parts.push(q); }); }
    else if (MZ.get(id)) { var PR = MZ.get(id).preview(MZ.core); k0 = parts.length; PR.forEach(function (q) { parts.push(q); }); spin.push({ i: PR.map(function (q, n) { return k0 + n; }), w: 0.6 }); }
    else if (id === 'raiser') { var RR = MZ.raiserUse ? MZ.raiserUse(MZ.core) : MS.raiser({ w: 150, d: 75, h: 75, cr: 10, col: 'white' }); k0 = parts.length; parts = parts.concat(RR.parts); spin.push({ i: RR.parts.map(function (q, n) { return k0 + n; }), w: 0.6 }); }
    else if (id === 'roller') {
      var rm = new GLV.MB(), rr = 22, rh = 55, ns = 56, kk, rp = [];
      var uvf = function (p) { return [Math.atan2(p[0], p[2]) * rr * 0.8, p[1] * 0.8]; };
      for (kk = 0; kk < ns; kk++) { var a0 = kk / ns * 6.2832, a1 = (kk + 1) / ns * 6.2832; rm.q([Math.sin(a0) * rr, 0, Math.cos(a0) * rr], [Math.sin(a1) * rr, 0, Math.cos(a1) * rr], [Math.sin(a1) * rr, rh, Math.cos(a1) * rr], [Math.sin(a0) * rr, rh, Math.cos(a0) * rr], uvf); }
      var rc0 = rm.v(0, rh, 0), rc1 = rm.v(0, 0, 0);
      for (kk = 0; kk < ns; kk++) rp.push([rm.v(Math.sin(kk / ns * 6.2832) * rr, rh, Math.cos(kk / ns * 6.2832) * rr), rm.v(Math.sin(kk / ns * 6.2832) * rr, 0, Math.cos(kk / ns * 6.2832) * rr)]);
      for (kk = 0; kk < ns; kk++) { rm.tri(rc0, rp[kk][0], rp[(kk + 1) % ns][0]); rm.tri(rc1, rp[kk][1], rp[(kk + 1) % ns][1]); }
      parts.push(MS.part(rm, tan, { pat: 3, bump: 1.6, spec: 0.3 })); spin.push({ i: [parts.length - 1], w: 0.8 });
    }
    else if (id === 'key') { var kp = kParts('', { l1: 'ABC 1234', l2: 'MESELLE', font: 0, size: 100, th: 3, col: 'black', tcol: 'white' }); parts = kp; spin = kp.groups.map(function (g, n) { return { i: g, w: 0.7 + n * 0.15 }; }); }
    else if (id === 'divided') { var rd = MS.stretch(dec('trayC'), TRAYCFG, 170, 110, 45, col), dm = new GLV.MB(), kd; for (kd = 1; kd <= 2; kd++) { var ddx = -rd.W / 2 + 1.6 + (rd.W - 3.2) * kd / 3; dm.box(ddx - 0.8, 1.4, rd.zbIn - 0.2, ddx + 0.8, rd.H - 1, rd.D / 2 - 1.4); } parts.push(rd.part); parts.push(MS.part(dm, col)); spin.push({ i: [parts.length - 2, parts.length - 1], w: 0.7 }); }
    else {
      [[-85, 60], [0, 100], [85, 40]].forEach(function (p) { var mb = new GLV.MB(); mb.box(-28, 0, -28, 28, p[1], 28); parts.push(MS.part(mb, tan, { mat: MS.T(p[0], 0, 0), spec: 0.2 })); spin.push({ i: [parts.length - 1], w: 0.6 }); });
    }
    sendScene(parts, id === 'key' ? [] : [MS.grid(200, 20)], [], id === 'key' ? { yaw: 0.45, pitch: 0.12, dist: 160, t: [0, 24, 0] } : pkAnim && pkAnim.cam ? pkAnim.cam : id === 'roller' ? { yaw: 0.7, pitch: 0.3, dist: 190, t: [0, 28, 0] } : { yaw: 0.7, pitch: 0.38, dist: 380, t: [0, 55, 0] }, '', 0, spin);
    if (pkAnim) { var pkv = ensureGL(), pk0 = null; if (pkv) pkv.tick = function (now) { if (pk0 == null) pk0 = now; pkAnim.tick(pkv, (now - pk0) / 1000, pkOff); }; }
  }
  var pkKey = -1;
  function pkRoomSphere() { return pkRoom === 'sphere'; }
  function applyPick() {
    if (pkKey !== pkHover || pkKey === -2) { pkKey = pkHover; if (st.phase === 'pick' || st.phase === 'go') scenePick(); }
    $('pkGo').hidden = true; $('pkWa').hidden = true; $('pkPrev').hidden = true; $('pkNext').hidden = true;
    var hp = $('pkHintTxt'); if (hp) hp.textContent = pkHover >= 0 && PICKS[pkHover] && PICKS[pkHover].desc && !pkRoomSphere() ? PICKS[pkHover].name + ': ' + PICKS[pkHover].desc : 'Tap a product to design it \u00b7 drag to look around';
    $('spBox').hidden = !(pkRoom === 'sphere' && spSel >= 0);
    if (pkRoom === 'sphere' && spSel >= 0) $('spNote').textContent = SPHERE_ITEMS[spSel].name + ' \u00b7 ' + spCol + '. Price on WhatsApp.';
    waUpdate();
  }
  function enterPick(i) {
    if (pkRoom === 'sphere') { spSel = i; pkHover = -1; pkKey = -3; Array.prototype.forEach.call($('pkList').querySelectorAll('.pkopt'), function (b, n) { b.classList.toggle('on', n === i); }); applyPick(); return; }
    var p = PICKS[i]; st.pi = i;
    if (p.href) { window.location.href = p.href; return; }
    if (p.wa) { window.open(WA + encodeURIComponent("Hi meselle, I'd like a custom product made. Here's what I need: "), '_blank', 'noopener'); return; }
    if (p.key) { kCam = true; go('key'); return; }
    var d = DEFAULTS[p.shape];
    made.shape = p.shape;
    Object.keys(d).forEach(function (k) { made[k] = d[k]; });
    madeCam = true;
    go('made');
  }
  // ---------- sphere collection room ----------
  var pkRoom = 'custom', spSel = -1, spCol = 'white', spTok = 0;
  var SPHERE_ITEMS = [
    { key: 'facets', name: 'Facets sphere', desc: 'MagSafe charger sphere with flat cut faces.' },
    { key: 'dimples', name: 'Dimples sphere', desc: 'MagSafe charger sphere with soft round dimples.' },
    { key: 'waffle', name: 'Waffle sphere', desc: 'MagSafe charger sphere with a waffle grid.' },
    { key: 'ripples', name: 'Ripples sphere', desc: 'MagSafe charger sphere with water ripples.' },
    { key: 'spiral', name: 'Spiral sphere', desc: 'MagSafe charger sphere with a twisting spiral.' },
    { key: 'watch', name: 'Apple Watch sphere', desc: 'A sphere charger stand for your Apple Watch.' },
    { key: 'wfacets', name: 'Facets watch sphere', desc: 'Apple Watch charger sphere with flat cut faces.' },
    { key: 'wdimples', name: 'Dimples watch sphere', desc: 'Apple Watch charger sphere with soft round dimples.' },
    { key: 'wwaffle', name: 'Waffle watch sphere', desc: 'Apple Watch charger sphere with a waffle grid.' },
    { key: 'wripples', name: 'Ripples watch sphere', desc: 'Apple Watch charger sphere with water ripples.' },
    { key: 'wripplesplus', name: 'Ripples+ watch sphere', desc: 'Apple Watch charger sphere with combined ripples texture.' },
    { key: 'wspiral', name: 'Spiral watch sphere', desc: 'Apple Watch charger sphere with a twisting spiral.' }
  ];
  SPHERE_ITEMS.forEach(function (x) { x.grp = ['facets', 'dimples', 'waffle', 'ripples', 'spiral'].indexOf(x.key) < 0 ? 'Apple Watch spheres' : 'MagSafe spheres'; });
  function pkItems() { return pkRoom === 'sphere' ? SPHERE_ITEMS : PICKS; }
  function buildPkList() {
    var box = $('pkList'); box.innerHTML = '';
    var lastG = '';
    pkItems().forEach(function (p, i) {
      if (pkRoom === 'sphere' && p.grp !== lastG) { lastG = p.grp; var gh = document.createElement('div'); gh.className = 'pkgrp'; gh.textContent = p.grp; box.appendChild(gh); }
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'pkopt' + (pkRoom === 'sphere' && spSel === i ? ' on' : '');
      b.innerHTML = '<b>' + p.name + '</b><span>' + p.desc + '</span>';
      b.addEventListener('click', function () { enterPick(i); });
      b.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { pkHover = i; applyPick(); } });
      b.addEventListener('focus', function () { pkHover = i; applyPick(); });
      box.appendChild(b);
    });
  }
  function setRoom(r) {
    pkRoom = r; pkHover = -1; spSel = -1; buildPkList();
    var sp = r === 'sphere', pan = $('pickPanel');
    pan.querySelector('.ptag').textContent = sp ? 'Sphere collection' : 'Custom product';
    pan.querySelector('.ptitle').textContent = sp ? 'Pick your sphere' : 'What should we make?';
    $('pkList').setAttribute('aria-label', sp ? 'Choose a sphere' : 'Choose a product');
    $('pkStd').hidden = sp; $('pkSwap').textContent = sp ? 'Custom products' : 'Sphere collection';
    $('spBox').hidden = true; pkKey = -3;
    if (st.phase === 'pick') applyPick();
  }
  $('pkSwap').addEventListener('click', function () { setRoom(pkRoom === 'sphere' ? 'custom' : 'sphere'); });
  var spCols = ['white', 'black', 'grey', 'tan'];
  spCols.forEach(function (c) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'segb' + (c === spCol ? ' on' : ''); b.setAttribute('data-c', c);
    b.textContent = c.charAt(0).toUpperCase() + c.slice(1);
    b.addEventListener('click', function () { spCol = c; Array.prototype.forEach.call($('spCols').children, function (x) { x.classList.toggle('on', x === b); }); pkKey = -3; applyPick(); });
    $('spCols').appendChild(b);
  });
  var SPHD = {}, SPHP = {};
  function b64u8(t) { var b = atob(t), u = new Uint8Array(b.length), i; for (i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  function inf(t) { return new Response(new Blob([b64u8(t)]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer(); }
  function sphLoad(k) {
    if (SPHP[k]) return SPHP[k]; var m = SPH[k];
    SPHP[k] = Promise.all([inf(m.v), inf(m.i)]).then(function (r) {
      var dq = new Int16Array(r[0]), di = new Uint16Array(r[1]), n = dq.length / 3, idx = new Uint16Array(di.length), pos = new Float32Array(n * 8), i, c, acc, nn = new Float32Array(n * 3);
      for (c = 0; c < 3; c++) { acc = 0; for (i = 0; i < n; i++) { acc = (acc + dq[c * n + i]) << 16 >> 16; pos[i * 8 + c] = acc * m.s; } }
      acc = 0; for (i = 0; i < di.length; i++) { acc = (acc + di[i]) & 65535; idx[i] = acc; }
      for (i = 0; i < idx.length; i += 3) {
        var a = idx[i] * 8, b = idx[i + 1] * 8, c = idx[i + 2] * 8, ux = pos[b] - pos[a], uy = pos[b + 1] - pos[a + 1], uz = pos[b + 2] - pos[a + 2], vx = pos[c] - pos[a], vy = pos[c + 1] - pos[a + 1], vz = pos[c + 2] - pos[a + 2];
        var fx = uy * vz - uz * vy, fy = uz * vx - ux * vz, fz = ux * vy - uy * vx, t;
        for (t = 0; t < 3; t++) { var vi = idx[i + t] * 3; nn[vi] += fx; nn[vi + 1] += fy; nn[vi + 2] += fz; }
      }
      for (i = 0; i < n; i++) { var l = Math.hypot(nn[i * 3], nn[i * 3 + 1], nn[i * 3 + 2]) || 1; pos[i * 8 + 5] = nn[i * 3] / l; pos[i * 8 + 6] = nn[i * 3 + 1] / l; pos[i * 8 + 7] = nn[i * 3 + 2] / l; }
      return (SPHD[k] = { pos: pos, idx: idx, h: m.h, w: m.w });
    });
    return SPHP[k];
  }
  // sphere pictures: your real full-detail meshes, rendered as 20 angles per colour
  var spKeep = false, spCache = {}, spEls = [], spRaf = 0, SPN = 20, SPF = 320;
  function spImg(k, c) { var id = k + '_' + c; if (spCache[id]) return spCache[id]; var im = new Image(); im.src = (SPR[k] || {})[c] || ''; return (spCache[id] = im); }
  function spHide() { var b = $('spImgs'); if (b) b.classList.remove('on'); if (spRaf) cancelAnimationFrame(spRaf); spRaf = 0; spEls = []; }
  function spLoop(now) {
    spRaf = requestAnimationFrame(spLoop); var dt = Math.min(60, now - (spLoop.t || now)); spLoop.t = now;
    spEls.forEach(function (e) {
      if (!e.drag) e.f += dt * 0.0026; var fi = ((Math.floor(e.f) % SPN) + SPN) % SPN, im = spImg(e.k, spCol);
      if (!im.complete || !im.naturalWidth) return; if (e.last === fi + spCol) return; e.last = fi + spCol;
      var cx = e.cv.getContext('2d'); cx.clearRect(0, 0, e.cv.width, e.cv.height); var zz = e.z || 1, cw = SPF / zz, mg = (SPF - cw) / 2, py = Math.max(-mg, Math.min(mg, e.py || 0));
      cx.drawImage(im, (fi % 5) * SPF + mg, Math.floor(fi / 5) * SPF + mg + py, cw, cw, 0, 0, e.cv.width, e.cv.height);
    });
  }
  function spShow(idxs, all) {
    var box = $('spImgs'), gb = $('glBox'), bw = gb.clientWidth || 600, bh = gb.clientHeight || 360, narrow = bw < 700, size, dpr = Math.min(2, window.devicePixelRatio || 1);
    if (narrow && all) bh = Math.min(bh, Math.round(window.innerHeight * 0.45)); box.innerHTML = ''; spEls = []; box.classList.add('on'); 
    var cols = narrow ? 4 : 7, rows = 0, grpN = {}; idxs.forEach(function (i) { var g = SPHERE_ITEMS[i].grp; grpN[g] = (grpN[g] || 0) + 1; }); Object.keys(grpN).forEach(function (g) { rows += Math.ceil(grpN[g] / cols); }); var hdrH = all ? Object.keys(grpN).length * 26 : 0, top = all && !narrow ? 70 : 0; size = all ? Math.floor(Math.min((bw - 24) / cols - 8, (bh - 24 - top - hdrH) / rows - 22, 190)) : Math.floor(Math.min(bw - 20, bh - 16, 420));
    box.style.paddingTop = (top + 8) + 'px'; box.style.paddingLeft = box.style.paddingRight = all ? Math.max(8, Math.floor((bw - cols * (size + 16)) / 2)) + 'px' : '';
    var lastGrp = '';
    idxs.forEach(function (i) {
      if (all && SPHERE_ITEMS[i].grp !== lastGrp) { lastGrp = SPHERE_ITEMS[i].grp; var gh = document.createElement('div'); gh.className = 'sgh'; gh.textContent = lastGrp; box.appendChild(gh); }
      var w = document.createElement('div'), cv = document.createElement('canvas'), e = { k: SPHERE_ITEMS[i].key, cv: cv, f: all ? i * 3 : 2, drag: false, last: '' };
      w.className = 'sc'; cv.width = cv.height = Math.round(size * dpr); cv.style.width = cv.style.height = size + 'px'; cv.setAttribute('aria-label', SPHERE_ITEMS[i].name);
      w.appendChild(cv); if (all) { var l = document.createElement('span'); l.className = 'sl'; l.textContent = SPHERE_ITEMS[i].key === 'watch' ? 'Plain' : SPHERE_ITEMS[i].name.replace(' sphere', '').replace(' watch', ''); w.appendChild(l); }
      var sx = 0, sy = 0, moved = 0, pts = {}, pd = 0, np = function () { return Object.keys(pts).length; };
      e.z = 1; e.py = 0;
      var setZ = function (z) { e.z = Math.max(1, Math.min(2.4, z)); e.last = ''; };
      cv.addEventListener('pointerdown', function (ev) { pts[ev.pointerId] = [ev.clientX, ev.clientY]; e.drag = true; sx = ev.clientX; sy = ev.clientY; moved = 0; if (np() === 2) { var q = Object.keys(pts).map(function (k) { return pts[k]; }); pd = Math.hypot(q[0][0] - q[1][0], q[0][1] - q[1][1]); } try { cv.setPointerCapture(ev.pointerId); } catch (x) {} });
      cv.addEventListener('pointermove', function (ev) {
        if (!pts[ev.pointerId]) return; pts[ev.pointerId] = [ev.clientX, ev.clientY];
        if (!all && np() === 2) { var q = Object.keys(pts).map(function (k) { return pts[k]; }), nd = Math.hypot(q[0][0] - q[1][0], q[0][1] - q[1][1]); if (pd > 0) setZ(e.z * nd / pd); pd = nd; moved = 99; return; }
        if (!e.drag) return; var dx = ev.clientX - sx, dy = ev.clientY - sy; sx = ev.clientX; sy = ev.clientY; moved += Math.abs(dx) + Math.abs(dy);
        if (!all) { e.f -= dx / 16; if (e.z > 1.05) e.py -= dy * (SPF / size) / e.z; e.last = ''; }
      });
      cv.addEventListener('pointerup', function (ev) { delete pts[ev.pointerId]; if (np() === 0) { e.drag = false; if (all && moved < 6) enterPick(i); } });
      cv.addEventListener('pointercancel', function (ev) { delete pts[ev.pointerId]; if (np() === 0) e.drag = false; });
      if (!all) {
        cv.addEventListener('wheel', function (ev) { ev.preventDefault(); setZ(e.z * Math.exp(-ev.deltaY * 0.0018)); }, { passive: false });
        cv.addEventListener('dblclick', function () { setZ(e.z > 1.3 ? 1 : 2); if (e.z === 1) e.py = 0; });
        var zb = document.createElement('div'); zb.className = 'zb';
        [['\u2212', -1], ['+', 1]].forEach(function (b) { var bt = document.createElement('button'); bt.type = 'button'; bt.textContent = b[0]; bt.setAttribute('aria-label', b[1] > 0 ? 'Zoom in' : 'Zoom out'); bt.addEventListener('click', function () { setZ(e.z * (b[1] > 0 ? 1.35 : 1 / 1.35)); if (e.z === 1) e.py = 0; }); zb.appendChild(bt); });
        w.appendChild(zb);
      }
      box.appendChild(w); spEls.push(e); spImg(e.k, spCol);
    });
    if (!spRaf) spRaf = requestAnimationFrame(spLoop);
  }
  function sceneSphere() {
    if (!glPhase() || !ensureGL()) return;
    var want = pkHover >= 0 ? pkHover : spSel, all = want < 0, idxs = all ? SPHERE_ITEMS.map(function (x, n) { return n; }) : [want];
    spKeep = true; sendScene([MS.floor(all ? 520 : 210)], [MS.grid(all ? 520 : 200, all ? 40 : 20)], [], { yaw: 0.6, pitch: 0.3, dist: 300, t: [0, 44, 0] }, '', 0, []); spKeep = false;
    spShow(idxs, all);
  }
  window.addEventListener('resize', function () { if (st.phase === 'pick' && pkRoom === 'sphere') sceneSphere(); });
  buildPkList();
  $('pkList').addEventListener('pointerleave', function () { pkHover = -1; applyPick(); });
  $('pkList').addEventListener('focusout', function () { pkHover = -1; applyPick(); });

  // ---------- meselle wrap around: orbit it in 3D ----------
  var WDES = [['diag', 'Diagonal reed', 'diag'], ['mech', 'Mech', 'mech'], ['hybrid', 'Hybrid frame', 'hybrid'], ['wave', 'Wave flute', 'wave'], ['hex', 'Cyber hex', 'hex'], ['flute', 'Classic flute', 'flute'], ['clip', 'Cable clipper', 'clip']];
  var WCOL = [['black', 'Black'], ['white', 'White'], ['skin', 'Skin white'], ['blue', 'Soft blue']];
  var wrapS = { d: 'diag', col: 'black', qty: 1 };
  function wrapName(k) { return WDES.filter(function (x) { return x[0] === k; })[0][1]; }
  function wrapMsg() {
    return "Hi meselle, I'd like to order the meselle wrap around (" + wrapName(wrapS.d) + '), colour ' + (WCOL.filter(function (c) { return c[0] === wrapS.col; })[0][1].toLowerCase()) + ', qty ' + wrapS.qty + '.';
  }
  var wrapCam = true;
  function sceneWrap() {
    if (!glPhase()) return;
    if (!ensureGL()) return;
    var c = MS.COLS[wrapS.col], d = dec(wrapS.d), clip = wrapS.d === 'clip', mdl = MODELS[wrapS.d];
    var ty = -d.min[1], p = { pos: d.pos, idx: d.idx, col: c, spec: 0.28, mat: MS.T(0, ty, 0) };
    var parts = [MS.floor(clip ? 60 : 110), p];
    var h = d.max[1] - d.min[1];
    sendScene(parts, [MS.grid(clip ? 60 : 110, 10)], [], wrapCam ? { yaw: 0.7, pitch: 0.5, dist: clip ? 70 : 140, t: [0, h / 2, 0] } : null, '', 0, [{ i: [1], w: 0.7 }]);
    gv.minD = 25; wrapCam = false;
  }
  function applyWrap() {
    function press(id, val) { Array.prototype.forEach.call($(id).children, function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-v') === String(val))); }); }
    press('wDes', wrapS.d); press('wCol', wrapS.col);
    $('wSum').textContent = wrapName(wrapS.d) + ' in ' + (WCOL.filter(function (c) { return c[0] === wrapS.col; })[0][1].toLowerCase()) + ', matte 3D printed.';
    sceneWrap(); waUpdate();
  }
  WDES.forEach(function (x) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'segb'; b.textContent = x[1]; b.setAttribute('data-v', x[0]);
    b.addEventListener('click', function () { wrapS.d = x[0]; wrapCam = true; applyWrap(); });
    $('wDes').appendChild(b);
  });
  WCOL.forEach(function (x) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'segb'; b.textContent = x[1]; b.setAttribute('data-v', x[0]);
    b.addEventListener('click', function () { wrapS.col = x[0]; applyWrap(); });
    $('wCol').appendChild(b);
  });
  $('wQty').addEventListener('input', function () { wrapS.qty = clampN(this.value || 1, 1, 999); waUpdate(); });
  $('wQty').addEventListener('blur', function () { this.value = wrapS.qty; });
  $('wLeft2').addEventListener('click', function () { nudge(-0.5); });
  $('wRight2').addEventListener('click', function () { nudge(0.5); });
  $('wBackBtn').addEventListener('click', function () { go('shop'); });
  $('pWrap').addEventListener('click', function () { wrapCam = true; go('wrap'); });

  // ---------- plate number keychain ----------
  var KFONTS = [['Oswald', 'Oswald', '700'], ['Bebas Neue', 'Bebas Neue', '400'], ['Russo One', 'Russo One', '400'], ['Orbitron', 'Orbitron', '700'], ['Teko', 'Teko', '600'], ['Black Ops', 'Black Ops One', '400']];
  var KCOL = { white: [0.95, 0.95, 0.93], black: [0.09, 0.09, 0.1], gold: [0.85, 0.68, 0.32] };
  var ks = { shape: 'wide', l1: 'ABC 1234', l2: '', font: 0, size: 100, th: 3, col: 'black', tcol: 'white', qty: 1 };
  var KPRICE = 5;
  var KSHAPES = [['slim', 'Slim · 50×15'], ['wide', 'Wide · 50×35'], ['shield', 'Shield · 49×40']];
  var kCam = true;
  function kText(shape, s) {
    var S = MS.PLATE[shape], PX = 20, cv = document.createElement('canvas'); cv.width = Math.round(S.w * PX); cv.height = Math.round(S.h * PX);
    var c = cv.getContext('2d'), F = KFONTS[s.font], lines = [s.l1.toUpperCase().trim()];
    if (shape !== 'slim' && s.l2.trim()) lines.push(s.l2.toUpperCase().trim());
    if (!lines[0]) lines = [lines[1] || ''];
    lines = lines.filter(function (x) { return x; });
    var n = lines.length, W = cv.width, H = cv.height, cy = shape === 'shield' ? H * 0.46 : H / 2;
    var wmax = W * (shape === 'shield' ? 0.78 : 0.9), hmax = (shape === 'slim' ? 0.66 : shape === 'shield' ? 0.62 : 0.74) * H / n;
    c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
    var fnt = function (px) { return F[2] + ' ' + px + 'px "' + F[1] + '", sans-serif'; };
    var px = 1e9, ms = [];
    lines.forEach(function (ln) {
      c.font = fnt(100); var m = c.measureText(ln), asc = m.actualBoundingBoxAscent, dsc = m.actualBoundingBoxDescent;
      ms.push([asc, dsc]); px = Math.min(px, hmax / Math.max(1, asc + dsc) * 100, wmax / Math.max(1, m.width) * 100);
    });
    px = Math.max(8, px * Math.max(0.3, s.size / 100));
    var gap = px * 0.28, tot = n * px * 0.72 + (n - 1) * gap, y0 = cy - tot / 2;
    lines.forEach(function (ln, i) {
      c.font = fnt(px); var as = ms[i][0] * px / 100, ds = ms[i][1] * px / 100, h = as + ds;
      var top = cy - (n * h + (n - 1) * gap) / 2 + i * (h + gap);
      c.fillText(ln, W / 2, top + as);
    });
    return cv;
  }
  function kParts(sel, s) {
    var parts = [MS.floor(150)], groups = [], xs = { slim: -66, wide: 0, shield: 66 }, th = s.th, bc = MS.COLS[s.col], dim = sel ? 1 : 1;
    ['slim', 'wide', 'shield'].forEach(function (k) {
      if (sel && k !== sel) return;
      var col = bc, H = MS.PLATE[k].h, y = H / 2 + 8;
      var g = []; MS.plate(k, th, col, kText(k, s), KCOL[s.tcol], sel ? 0 : xs[k], y).forEach(function (p) { g.push(parts.length); parts.push(p); }); groups.push(g);
    });
    parts.groups = groups;
    return parts;
  }
  function sceneKey(preview) {
    if (!glPhase() || !ensureGL()) return;
    var labs = [], xs = { slim: -66, wide: 0, shield: 66 };
    if (!preview) { var S0 = MS.PLATE[ks.shape]; labs.push({ k: 'h', txt: S0.w + ' × ' + S0.h + ' mm', p: [0, 0, 0] }); }
    var parts = kParts(preview ? '' : ks.shape, preview ? { l1: 'ABC 1234', l2: 'MESELLE', font: 0, size: 100, th: 3, col: 'black', tcol: 'white' } : ks);
    if (!preview) { var kk = ks.shape, gi = 0, gp = parts.groups[gi].map(function (i) { return parts[i]; }); setExport({ name: 'meselle keychain board ' + kk, file: 'meselle-keychain-' + kk + '-' + ks.th + 'mm', parts: gp.map(function (q) { return { pos: q.pos, idx: q.idx }; }), flat: true, dz: ks.th / 2 }); }
    var cam = (preview || kCam) ? { yaw: 0.45, pitch: 0.12, dist: 175, t: [0, 24, 0] } : null;
    sendScene(parts, [], labs, cam, 'h', 0, parts.groups.map(function (g, n) { return { i: g, w: 0.55 + n * 0.12 }; }));
    gv.minD = 60; kCam = false;
  }
  function kMsg() {
    var S = MS.PLATE[ks.shape], t = ks.l1.trim() + (ks.shape !== 'slim' && ks.l2.trim() ? ' / ' + ks.l2.trim() : '');
    return "Hi meselle, I'd like the plate number keychain (RM5 each): board " + S.n + ' ' + S.w + ' x ' + S.h + ' mm, text "' + t.toUpperCase() + '", font ' + KFONTS[ks.font][0] + ', text size ' + ks.size + '%, thickness ' + ks.th + ' mm, board ' + ks.col + ', text ' + ks.tcol + ', qty ' + ks.qty + ' = RM ' + (ks.qty * KPRICE).toFixed(2) + '.';
  }
  function applyKey() {
    function press(id, val) { Array.prototype.forEach.call($(id).children, function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-v') === String(val))); }); }
    press('kShape', ks.shape); press('kFont', ks.font); press('kCol', ks.col); press('kTcol', ks.tcol);
    $('kL2row').hidden = ks.shape === 'slim';
    $('kSizeV').textContent = ks.size + '%'; $('kThV').textContent = ks.th + ' mm';
    $('kSum').textContent = 'RM ' + KPRICE.toFixed(2) + ' each. ' + ks.qty + ' pc = RM ' + (ks.qty * KPRICE).toFixed(2) + '.';
    sceneKey(false); waUpdate();
  }
  function mkKSeg(box, items, key) {
    items.forEach(function (it) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'segb'; b.textContent = it[1]; b.setAttribute('data-v', it[0]);
      if (key === 'font') b.style.fontFamily = '"' + KFONTS[it[0]][1] + '", sans-serif';
      b.addEventListener('click', function () { ks[key] = it[0]; if (key === 'shape') kCam = true; applyKey(); });
      box.appendChild(b);
    });
  }
  mkKSeg($('kShape'), KSHAPES, 'shape');
  mkKSeg($('kFont'), KFONTS.map(function (f, i) { return [i, f[0]]; }), 'font');
  mkKSeg($('kCol'), [['black', 'Black'], ['white', 'White'], ['grey', 'Grey'], ['tan', 'Tan']], 'col');
  mkKSeg($('kTcol'), [['white', 'White'], ['black', 'Black'], ['gold', 'Gold']], 'tcol');
  $('kL1').addEventListener('input', function () { ks.l1 = this.value; applyKey(); });
  $('kL2').addEventListener('input', function () { ks.l2 = this.value; applyKey(); });
  $('kSize').addEventListener('input', function () { ks.size = +this.value; applyKey(); });
  $('kTh').addEventListener('input', function () { ks.th = +this.value; applyKey(); });
  $('kQty').addEventListener('input', function () { ks.qty = clampN(this.value || 1, 1, 999); applyKey(); });
  $('kQty').addEventListener('blur', function () { this.value = ks.qty; });
  $('kLeft2').addEventListener('click', function () { nudge(-0.5); });
  $('kRight2').addEventListener('click', function () { nudge(0.5); });
  $('kBackBtn').addEventListener('click', function () { go('pick'); });
  $('pRoller').addEventListener('click', function () { window.location.href = 'roller-stamp.html'; });
  $('pKey').addEventListener('click', function () { kCam = true; go('key'); });
  $('adBadgeK').addEventListener('click', function () { kCam = true; go('key'); });
  if (document.fonts && document.fonts.load) {
    Promise.all(KFONTS.map(function (f) { return document.fonts.load(f[2] + ' 40px "' + f[1] + '"', 'ABC 123'); })).then(function () { if (st.phase === 'key') applyKey(); else if (st.phase === 'pick') scenePick(); }).catch(function () {});
  }

  // ---------- home page advert: wrap-around sleeves floating and turning ----------
  var HKEY = 'meselle-home-layout', hObjs = null, hNarrow = false;
  function hReal(key, c, mdl) { var d = dec(key); return { parts: [{ pos: d.pos, idx: d.idx, col: c, spec: 0.3, mat: MS.T(0, 0, 0) }] }; }
  function hDefs() {
    var C = MS.COLS, o = [];
    function m(key, col) { var d = dec(key); return [{ pos: d.pos, idx: d.idx, col: col, spec: 0.3, mat: MS.T(0, 0, 0) }]; }
    o.push({ k: 'diag', parts: m('diag', C.black), size: 62, go: 'wrap' });
    o.push({ k: 'cupA', parts: m('cupA', C.tan), size: 64, go: 'made' });
    o.push({ k: 'panel', parts: [MS.panelPart(MODELS.panel, 0, 0)], size: 92, go: 'made', panel: true });
    o.push({ k: 'trayC', parts: m('trayC', C.black), size: 88, go: 'made' });
    o.push({ k: 'stand', parts: MS.stand({ w: 85, d: 45, h: 80, tp: 45, s: 20, f: 10, tex: 'reed', ps: 22, cr: 8, res: 0.8, col: 'white' }).parts, size: 74, go: 'stand' });
    o.push({ k: 'hex', parts: m('hex', C.blue), size: 62, go: 'wrap' });
    o.push({ k: 'wave', parts: m('wave', C.white), size: 62, go: 'wrap' });
    var kp = MS.plate('wide', 3, C.black, kText('wide', { l1: 'ABC 1234', l2: 'MESELLE', font: 0, size: 100, th: 3, col: 'black', tcol: 'white' }), KCOL.white, 0, 20);
    o.push({ k: 'plate', parts: kp, size: 62, go: 'key' });
    o.push({ k: 'cupB', parts: m('cupB', C.grey), size: 60, go: 'made' });
    var bg = balloonGeo('HI!', 60, 13, true, 0.9); o.push({ k: 'balloon', parts: [{ stride: 8, pos: bg.pos, idx: bg.idx, col: C.rose, pat: 0, spec: 0.95, bump: 0, mat: MS.T(0, 0, 0) }], size: 62, go: 'balloon' });
    return o;
  }
  var HPOS = {
    w: { diag: [50, 100], cupA: [135, 108], panel: [222, 92], trayC: [62, -2], stand: [150, 6], hex: [228, 6], wave: [58, -104], plate: [145, -104], cupB: [225, -100], balloon: [300, -4] },
    n: { diag: [-105, 108], cupA: [0, 118], panel: [105, 105], trayC: [-100, 0], stand: [0, 8], hex: [105, 0], wave: [-105, -125], plate: [0, -125], cupB: [105, -125] }
  };
  // handed to core/room.js (the 3D room on the front page)
  MZ.hooks = { MS: MS, GLV: GLV, MODELS: MODELS, dec: dec, pbox: pbox, balloonGeo: balloonGeo, kParts: kParts, kText: kText, KCOL: KCOL, mkLaptop: mkLaptop, TRAYCFG: TRAYCFG, CUPCFG: CUPCFG, hDefs: hDefs, openSphere: function () { setRoom('sphere'); go('pick'); }, openStamp: function () { window.location.href = 'roller-stamp.html'; }, openHome: function (g) { openHome(g); }, core: function () { return MZ.core; } };
  function ensureAd() {
    if (av && av.still) return av;
    if (!av && window.RSTILL && MZ.stillRoom && !window.MZ_EDIT) { try { var sr = MZ.stillRoom($('adBox'), MZ.hooks); if (sr) { av = sr; $('adGl').style.visibility = 'hidden'; return av; } } catch (e) { window.__roomErr = String(e && e.stack || e); } }
    if (glFail) return av;
    var narrow = $('adGl').clientWidth < 700;
    if (av && hNarrow === narrow) return av;
    hNarrow = narrow;
    try { if (!av) av = new GLV.Viewer($('adGl'), { yaw: 0, pitch: 0.12, dist: 520, auto: 0, noPan: true, minD: 300, maxD: 900, fov: 0.6 }); } catch (e) { av = null; }
    if (!av || !av.ok) { av = null; glFail = true; $('adBox').hidden = true; return null; }
    if (MZ.homeRoom) { try { MZ.homeRoom(av, { narrow: narrow }); av.cv.style.touchAction = 'pan-y'; if (window.MZ_EDIT && MZ.roomEditor) MZ.roomEditor(av); return av; } catch (e) { window.__roomErr = String(e && e.stack || e); if (window.console) console.error(e); } }
    av.cam.dist = narrow ? 640 : 700;
    av.cv.style.touchAction = 'pan-y';
    var saved = {}; try { saved = (JSON.parse(localStorage.getItem(HKEY) || '{}') || {})[narrow ? 'n' : 'w'] || {}; } catch (e) {}
    var dp = HPOS[narrow ? 'n' : 'w'], defs = hDefs().filter(function (d) { return dp[d.k]; }), parts = [];
    hObjs = defs.map(function (d, n) {
      var b = pbox(d.parts), ctr = [(b.mn[0] + b.mx[0]) / 2, (b.mn[1] + b.mx[1]) / 2, (b.mn[2] + b.mx[2]) / 2], dim = Math.max(b.mx[0] - b.mn[0], b.mx[1] - b.mn[1], b.mx[2] - b.mn[2]);
      var o = { k: d.k, go: d.go, c: ctr, sc: d.size / dim, r: d.size * 0.55, a: n * 1.3, w: (n % 2 ? -1 : 1) * (0.55 + (n % 4) * 0.12), i: [], base: [], home: [dp[d.k][0], dp[d.k][1], 0] };
      o.pos = saved[d.k] ? saved[d.k].slice() : o.home.slice();
      d.parts.forEach(function (p) { o.i.push(parts.length); o.base.push(p.mat || MS.T(0, 0, 0)); parts.push(p); });
      return o;
    });
    av.setParts(parts);
    function place(o) {
      var M = MS.mul(MS.T(o.pos[0], o.pos[1] + (o.k === 'balloon' ? 6 * Math.sin(performance.now() / 650) : 0), o.pos[2]), MS.mul(MS.RY(o.a), MS.mul(MS.SC(o.sc), MS.T(-o.c[0], -o.c[1], -o.c[2]))));
      o.i.forEach(function (pi, j) { if (av.parts[pi]) av.parts[pi].mat = MS.mul(M, o.base[j]); });
    }
    av.tick = function (now) {
      var dt = av.lt ? Math.min(0.05, (now - av.lt) / 1000) : 0; av.lt = now;
      hObjs.forEach(function (o) { o.a += o.w * dt; place(o); }); av.dirty = true;
    };
    function save() { try { var all = JSON.parse(localStorage.getItem(HKEY) || '{}') || {}, l = {}; hObjs.forEach(function (o) { l[o.k] = o.pos.map(function (v) { return Math.round(v * 10) / 10; }); }); all[hNarrow ? 'n' : 'w'] = l; localStorage.setItem(HKEY, JSON.stringify(all)); } catch (e) {} }
    av.onGrab = function (x, y) {
      var best = null, bd = 1e9;
      hObjs.forEach(function (o) {
        var sp = av.project(o.pos), e = av.project([o.pos[0] + o.r * Math.cos(av.cam.yaw), o.pos[1], o.pos[2] - o.r * Math.sin(av.cam.yaw)]);
        if (!sp || !e) return;
        var rad = Math.hypot(e[0] - sp[0], e[1] - sp[1]), d = Math.hypot(x - sp[0], y - sp[1]);
        if (d < rad && d < bd) { bd = d; best = o; }
      });
      if (best) { hObjs.splice(hObjs.indexOf(best), 1); hObjs.push(best); av.cv.style.cursor = 'grabbing'; }
      return best;
    };
    av.onDrag = function (o, dx, dy) {
      var c = av.cam, k = c.dist * Math.tan(av.fov / 2) * 2 / Math.max(1, av.cv.clientHeight);
      var cy = Math.cos(c.yaw), sy = Math.sin(c.yaw), cp = Math.cos(c.pitch), sp = Math.sin(c.pitch);
      var rx = [cy, 0, -sy], ux = [-sy * sp, cp, -cy * sp];
      for (var q = 0; q < 3; q++) o.pos[q] = Math.max(-330, Math.min(330, o.pos[q] + (dx * rx[q] - dy * ux[q]) * k));
    };
    av.onDrop = function (o, moved) { av.cv.style.cursor = ''; if (moved) save(); else openHome(o.go); };
    av.resetLayout = function () { hObjs.forEach(function (o) { o.pos = o.home.slice(); }); save(); av.dirty = true; };
    av.dirty = true;
    return av;
  }
  function openHome(g) {
    if (g === 'wrap') { wrapCam = true; go('wrap'); }
    else if (g === 'key') { kCam = true; go('key'); }
    else if (g === 'balloon') { made.shape = 'balloon'; Object.keys(DEFAULTS.balloon).forEach(function (k) { made[k] = DEFAULTS.balloon[k]; }); madeCam = true; go('made'); }
    else if (MZ.get(g)) { made.shape = g; Object.keys(MZ.get(g).defaults).forEach(function (k) { made[k] = MZ.get(g).defaults[k]; }); madeCam = true; go('made'); }
    else if (g !== 'stand' && g !== 'tray' && DEFAULTS[g]) { made.shape = g; Object.keys(DEFAULTS[g]).forEach(function (k) { made[k] = DEFAULTS[g][k]; }); madeCam = true; go('made'); }
    else if (g === 'stand') { made.shape = 'stand'; Object.keys(DEFAULTS.stand).forEach(function (k) { made[k] = DEFAULTS.stand[k]; }); madeCam = true; go('made'); }
    else { made.shape = 'tray'; Object.keys(DEFAULTS.tray).forEach(function (k) { made[k] = DEFAULTS.tray[k]; }); madeCam = true; go('made'); }
  }
  $('hReset').addEventListener('click', function () { if (av && av.resetLayout) av.resetLayout(); });
  $('hLeft').addEventListener('click', function () { if (av) { av.cam.yaw -= 0.3; av.dirty = true; } });
  $('hRight').addEventListener('click', function () { if (av) { av.cam.yaw += 0.3; av.dirty = true; } });
  $('adBadgeB').addEventListener('click', function () { openHome('balloon'); });
  $('adBadge2').addEventListener('click', function () { wrapCam = true; go('wrap'); });
  MZ.products.forEach(function (pr) {
    if (pr.custom !== false || !pr.banner) return;
    var bt = document.createElement('button'); bt.type = 'button'; bt.className = 'adb adb4'; bt.id = 'adBadge_' + pr.id;
    bt.innerHTML = '<b></b><span></span><i aria-hidden="true">\u2192</i>'; bt.querySelector('b').textContent = pr.banner.tag || 'READY'; bt.querySelector('span').textContent = pr.banner.text;
    $('adBadge2').parentNode.insertBefore(bt, $('adBadge2').nextSibling);
    bt.addEventListener('click', function () { openHome(pr.id); });
  });

  // ---------- "in use" popup: a laptop slides into two stands, shown now and then on the front page ----------
  var pop = document.createElement('div'); pop.id = 'usePop'; pop.hidden = true;
  pop.innerHTML = '<style>#usePop{position:fixed;right:22px;bottom:22px;width:420px;max-width:calc(100vw - 24px);z-index:60;border-radius:22px;overflow:hidden;background:#17171a;color:#F5F1EB;border:1px solid rgba(245,241,235,.22);box-shadow:0 24px 60px rgba(0,0,0,.55);transform:translateY(24px);opacity:0;transition:transform .5s cubic-bezier(.2,.8,.2,1),opacity .5s}#usePop.on{transform:none;opacity:1}#usePop .uv img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity 1.2s ease}#usePop .uv img.on{opacity:1;animation:kbz 6.5s ease-out forwards}@keyframes kbz{from{transform:scale(1)}to{transform:scale(1.035)}}#usePop .uv{position:relative;height:262px;overflow:hidden;background:radial-gradient(ellipse 40% 55% at 80% 16%,rgba(255,206,140,.62),transparent 70%),radial-gradient(circle at 12% 30%,rgba(255,190,110,.35) 0 9px,transparent 10px),radial-gradient(circle at 20% 22%,rgba(255,214,160,.28) 0 14px,transparent 15px),radial-gradient(circle at 31% 36%,rgba(255,180,100,.22) 0 7px,transparent 8px),radial-gradient(circle at 64% 28%,rgba(255,220,170,.22) 0 11px,transparent 12px),linear-gradient(180deg,#2c2621 0%,#3d342b 46%,#1b1714 100%)}#usePop .vg{position:absolute;inset:0;z-index:1;pointer-events:none;background:radial-gradient(120% 100% at 50% 45%,transparent 55%,rgba(0,0,0,.62) 100%)}#usePop .gr{position:absolute;inset:0;z-index:1;pointer-events:none;opacity:.16;mix-blend-mode:overlay;background-image:url(data:image/svg+xml;utf8,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%22160%22%20height=%22160%22%3E%3Cfilter%20id=%22n%22%3E%3CfeTurbulence%20type=%22fractalNoise%22%20baseFrequency=%22.9%22%20numOctaves=%222%22/%3E%3C/filter%3E%3Crect%20width=%22160%22%20height=%22160%22%20filter=%22url(%2523n)%22/%3E%3C/svg%3E);animation:grn .6s steps(3) infinite}@keyframes grn{0%{background-position:0 0}33%{background-position:-40px 30px}66%{background-position:25px -35px}100%{background-position:0 0}}#usePop .fl{position:absolute;top:-20%;bottom:-20%;width:26%;left:-40%;z-index:1;pointer-events:none;background:linear-gradient(90deg,transparent,rgba(255,226,180,.16),transparent);transform:skewX(-18deg);animation:flr 7s ease-in-out infinite}@keyframes flr{0%,20%{left:-40%}70%,100%{left:120%}}#usePop .lt{position:absolute;left:14px;bottom:calc(9% + 8px);z-index:2;pointer-events:none;font:800 15px/1 Montserrat,sans-serif;letter-spacing:-.01em;color:#F5F1EB;text-shadow:0 1px 8px rgba(0,0,0,.7)}#usePop .lt small{display:block;margin-top:4px;font:500 10px/1 Montserrat,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#D9B48C}#usePop canvas{width:100%;height:100%;display:block;touch-action:pan-y}#usePop .uv:before,#usePop .uv:after{content:"";position:absolute;left:0;right:0;height:9%;background:#000;z-index:1;pointer-events:none}#usePop .uv:before{top:0}#usePop .uv:after{bottom:0}#usePop .ux{position:absolute;top:10px;right:10px;z-index:2;width:30px;height:30px;border-radius:50%;border:1px solid rgba(245,241,235,.4);background:rgba(0,0,0,.45);color:#F5F1EB;font-size:16px;line-height:1;cursor:pointer}#usePop .ub{padding:14px 18px 18px}#usePop h3{margin:0 0 4px;font-size:18px;line-height:1.25}#usePop p{margin:0 0 12px;font-size:13px;line-height:1.45;color:rgba(245,241,235,.78)}#usePop .ur{display:flex;gap:8px}#usePop .ur button{flex:1;min-height:40px;border-radius:999px;font:600 13px/1 inherit;cursor:pointer;border:1px solid rgba(245,241,235,.4);background:transparent;color:#F5F1EB}#usePop .ur button.go{background:#F5F1EB;color:#17171a;border-color:#F5F1EB}@media (max-width:900px){#usePop{right:12px;left:12px;bottom:12px;width:auto}#usePop .uv{height:200px}}</style>' +
    '<div class="uv" id="useVp"><img class="poster" alt="" hidden><div class="vg"></div><div class="fl"></div><div class="gr"></div><div class="lt">meselle<small>Multipurpose stand</small></div><button class="ux" type="button" aria-label="Close">×</button></div>' +
    '<div class="ub"><h3>Your laptop, standing upright</h3><p>Real meselle stands, real MacBooks. Each stand holds your laptop upright on its edge, frees your desk and keeps it ready to grab. Made in the size you choose.</p><div class="ur"><button type="button" class="go">Design your stand</button><button type="button" class="no">Not now</button></div></div>';
  document.body.appendChild(pop);
  var popOpen = false, popNext = Date.now() + 8000, popT0 = 0;
  function popDismissed() { try { return +(sessionStorage.getItem('meselle-pop') || 0); } catch (e) { return 0; } }
  var POPCAP = ['Dimple pocket stand', 'Big diamond stand'], POPIMG = ["data:image/jpeg;base64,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", "data:image/jpeg;base64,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"], popImgs = [], popSlide = 0, popTm = 0;
  function popBuild() {
    var vp = $('useVp');
    POPIMG.forEach(function (u, n) { var im = new Image(); im.alt = 'meselle stands holding MacBooks upright'; im.src = u; im.decoding = 'async'; vp.insertBefore(im, vp.firstChild); popImgs.push(im); });
    popImgs.reverse();
  }
  function popCycle() {
    popImgs.forEach(function (im, n) { im.classList.toggle('on', n === popSlide); });
    var sm = pop.querySelector('.lt small'); if (sm && popKind === 'laptop') sm.textContent = POPCAP[popSlide];
    popSlide = (popSlide + 1) % popImgs.length;
  }

  var popKind = 'laptop', popRound = 0, pv = null, pvReady = false, popDefs = null;
  function popMat(x, y, z, o) { return new Float32Array([x[0], x[1], x[2], 0, y[0], y[1], y[2], 0, z[0], z[1], z[2], 0, o[0], o[1], o[2], 1]); }
  function popSlab(w, h, t, r) {
    var mb = new GLV.MB(), n = 8, pts = [], i, k, cs = [[w / 2 - r, h / 2 - r, 0], [-w / 2 + r, h / 2 - r, 90], [-w / 2 + r, -h / 2 + r, 180], [w / 2 - r, -h / 2 + r, 270]];
    for (k = 0; k < 4; k++) for (i = 0; i <= n; i++) { var a = (cs[k][2] + i / n * 90) * Math.PI / 180; pts.push([cs[k][0] + Math.cos(a) * r, cs[k][1] + Math.sin(a) * r]); }
    var N = pts.length, c0 = mb.v(0, t, 0), c1 = mb.v(0, 0, 0), top = [], bot = [];
    for (i = 0; i < N; i++) { top.push(mb.v(pts[i][0], t, -pts[i][1])); bot.push(mb.v(pts[i][0], 0, -pts[i][1])); }
    for (i = 0; i < N; i++) { var j = (i + 1) % N; mb.tri(c0, top[j], top[i]); mb.tri(c1, bot[i], bot[j]); mb.q([pts[i][0], 0, -pts[i][1]], [pts[j][0], 0, -pts[j][1]], [pts[j][0], t, -pts[j][1]], [pts[i][0], t, -pts[i][1]]); }
    return mb;
  }
  function popPhoneScreen() {
    var c = document.createElement('canvas'); c.width = 400; c.height = 800; var x = c.getContext('2d');
        x.clearRect(0, 0, 400, 800); x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = '700 150px Montserrat, "Helvetica Neue", Arial, sans-serif'; x.fillText('9:41', 200, 250);
    x.font = '600 28px Inter, Arial, sans-serif'; x.fillText('Thursday 17 December', 200, 305); x.font = '700 30px Inter, Arial, sans-serif'; x.fillText('\u26A1 Charging', 200, 735);
    return c;
  }
  function popSphereBuild() {
    if (pv) return;
    var cv = document.createElement('canvas'); cv.className = 'psc'; $('useVp').insertBefore(cv, $('useVp').firstChild);
    try { pv = new GLV.Viewer(cv, { yaw: 0.4, pitch: 0.2, dist: 400, auto: 0, noPan: true, minD: 200, maxD: 900, fov: 0.6, t: [0, 58, 10] }); } catch (e) { pv = null; }
    if (!pv || !pv.ok) { pv = null; return; }
    sphLoad('dimples').then(function () {
      var d = SPHD.dimples, parts = [];
      // oak desk
      var wc = document.createElement('canvas'); wc.width = 1024; wc.height = 512; var wx = wc.getContext('2d'), wi, seed = 11, R = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
      for (wi = 0; wi < 220; wi++) { var wy = R() * 512, wl = 200 + R() * 800, w0 = R() * 1024; wx.strokeStyle = 'rgba(255,255,255,' + (0.12 + R() * 0.5) + ')'; wx.lineWidth = 0.5 + R() * 2; wx.beginPath(); wx.moveTo(w0, wy); wx.bezierCurveTo(w0 + wl * 0.3, wy + (R() - 0.5) * 7, w0 + wl * 0.6, wy + (R() - 0.5) * 7, w0 + wl, wy + (R() - 0.5) * 5); wx.stroke(); }
      var wood = [0.46, 0.34, 0.25], DW = 420, DD = 260, dsk = new GLV.MB(), dtop = new GLV.MB(); dsk.box(-DW, -16, -DD, DW, 0, DD);
      dtop.q([-DW, 0.05, DD], [DW, 0.05, DD], [DW, 0.05, -DD], [-DW, 0.05, -DD], function (q) { return [(q[0] + DW) / (2 * DW), (DD - q[2]) / (2 * DD)]; });
      var dtp = MS.part(dtop, wood, { spec: 0.4, bump: 0.5 }); dtp.tex = wc; dtp.texCol = [0.26, 0.17, 0.1];
      parts.push(MS.part(dsk, [wood[0] * 0.7, wood[1] * 0.7, wood[2] * 0.7], { spec: 0.2 }), dtp);
      parts.push({ stride: 8, pos: d.pos, idx: d.idx, col: MS.COLS.white, pat: 0, spec: 0.3 });
      // phone: black slab, screen on top
      var ph = MS.part(popSlab(71.5, 147, 7.6, 10), [0.06, 0.06, 0.07], { spec: 0.7 });
      var scr = new GLV.MB(); scr.q([-34, 7.65, 71], [34, 7.65, 71], [34, 7.65, -71], [-34, 7.65, -71], function (q) { return [(q[0] + 34) / 68, (q[2] + 71) / 142]; });
      var sp = MS.part(scr, [0.07, 0.15, 0.2], { spec: 0.9, bump: 0.01 }); sp.tex = popPhoneScreen(); sp.texCol = [0.95, 0.96, 0.98];
      parts.push(ph, sp); pv.setParts(parts); pvReady = true;
      var ease = function (t) { return t * t * t; }, easeIO = function (t) { return t * t * (3 - 2 * t); };
      var nrm = [0, 0.83, 0.56], dwn = [0, -0.56, 0.83], seat = [0, 63.8 + 1.4, 26];
      pv.tick = function (now) {
        var t = ((now - popT0) / 1000) % 10, s, k = 0;
        if (t < 1.0) s = 1; else if (t < 2.7) s = 1 - ease((t - 1.0) / 1.7); else if (t < 3.2) { s = 0; k = Math.sin((t - 2.7) / 0.5 * Math.PI) * 0.06; } else if (t < 7.6) s = 0; else if (t < 9.2) s = easeIO((t - 7.6) / 1.6); else s = 1;
        var off = 70 * s + 14 * k * 0, ox = nrm[0] * off + dwn[0] * (-30 * s), oy = nrm[1] * off + dwn[1] * (-30 * s) + 2 * k, oz = nrm[2] * off + dwn[2] * (-30 * s);
        var wob = s > 0 ? 0.08 * Math.sin(t * 2.2) * s : 0, cw = Math.cos(wob), sw = Math.sin(wob);
        var xa = [cw, 0, -sw], za = [dwn[0] * cw + 0, dwn[1], dwn[2] * cw], ya = nrm;
        var M = popMat([1, 0, 0], ya, dwn, [seat[0] + ox, seat[1] + oy, seat[2] + oz]);
        pv.parts[3].mat = M; pv.parts[4].mat = M;
        pv.cam.yaw = 0.42 + 0.3 * Math.sin(t * Math.PI / 5); pv.cam.pitch = 0.2 + 0.04 * Math.sin(t * Math.PI / 5 + 1); pv.cam.dist = 400 - 40 * (t / 10);
        pv.dirty = true;
      };
    });
  }

  var pb = null;
  function popBalloonBuild() {
    if (pb) return;
    var cv = document.createElement('canvas'); cv.className = 'psc'; $('useVp').insertBefore(cv, $('useVp').firstChild);
    try { pb = new GLV.Viewer(cv, { yaw: 0.0, pitch: 0.06, dist: 520, auto: 0, noPan: true, minD: 150, maxD: 900, fov: 0.6, t: [0, 70, 0] }); } catch (e) { pb = null; }
    if (!pb || !pb.ok) { pb = null; return; }
    var g1 = balloonGeo('HI!', 80, 15, true, 0.9), parts = [], mk = new GLV.MB();
    var main = { stride: 8, pos: g1.pos, idx: g1.idx, col: MS.COLS.rose, pat: 0, spec: 0.95, bump: 0, mat: MS.T(0, 70, 0) }; parts.push(main);
    var g2 = balloonGeo('A', 46, 11, true, 0.8), sm = { stride: 8, pos: g2.pos, idx: g2.idx, col: MS.COLS.gold, pat: 0, spec: 0.95, bump: 0, mat: MS.T(0, 0, 0) }; parts.push(sm);
    mk.box(-0.5, -70, -0.5, 0.5, 0, 0.5); var rib = MS.part(mk, [0.9, 0.85, 0.8], { spec: 0.2, mat: MS.T(0, 0, 0) }); parts.push(rib);
    pb.setParts(parts);
    var W1 = g1.W, H1 = g1.H, W2 = g2.W, H2 = g2.H;
    pb.tick = function (now) {
      var t = (now - popT0) / 1000, bob = 7 * Math.sin(t * 1.25), ang = 0.5 * Math.sin(t * 0.7), roll = 0.05 * Math.sin(t * 0.9 + 1);
      var c = Math.cos(roll), sn = Math.sin(roll);
      main.mat = MS.mul(MS.T(-W2 / 2 - 8, 58 + bob + H1 / 2, 0), MS.mul(MS.RY(ang), MS.T(0, -H1 / 2, 0)));
      var bob2 = 6 * Math.sin(t * 1.5 + 2), ang2 = -0.55 * Math.sin(t * 0.8 + 1);
      sm.mat = MS.mul(MS.T(W1 / 2 + 6, 30 + bob2 + H2 / 2, -20), MS.mul(MS.RY(ang2), MS.T(0, -H2 / 2, 0)));
      rib.mat = MS.T(-W2 / 2 - 8, 58 + bob, 0);
      pb.cam.dist = 530 - 30 * Math.min(1, t / 6); pb.cam.yaw = 0.12 * Math.sin(t * 0.4); pb.dirty = true;
    };
  }

  // pop-up ads that live in product files (product.ad): one canvas each, built the first time it is shown
  var popAds = {};
  function popPlugBuild(PL) {
    if (popAds[PL.id] !== undefined) return popAds[PL.id];
    var cv = document.createElement('canvas'), v = null, b;
    cv.className = 'psc'; $('useVp').insertBefore(cv, $('useVp').firstChild);
    try { v = new GLV.Viewer(cv, { yaw: 0.0, pitch: 0.1, dist: PL.ad.dist || 520, auto: 0, noPan: true, minD: 100, maxD: 1000, fov: 0.6, t: PL.ad.t || [0, 100, 0] }); } catch (e) { v = null; }
    if (!v || !v.ok) { cv.parentNode.removeChild(cv); popAds[PL.id] = null; return null; }
    b = PL.ad.build(MZ.core); v.setParts(b.parts);
    v.tick = function (now) { b.tick(v, (now - popT0) / 1000); v.dirty = true; };
    popAds[PL.id] = { v: v, cv: cv }; return popAds[PL.id];
  }
  var psc = null, psCur = -1, PSORD = [['facets', 'white'], ['dimples', 'black'], ['waffle', 'white'], ['ripples', 'black'], ['spiral', 'white'], ['watch', 'black']], PSNAME = ['Facets', 'Dimples', 'Waffle', 'Ripples', 'Spiral', 'Apple Watch'];
  function popSpriteBuild() {
    if (psc) return; var cv = document.createElement('canvas'); cv.className = 'psp'; cv.width = cv.height = 560; $('useVp').insertBefore(cv, $('useVp').firstChild); psc = cv;
    PSORD.forEach(function (o) { spImg(o[0], o[1]); });
  }
  function popSpriteDraw(now) {
    var t = Math.max(0, (now - popT0) / 1000), per = 3.4, idx = Math.floor(t / per) % PSORD.length, fr = (t % per) / per, o = PSORD[idx], im = spImg(o[0], o[1]);
    if (idx !== psCur) { psCur = idx; var sm = pop.querySelector('.lt small'); if (sm) sm.textContent = 'MagSafe sphere \u00b7 ' + PSNAME[idx]; }
    var ph2 = Math.round($('useVp').clientHeight * 0.86); if (ph2 > 40 && psc.style.height !== ph2 + 'px') { psc.style.width = psc.style.height = ph2 + 'px'; }
    var cx = psc.getContext('2d'); cx.clearRect(0, 0, 560, 560); if (!im.complete || !im.naturalWidth) return;
    var fi = Math.floor(t * 3.2) % 20, a = Math.min(1, fr * 7, (1 - fr) * 7), sc = 0.94 + 0.06 * Math.min(1, fr * 5);
    cx.globalAlpha = a; var d = 560 * sc, off = (560 - d) / 2; cx.drawImage(im, (fi % 5) * 300, Math.floor(fi / 5) * 300, 300, 300, off, off, d, d); cx.globalAlpha = 1;
  }
  function popShow() {
    if (popOpen) return;
    var kinds = MZ.products.filter(function (q) { return q.ad; }).map(function (q) { return q.id; }).concat(['sphere', 'raiser']);
    popKind = kinds[popRound++ % kinds.length];
    var POSTER = { sphere: ['data/ad-sphere.jpg', 'Sphere MagSafe charger stand'], rod: ['data/ad-rod.jpg', 'Belt clip fishing rod holder'], raiser: ['data/ad-raiser.jpg', 'Black cabinet raiser holding a food box above kitchen towels'] }, poImg = pop.querySelector('.poster'), poUv = pop.querySelector('.uv');
    if (!popDefs) popDefs = { h: pop.querySelector('h3').textContent, p: pop.querySelector('.ub p').textContent, g: pop.querySelector('.go').textContent, c: pop.querySelector('.lt small').textContent };
    if (MZ.get(popKind) && MZ.get(popKind).ad) {
      var AD = MZ.get(popKind).ad;
      if (POSTER[popKind] || popPlugBuild(MZ.get(popKind))) { pop.querySelector('h3').textContent = AD.title; pop.querySelector('.ub p').textContent = AD.text; pop.querySelector('.go').textContent = AD.go; pop.querySelector('.lt small').textContent = AD.tag; }
      else popKind = 'sphere';
    }
    if (popKind === 'sphere') {
      /* the poster replaces the little 3D sprite */
      pop.querySelector('h3').textContent = "Charge like it's floating"; pop.querySelector('.ub p').textContent = 'Snap your phone on by magnet and it floats at a comfortable angle, charging. Five textures plus an Apple Watch sphere. Pick yours.'; pop.querySelector('.go').textContent = 'See the spheres'; pop.querySelector('.lt small').textContent = 'Sphere collection';
      if (!POSTER.sphere) { popSpriteBuild(); psCur = -1; }
    }
    if (popKind === 'raiser') {
      pop.querySelector('h3').textContent = 'Double the space inside your cabinet'; pop.querySelector('.ub p').textContent = 'A sturdy raiser lifts the box on top and keeps your towels, bags and small things neatly underneath. Choose the width, depth, height and corner radius to fit your shelf exactly.'; pop.querySelector('.go').textContent = 'Size my cabinet raiser'; pop.querySelector('.lt small').textContent = popDefs.c;
    }
    if (popKind === 'balloon') {
      pop.querySelector('h3').textContent = 'Print your own balloon letters'; pop.querySelector('.ub p').textContent = 'Type any letters. They print puffed up like real balloons, with wrinkles and shine. Best in silk filament.'; pop.querySelector('.go').textContent = 'Make my letters'; pop.querySelector('.lt small').textContent = 'Balloon letters';
      popBalloonBuild(); if (!pb) popKind = 'laptop';
    }
    if (popKind === 'laptop') { pop.querySelector('h3').textContent = popDefs.h; pop.querySelector('.ub p').textContent = popDefs.p; pop.querySelector('.go').textContent = popDefs.g; if (!popImgs.length) popBuild(); }
    popImgs.forEach(function (im) { im.style.display = popKind === 'laptop' ? '' : 'none'; }); if (psc) psc.style.display = popKind === 'sphere' ? 'block' : 'none'; if (pv) pv.cv.style.display = 'none'; if (pb) pb.cv.style.display = popKind === 'balloon' ? 'block' : 'none'; Object.keys(popAds).forEach(function (id) { if (popAds[id]) popAds[id].cv.style.display = id === popKind ? 'block' : 'none'; });
    var po = POSTER[popKind]; if (po) { poImg.src = po[0]; poImg.alt = po[1]; poImg.hidden = false; popImgs.forEach(function (im) { im.style.display = 'none'; }); if (psc) psc.style.display = 'none'; if (pb) pb.cv.style.display = 'none'; Object.keys(popAds).forEach(function (id) { if (popAds[id]) popAds[id].cv.style.display = 'none'; }); } else poImg.hidden = true;
    poUv.classList.toggle('po', !!po);
    popOpen = true; popT0 = performance.now(); pop.hidden = false; popSlide = 0; clearInterval(popTm); if (popKind === 'laptop') { popCycle(); popTm = setInterval(popCycle, 4800); } requestAnimationFrame(function () { pop.classList.add('on'); });
  }
  function POSTER_ON() { var im = pop.querySelector('.poster'); return !!(im && !im.hidden); }
  function popHide(count) {
    popOpen = false; clearInterval(popTm); pop.classList.remove('on'); setTimeout(function () { if (!popOpen) pop.hidden = true; }, 520);
    popNext = Date.now() + 90000;
    if (count) { try { sessionStorage.setItem('meselle-pop', String(popDismissed() + 1)); } catch (e) {} }
  }
  pop.querySelector('.ux').addEventListener('click', function () { popHide(true); });
  pop.querySelector('.no').addEventListener('click', function () { popHide(true); });
  pop.querySelector('.go').addEventListener('click', function () { popHide(false); popNext = Infinity; if (popKind === 'sphere') { setRoom('sphere'); go('pick'); } else if (popKind === 'balloon') openHome('balloon'); else if (popKind === 'raiser') openHome('raiser'); else if (MZ.get(popKind)) openHome(popKind); else openHome('stand'); });
  setInterval(function () {
    if (popOpen) { if (st.phase !== 'home' && st.phase !== 'shop') popHide(false); return; }
    if (Date.now() >= popNext && (st.phase === 'home' || st.phase === 'shop') && popDismissed() < 2) popShow();
  }, 3000);

  function loop(now) {
    var ph = st.phase;
    if (popOpen && popKind === 'sphere' && psc && !POSTER_ON()) popSpriteDraw(now);
    if (popOpen && popKind === 'balloon' && pb) pb.frame(now);
    if (popOpen && popAds[popKind]) popAds[popKind].v.frame(now);
    if ((ph === 'made' || ph === 'pick' || ph === 'wrap' || ph === 'key') && gv) gv.frame(now);
    else if (ph === 'home') { var a = ensureAd(); if (a) a.frame(now); }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  // ---------- product list: the details card can be folded down to a slim bar so the products behind stay visible ----------
  (function () {
    var pn = document.getElementById('pPanel'), fb = document.getElementById('pFold'); if (!pn || !fb) return;
    function setFold(on, keep) {
      pn.classList.toggle('fold', on); fb.setAttribute('aria-expanded', String(!on)); fb.setAttribute('aria-label', on ? 'Show details' : 'Hide details'); fb.title = on ? 'Show details' : 'Hide details to see the products behind';
      if (!keep) { try { sessionStorage.setItem('meselle-fold', on ? '1' : '0'); } catch (e) {} }
    }
    fb.addEventListener('click', function (ev) { ev.stopPropagation(); setFold(!pn.classList.contains('fold')); });
    var was = null; try { was = sessionStorage.getItem('meselle-fold'); } catch (e) {}
    if (was === '1') setFold(true, true);
  })();

  // ---------- view controls: rotate / move / reset, and hide the options panel ----------
  function setMode(m) {
    st.mode = m; if (gv) gv.mode = m;
    Array.prototype.forEach.call(document.querySelectorAll('.vm[data-mode]'), function (b) {
      var on = b.getAttribute('data-mode') === m;
      b.setAttribute('aria-pressed', String(on));
      b.classList.toggle('on', on);
    });
    stage.style.cursor = m === 'move' ? 'move' : '';
  }
  Array.prototype.forEach.call(document.querySelectorAll('.vm'), function (b) {
    b.addEventListener('click', function () {
      if (b.getAttribute('data-act') === 'ruler') { rulerToggle(); return; }
      if (b.getAttribute('data-act') === 'reset') {
        setMode('rotate');
        if (st.phase === 'made') { madeCam = true; applyMade(); } else if (st.phase === 'wrap') { wrapCam = true; applyWrap(); } else if (st.phase === 'key') { kCam = true; applyKey(); } else if (st.phase === 'pick') scenePick(); else { st.px = 0; st.py = 0; st.tx = -22; st.ty = 32; applyTray(); }
      } else setMode(b.getAttribute('data-mode'));
    });
  });
  Array.prototype.forEach.call(document.querySelectorAll('.ptoggle'), function (b) {
    b.addEventListener('click', function () {
      var p = b.parentNode, min = !p.classList.contains('min');
      p.classList.toggle('min', min);
      b.textContent = min ? 'Show options' : 'Hide options';
      b.setAttribute('aria-expanded', String(!min));
    });
  });


  // ---------- ruler: tap one point, tap another, read the distance in mm ----------
  function ruEls() {
    if (ru.el) return ru.el;
    var box = $('glBox'), NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'rsvg');
    svg.innerHTML = '<line class="rl" x1="0" y1="0" x2="0" y2="0"></line><circle class="rh" r="7"></circle><circle class="rp" r="6"></circle><circle class="rp" r="6"></circle>';
    box.appendChild(svg);
    var lab = document.createElement('div'); lab.className = 'rlab'; box.appendChild(lab);
    var bar = document.createElement('div'); bar.className = 'rbar';
    bar.innerHTML = '<span class="rmsg"></span><button type="button" data-r="undo">Undo</button><button type="button" data-r="clear">Clear</button><button type="button" data-r="done">Done</button>';
    box.appendChild(bar);
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; var k = b.getAttribute('data-r');
      if (k === 'undo') ru.pts.pop(); else if (k === 'clear') ru.pts = []; else if (k === 'done') { rulerOff(); return; }
      rulerUI(); if (gv) gv.dirty = true;
    });
    ru.el = { svg: svg, line: svg.querySelector('.rl'), hv: svg.querySelector('.rh'), p: svg.querySelectorAll('.rp'), lab: lab, bar: bar, msg: bar.querySelector('.rmsg') };
    return ru.el;
  }
  function rulerDist() { var a = ru.pts[0], b = ru.pts[1]; return a && b ? { d: Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), x: Math.abs(b[0] - a[0]), y: Math.abs(b[1] - a[1]), z: Math.abs(b[2] - a[2]) } : null; }
  function rulerUI() {
    var E = ruEls(), n = ru.pts.length, r = rulerDist();
    E.bar.style.display = ru.on ? 'flex' : 'none'; E.svg.style.display = ru.on ? 'block' : 'none';
    E.msg.textContent = n === 0 ? 'Ruler: tap the first point' : n === 1 ? 'Now tap the second point' : 'Measured ' + r1(r.d) + ' mm. Allow 1–2 mm extra so it fits easily.';
    E.lab.innerHTML = r ? '<b>' + r1(r.d) + ' mm</b><small>Width ' + r1(r.x) + ' · Depth ' + r1(r.z) + ' · Height ' + r1(r.y) + '</small>' : '';
    E.lab.style.display = r && ru.on ? 'block' : 'none';
    Array.prototype.forEach.call(document.querySelectorAll('.vm[data-act=ruler]'), function (b) { b.classList.toggle('on', ru.on); b.setAttribute('aria-pressed', String(ru.on)); });
  }
  function rulerDraw(v) {
    if (!ru.on || !ru.el) return; var E = ru.el, s = ru.pts.map(function (p) { return v.project(p); });
    [0, 1].forEach(function (i) { var c = E.p[i], q = s[i]; c.style.display = q ? 'block' : 'none'; if (q) { c.setAttribute('cx', q[0]); c.setAttribute('cy', q[1]); } });
    var ok = s[0] && s[1]; E.line.style.display = ok ? 'block' : 'none';
    if (ok) { E.line.setAttribute('x1', s[0][0]); E.line.setAttribute('y1', s[0][1]); E.line.setAttribute('x2', s[1][0]); E.line.setAttribute('y2', s[1][1]);
      E.lab.style.transform = 'translate(' + ((s[0][0] + s[1][0]) / 2).toFixed(1) + 'px,' + ((s[0][1] + s[1][1]) / 2).toFixed(1) + 'px) translate(-50%,-135%)'; }
    var h = ru.hv ? v.project(ru.hv) : null; E.hv.style.display = h ? 'block' : 'none'; if (h) { E.hv.setAttribute('cx', h[0]); E.hv.setAttribute('cy', h[1]); }
  }
  function rulerTap(x, y) {
    if (!ru.on || !gv) return; var h = gv.pick(x, y, 14); if (!h) return;
    if (ru.pts.length >= 2) ru.pts = []; ru.pts.push(h.p); ru.hv = null; rulerUI(); gv.dirty = true;
  }
  function rulerHover(x, y) {
    var now = performance.now(); if (!ru.on || !gv || now - ru.hvT < 50) return; ru.hvT = now;
    var h = gv.pick(x, y, 14); ru.hv = h ? h.p : null; gv.dirty = true;
  }
  function rulerClear() { ru.pts = []; ru.hv = null; if (ru.el) rulerUI(); }
  function rulerOn() {
    var v = ensureGL(); if (!v) return; ru.on = true; ru.pts = []; ru.hv = null; v.onTap = rulerTap; v.onHover = rulerHover; v.overlay = rulerDraw;
    $('glc').style.cursor = 'crosshair'; rulerUI(); v.dirty = true;
  }
  function rulerOff() {
    ru.on = false; ru.pts = []; ru.hv = null; if (gv) { gv.onTap = null; gv.onHover = null; gv.overlay = null; gv.dirty = true; }
    $('glc').style.cursor = ''; if (ru.el) rulerUI();
  }
  function rulerToggle() { if (ru.on) rulerOff(); else rulerOn(); }

  // ---------- whatsapp ----------
  var WA = 'https://wa.me/60179016630?text=';
  function waUpdate() {
    var msg = "Hi meselle, I'm interested in customizing";
    if (st.phase === 'pick' && pkRoom === 'sphere') msg = "Hi meselle, I'm interested in the " + (spSel >= 0 ? SPHERE_ITEMS[spSel].name + ' in ' + spCol : 'meselle sphere collection') + '. Could you tell me the price please?';
    else if (st.phase === 'pick') { var pp = PICKS[st.pi]; msg = pp.shape ? "Hi meselle, I'm interested in a custom " + pp.name.toLowerCase() + ((pp.id === 'raiser' || pp.id === 'balloon' || (MZ.get(pp.id) && MZ.get(pp.id).askPrice)) ? '. Could you tell me the price please?' : '') : "Hi meselle, I'd like a custom product made. Here's what I need: "; }
    else if (st.phase === 'made') msg = madeMsg();
    else if (st.phase === 'wrap') msg = wrapMsg();
    else if (st.phase === 'key') msg = kMsg();
    else if (st.phase === 'tray') msg += ' a tray: ' + tray.w + ' x ' + tray.d + ' x ' + tray.h + ' mm (W x D x H)';
    var href = WA + encodeURIComponent(msg);
    Array.prototype.forEach.call(document.querySelectorAll('a.wa'), function (el) { el.setAttribute('href', href); });
    $('spWa').setAttribute('href', WA + encodeURIComponent("Hi meselle, I'm interested in the " + (spSel >= 0 ? SPHERE_ITEMS[spSel].name + ' in ' + spCol : 'meselle sphere collection') + '. Could you tell me the price please?'));
    $('pkWa').setAttribute('href', WA + encodeURIComponent("Hi meselle, I'd like a custom product made. Here's what I need: "));
    $('mSend').setAttribute('href', WA + encodeURIComponent(madeMsg()));
    $('wSend').setAttribute('href', WA + encodeURIComponent(wrapMsg()));
    $('kSend').setAttribute('href', WA + encodeURIComponent(kMsg()));
    $('tWa').setAttribute('href', WA + encodeURIComponent("Hi meselle, I'd like to order a custom size tray & cup: " + tray.w + ' x ' + tray.d + ' x ' + tray.h + ' mm (W x D x H)'));
  }
  var _setIdle = setIdle, _applyTray = applyTray;
  setIdle = function (m) { _setIdle(m); waUpdate(); };
  applyTray = function () { _applyTray(); waUpdate(); };

  // ---------- buttons ----------
  $('toCustom').addEventListener('click', function () { setRoom('custom'); go('pick'); });
  $('toCustomTop').addEventListener('click', function () { setRoom('custom'); go('pick'); });
  $('toSphere').addEventListener('click', function () { setRoom('sphere'); go('pick'); });
  $('toSphereTop').addEventListener('click', function () { setRoom('sphere'); go('pick'); });
  $('adBadge').addEventListener('click', function () { made.shape = 'stand'; Object.keys(DEFAULTS.stand).forEach(function (k) { made[k] = DEFAULTS.stand[k]; }); madeCam = true; go('made'); });
  $('toShop').addEventListener('click', function () { go('shop'); });
  $('toHome').addEventListener('click', function () { go('home'); });
  $('hLeft').addEventListener('click', function () { st.hry -= 30; applyHome(); });
  $('hRight').addEventListener('click', function () { st.hry += 30; applyHome(); });
  $('sLeft').addEventListener('click', function () { snapTo((nearest() - 1 + cur.list.length) % cur.list.length); });
  $('sRight').addEventListener('click', function () { snapTo((nearest() + 1) % cur.list.length); });

  // start
  buildShop();
  buildCats();
  st.ssy = -cur.pos[0].y;
  applyHome();
  applyShop();
  applyTray();
  applyMade();
  applyPick();
  setIdle('home');
})();
