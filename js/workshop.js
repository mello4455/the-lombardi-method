/* ============================================================
   The Lombardi Method — workshop
   A small, dependency-free SVG worktable. Everything is local.
   ============================================================ */

(function () {
  'use strict';

  var W = 1000;
  var H = 700;
  var STORE = 'lombardi-workshop-v1';
  var ZOOMS = [1, 1.5, 2.2];

  var state = {
    subject: '',
    period: '',
    nodes: [],
    edges: [],
    seq: 1
  };

  var ui = {
    mode: 'move',
    selected: null,
    pending: null,
    dragging: null
  };

  var zoomIndex = 0;

  var svg = document.getElementById('sheet');
  var graph = document.getElementById('graph');
  var titleEl = document.getElementById('sheet-title');
  var subEl = document.getElementById('sheet-sub');
  var emptyEl = document.getElementById('empty');
  var hintEl = document.getElementById('hint');
  var selectionEl = document.getElementById('selection');
  var listEl = document.getElementById('entity-list');
  var readingEl = document.getElementById('reading');
  var subjectInput = document.getElementById('subject');
  var periodInput = document.getElementById('period');
  var presetSelect = document.getElementById('preset');
  var copyBtn = document.getElementById('copy-caption');

  if (!svg || !graph) return;

  var HINTS = {
    move: 'Click a name to edit it. Drag to move it. Click a curved line to change its verb, its direction, or its line weight.',
    connect: 'Click the first actor, then the second. Then give the line a verb — a line without a verb is a suspicion.',
    pending: 'Now click the second actor. To cancel, click the same name again or press Escape.'
  };

  /* ---------- starters ------------------------------------- */

  var PRESETS = {
    container: {
      subject: 'The shipping container',
      period: 'ca. 1956–68',
      nodes: [
        ['Malcom McLean', 'person'],
        ['McLean Trucking', 'org'],
        ['Pan-Atlantic Steamship', 'org'],
        ['Ideal X', 'event'],
        ['Port Newark', 'org'],
        ['Port of Houston', 'org'],
        ['Matson Navigation', 'org'],
        ['Sea-Land Service', 'org']
      ],
      positions: [[220, 180], [120, 330], [330, 300], [430, 150], [540, 270], [620, 450], [790, 230], [520, 500]],
      edges: [
        [0, 1, 'founded, 1934', 'solid', 'forward'],
        [0, 2, 'purchased, 1955', 'solid', 'forward'],
        [2, 3, 'converted tanker', 'solid', 'forward'],
        [3, 4, 'sailing, April 1956', 'solid', 'forward'],
        [3, 5, 'arrival, 26 April 1956', 'solid', 'forward'],
        [2, 7, 'renamed, 1960', 'solid', 'forward'],
        [6, 7, 'rival service, West Coast', 'dashed', 'none']
      ]
    },
    composite: {
      subject: 'A composite specimen: the water contract',
      period: '1998–2011 (invented)',
      nodes: [
        ['City utilities board', 'org'],
        ['Meridian Water plc', 'org'],
        ['Councillor R., chair', 'person'],
        ['Halcrow & Stead', 'org'],
        ['Northbank bond underwriter', 'org'],
        ['Regional regulator', 'org'],
        ['The Ledger', 'org'],
        ['Residents’ association', 'org']
      ],
      positions: [[240, 180], [430, 140], [180, 340], [400, 330], [630, 220], [660, 430], [300, 480], [120, 480]],
      edges: [
        [0, 1, 'operating contract, 1998', 'solid', 'forward'],
        [2, 0, 'chair, 1998–2011', 'solid', 'forward'],
        [1, 3, 'engineering subcontract', 'solid', 'forward'],
        [1, 4, 'bond issue, 2003', 'solid', 'forward'],
        [4, 5, 'filing, 2004', 'dashed', 'forward'],
        [6, 1, 'reported, 2009', 'dashed', 'forward'],
        [7, 2, 'constituents', 'dashed', 'none'],
        [0, 3, 'procurement', 'dashed', 'forward']
      ]
    }
  };

  /* ---------- small helpers -------------------------------- */

  function round(n) {
    return Math.round(n * 10) / 10;
  }

  function clamp(n, min, max) {
    return Math.min(max, Math.max(min, n));
  }

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function slug(value) {
    return String(value || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 60) || 'lombardi-study';
  }

  function getNode(id) {
    for (var i = 0; i < state.nodes.length; i++) {
      if (state.nodes[i].id === id) return state.nodes[i];
    }
    return null;
  }

  function getEdge(id) {
    for (var i = 0; i < state.edges.length; i++) {
      if (state.edges[i].id === id) return state.edges[i];
    }
    return null;
  }

  function isSelected(type, id) {
    return !!ui.selected && ui.selected.type === type && ui.selected.id === id;
  }

  function setHint(text) {
    if (hintEl) hintEl.textContent = text;
  }

  function option(value, label, current) {
    return '<option value="' + value + '"' + (value === current ? ' selected' : '') + '>' + label + '</option>';
  }

  /* ---------- geometry ------------------------------------- */

  function trimToward(point, cx, cy, r) {
    var dx = cx - point.x;
    var dy = cy - point.y;
    var len = Math.sqrt(dx * dx + dy * dy) || 1;
    return { x: point.x + (dx / len) * r, y: point.y + (dy / len) * r };
  }

  function curveGeometry(a, b, bow) {
    var dx = b.x - a.x;
    var dy = b.y - a.y;
    var len = Math.sqrt(dx * dx + dy * dy) || 1;
    var nx = -dy / len;
    var ny = dx / len;
    var offset = Math.min(120, len * 0.22) * (bow || 1);
    var cx = (a.x + b.x) / 2 + nx * offset;
    var cy = (a.y + b.y) / 2 + ny * offset;
    var start = trimToward(a, cx, cy, 17);
    var end = trimToward(b, cx, cy, 17);
    return {
      d: 'M' + round(start.x) + ',' + round(start.y) + ' Q' + round(cx) + ',' + round(cy) + ' ' + round(end.x) + ',' + round(end.y),
      lx: 0.25 * start.x + 0.5 * cx + 0.25 * end.x,
      ly: 0.25 * start.y + 0.5 * cy + 0.25 * end.y
    };
  }

  function freeSpot() {
    var best = null;
    for (var i = 0; i < 80; i++) {
      var x = 160 + Math.random() * (W - 400);
      var y = 150 + Math.random() * (H - 320);
      var spacing = 10000;
      for (var j = 0; j < state.nodes.length; j++) {
        var dx = state.nodes[j].x - x;
        var dy = state.nodes[j].y - y;
        spacing = Math.min(spacing, Math.sqrt(dx * dx + dy * dy));
      }
      if (spacing > 130) return { x: x, y: y };
      if (!best || spacing > best.spacing) best = { x: x, y: y, spacing: spacing };
    }
    return best || { x: 400, y: 300 };
  }

  /* ---------- rendering ------------------------------------ */

  function shapeMarkup(kind) {
    if (kind === 'person') return '<circle class="node__shape" r="7"/>';
    if (kind === 'org') return '<rect class="node__shape" x="-7" y="-7" width="14" height="14"/>';
    if (kind === 'event') return '<path class="node__shape" d="M0,-8 L8,0 L0,8 L-8,0 Z"/>';
    return '<rect class="node__shape" x="-9" y="-6" width="18" height="12"/>';
  }

  function renderSheet() {
    var out = [];

    state.edges.forEach(function (edge) {
      var a = getNode(edge.a);
      var b = getNode(edge.b);
      if (!a || !b) return;
      var geo = curveGeometry(a, b, edge.bow);
      var selected = isSelected('edge', edge.id);
      var markers = '';
      if (edge.arrow === 'forward' || edge.arrow === 'both') {
        markers += ' marker-end="url(#' + (selected ? 'm-end-rust' : 'm-end-ink') + ')"';
      }
      if (edge.arrow === 'back' || edge.arrow === 'both') {
        markers += ' marker-start="url(#' + (selected ? 'm-start-rust' : 'm-start-ink') + ')"';
      }
      out.push(
        '<g class="edge' + (edge.style === 'dashed' ? ' edge--dashed' : '') + (selected ? ' is-selected' : '') + '" data-edge="' + edge.id + '">' +
          '<path class="edge__hit" d="' + geo.d + '"/>' +
          '<path class="edge__line" d="' + geo.d + '"' + markers + '/>' +
          (edge.label ? '<text class="edge__label" x="' + round(geo.lx) + '" y="' + round(geo.ly) + '">' + esc(edge.label) + '</text>' : '') +
        '</g>'
      );
    });

    state.nodes.forEach(function (node) {
      var selected = isSelected('node', node.id);
      var pending = ui.pending === node.id;
      var anchorEnd = node.x > W - 215;
      out.push(
        '<g class="node node--' + node.kind + '" data-node="' + node.id + '" transform="translate(' + round(node.x) + ',' + round(node.y) + ')">' +
          shapeMarkup(node.kind) +
          (selected || pending ? '<circle class="node__halo' + (pending ? ' node__halo--slate' : '') + '" r="15"/>' : '') +
          '<text class="node__label" x="' + (anchorEnd ? -15 : 15) + '" y="5" text-anchor="' + (anchorEnd ? 'end' : 'start') + '">' + esc(node.label) + '</text>' +
        '</g>'
      );
    });

    graph.innerHTML = out.join('');
    titleEl.textContent = state.subject || 'Untitled study';
    subEl.textContent = state.period || '';
    if (emptyEl) emptyEl.style.display = state.nodes.length ? 'none' : '';
  }

  function buildEntityList() {
    if (!state.nodes.length) {
      listEl.innerHTML = '<li style="cursor:default;border:0;color:var(--ink-3);">No actors yet.</li>';
      return;
    }
    var rows = state.nodes.map(function (node) {
      var glyph = node.kind === 'person' ? '●' : node.kind === 'org' ? '■' : node.kind === 'event' ? '◆' : '▬';
      var source = typeof node.source === 'string' ? node.source.trim() : '';
      return '<li data-pick="' + node.id + '"' + (isSelected('node', node.id) ? ' class="is-active"' : '') + '>' +
        '<span class="glyph">' + glyph + '</span>' +
        '<span class="name">' + esc(node.label) + '</span>' +
        '<span class="src' + (source ? '' : ' is-empty') + '">' + (source ? 'src' : 'no src') + '</span>' +
      '</li>';
    });
    listEl.innerHTML = rows.join('');
  }

  function buildReading() {
    var n = state.nodes.length;
    var m = state.edges.length;
    var sourced = 0;
    var counts = {};

    state.nodes.forEach(function (node) {
      if (typeof node.source === 'string' && node.source.trim()) sourced++;
    });
    state.edges.forEach(function (edge) {
      counts[edge.a] = (counts[edge.a] || 0) + 1;
      counts[edge.b] = (counts[edge.b] || 0) + 1;
    });

    var topId = null;
    var topCount = 0;
    Object.keys(counts).forEach(function (id) {
      if (counts[id] > topCount) {
        topCount = counts[id];
        topId = id;
      }
    });
    var top = topId ? getNode(topId) : null;

    var caption = (state.subject || 'Untitled study') +
      (state.period ? ', ' + state.period : '') +
      '. Ink on paper, ' + W + ' × ' + H + '.';

    var html = '';
    html += '<p><strong>' + n + '</strong> ' + (n === 1 ? 'actor' : 'actors') + ', <strong>' + m + '</strong> ' +
      (m === 1 ? 'relation' : 'relations') + '.</p>';
    if (top && topCount > 0) {
      html += '<p>Most connected: <strong>' + esc(top.label) + '</strong>, with ' + topCount + ' ' +
        (topCount === 1 ? 'line' : 'lines') + '.</p>';
    }
    if (n > 0) {
      html += '<p>Sources recorded for <strong>' + sourced + '</strong> of ' + n + ' actors' +
        (sourced < n ? ' — the gaps are part of the drawing.' : '.') + '</p>';
    }
    html += '<span class="cap" id="caption-text">' + esc(caption) + '</span>';
    readingEl.innerHTML = html;
  }

  function updateReading() {
    buildReading();
    persist();
  }

  /* ---------- selection panel ------------------------------ */

  function focusRelationField() {
    setTimeout(function () {
      var field = document.getElementById('sel-edge-label');
      if (field) field.focus();
    }, 30);
  }

  function buildSelection() {
    if (!ui.selected) {
      selectionEl.innerHTML = '<p class="reading" style="margin:0;">Nothing selected. Click a name or a line.</p>';
      return;
    }

    if (ui.selected.type === 'node') {
      var node = getNode(ui.selected.id);
      if (!node) {
        ui.selected = null;
        buildSelection();
        return;
      }
      selectionEl.innerHTML =
        '<label class="field"><span>Name</span><input type="text" id="sel-label" value="' + esc(node.label) + '"></label>' +
        '<div class="row2">' +
          '<label class="field"><span>Kind</span><select id="sel-kind">' +
            option('person', 'Individual', node.kind) +
            option('org', 'Organisation', node.kind) +
            option('event', 'Event', node.kind) +
            option('document', 'Document', node.kind) +
          '</select></label>' +
          '<label class="field"><span>Source</span><input type="text" id="sel-source" value="' + esc(node.source || '') + '" placeholder="Where you read it"></label>' +
        '</div>' +
        '<button type="button" class="btn btn--ghost" id="sel-delete" style="width:100%;justify-content:center;">Remove actor</button>';

      var labelInput = document.getElementById('sel-label');
      var kindSelect = document.getElementById('sel-kind');
      var sourceInput = document.getElementById('sel-source');
      var deleteBtn = document.getElementById('sel-delete');

      labelInput.addEventListener('input', function () {
        node.label = labelInput.value.trim() || 'Untitled';
        renderSheet();
        var listName = listEl.querySelector('li[data-pick="' + node.id + '"] .name');
        if (listName) listName.textContent = node.label;
        buildReading();
        persist();
      });

      kindSelect.addEventListener('change', function () {
        node.kind = kindSelect.value;
        renderSheet();
        buildEntityList();
        persist();
      });

      sourceInput.addEventListener('input', function () {
        node.source = sourceInput.value;
        buildEntityList();
        buildReading();
        persist();
      });

      deleteBtn.addEventListener('click', function () {
        removeNode(node.id);
      });

      return;
    }

    var edge = getEdge(ui.selected.id);
    if (!edge) {
      ui.selected = null;
      buildSelection();
      return;
    }
    var a = getNode(edge.a);
    var b = getNode(edge.b);
    var pair = (a ? a.label : '?') + ' → ' + (b ? b.label : '?');

    selectionEl.innerHTML =
      '<p class="small" style="margin:0 0 10px;">' + esc(pair) + '</p>' +
      '<label class="field"><span>Relationship — the verb</span><input type="text" id="sel-edge-label" value="' + esc(edge.label) + '" placeholder="board seat, 1986–90"></label>' +
      '<div class="row2">' +
        '<label class="field"><span>Line</span><select id="sel-edge-style">' +
          option('solid', 'Solid — a record states it', edge.style) +
          option('dashed', 'Dashed — a report alleges it', edge.style) +
        '</select></label>' +
        '<label class="field"><span>Direction</span><select id="sel-edge-arrow">' +
          option('forward', 'Forward →', edge.arrow) +
          option('back', 'Backward ←', edge.arrow) +
          option('both', 'Both ↔', edge.arrow) +
          option('none', 'No arrow', edge.arrow) +
        '</select></label>' +
      '</div>' +
      '<button type="button" class="btn btn--ghost" id="sel-edge-delete" style="width:100%;justify-content:center;">Remove link</button>';

    var edgeLabel = document.getElementById('sel-edge-label');
    var edgeStyle = document.getElementById('sel-edge-style');
    var edgeArrow = document.getElementById('sel-edge-arrow');
    var edgeDelete = document.getElementById('sel-edge-delete');

    edgeLabel.addEventListener('input', function () {
      edge.label = edgeLabel.value;
      renderSheet();
      persist();
    });
    edgeStyle.addEventListener('change', function () {
      edge.style = edgeStyle.value;
      renderSheet();
      persist();
    });
    edgeArrow.addEventListener('change', function () {
      edge.arrow = edgeArrow.value;
      renderSheet();
      persist();
    });
    edgeDelete.addEventListener('click', function () {
      removeEdge(edge.id);
    });
  }

  /* ---------- mutations ------------------------------------ */

  function selectNode(id) {
    ui.selected = { type: 'node', id: id };
    renderSheet();
    buildSelection();
    buildEntityList();
  }

  function selectEdge(id) {
    ui.selected = { type: 'edge', id: id };
    renderSheet();
    buildSelection();
    setHint('Write the relationship as a verb. Then ask what the record says: is this solid or dashed?');
  }

  function addNode(label, kind, source) {
    var spot = freeSpot();
    var node = {
      id: 'n' + (state.seq++),
      label: label,
      kind: kind,
      source: source || '',
      x: spot.x,
      y: spot.y
    };
    state.nodes.push(node);
    ui.selected = { type: 'node', id: node.id };
    renderSheet();
    buildSelection();
    buildEntityList();
    updateReading();
    return node;
  }

  function removeNode(id) {
    state.nodes = state.nodes.filter(function (node) { return node.id !== id; });
    state.edges = state.edges.filter(function (edge) { return edge.a !== id && edge.b !== id; });
    if (ui.pending === id) ui.pending = null;
    ui.selected = null;
    renderSheet();
    buildSelection();
    buildEntityList();
    updateReading();
  }

  function removeEdge(id) {
    state.edges = state.edges.filter(function (edge) { return edge.id !== id; });
    ui.selected = null;
    renderSheet();
    buildSelection();
    buildEntityList();
    updateReading();
  }

  function createEdge(aId, bId) {
    if (aId === bId) return;
    var pair = 0;
    state.edges.forEach(function (edge) {
      if ((edge.a === aId && edge.b === bId) || (edge.a === bId && edge.b === aId)) pair++;
    });
    var sign = pair % 2 === 0 ? 1 : -1;
    var edge = {
      id: 'e' + (state.seq++),
      a: aId,
      b: bId,
      label: '',
      style: 'solid',
      arrow: 'forward',
      bow: sign * (1 + Math.floor(pair / 2))
    };
    state.edges.push(edge);
    ui.selected = { type: 'edge', id: edge.id };
    renderSheet();
    buildSelection();
    buildEntityList();
    updateReading();
    focusRelationField();
  }

  function deleteSelected() {
    if (!ui.selected) return;
    if (ui.selected.type === 'node') removeNode(ui.selected.id);
    else removeEdge(ui.selected.id);
  }

  /* ---------- persistence ---------------------------------- */

  function persist() {
    try {
      localStorage.setItem(STORE, JSON.stringify({
        subject: state.subject,
        period: state.period,
        nodes: state.nodes,
        edges: state.edges,
        seq: state.seq
      }));
    } catch (err) {
      /* storage unavailable: the sheet simply will not survive a reload */
    }
  }

  function nextSeq() {
    var max = 1;
    state.nodes.concat(state.edges).forEach(function (item) {
      var digits = String(item.id).replace(/[^0-9]/g, '');
      var value = parseInt(digits, 10);
      if (!isNaN(value) && value >= max) max = value + 1;
    });
    return max;
  }

  function restore() {
    var raw = null;
    try { raw = localStorage.getItem(STORE); } catch (err) { return; }
    if (!raw) return;
    var data;
    try { data = JSON.parse(raw); } catch (err) { return; }
    if (!data || !Array.isArray(data.nodes) || !Array.isArray(data.edges)) return;

    state.subject = typeof data.subject === 'string' ? data.subject : '';
    state.period = typeof data.period === 'string' ? data.period : '';

    state.nodes = data.nodes.filter(function (node) {
      return node && typeof node.id === 'string' && typeof node.x === 'number' && typeof node.y === 'number';
    }).map(function (node) {
      return {
        id: node.id,
        label: String(node.label || 'Untitled'),
        kind: node.kind || 'org',
        source: typeof node.source === 'string' ? node.source : '',
        x: node.x,
        y: node.y
      };
    });

    state.edges = data.edges.filter(function (edge) {
      return edge && typeof edge.id === 'string' && getNode(edge.a) && getNode(edge.b);
    }).map(function (edge) {
      return {
        id: edge.id,
        a: edge.a,
        b: edge.b,
        label: typeof edge.label === 'string' ? edge.label : '',
        style: edge.style === 'dashed' ? 'dashed' : 'solid',
        arrow: edge.arrow || 'forward',
        bow: typeof edge.bow === 'number' ? edge.bow : 1
      };
    });

    state.seq = typeof data.seq === 'number' && data.seq > 1 ? data.seq : nextSeq();
  }

  /* ---------- pointer & keyboard ---------------------------- */

  function toSvgPoint(event) {
    if (svg.getScreenCTM && svg.createSVGPoint) {
      var matrix = svg.getScreenCTM();
      if (matrix) {
        var point = svg.createSVGPoint();
        point.x = event.clientX;
        point.y = event.clientY;
        var local = point.matrixTransform(matrix.inverse());
        return { x: local.x, y: local.y };
      }
    }
    var rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    var box = svg.viewBox.baseVal;
    return {
      x: box.x + ((event.clientX - rect.left) / rect.width) * box.width,
      y: box.y + ((event.clientY - rect.top) / rect.height) * box.height
    };
  }

  function startDrag(id, event) {
    var node = getNode(id);
    if (!node) return;
    var point = toSvgPoint(event);
    if (!point) return;
    ui.dragging = { id: id, dx: node.x - point.x, dy: node.y - point.y };
    try { svg.setPointerCapture(event.pointerId); } catch (err) { /* no capture: dragging still works in the browser */ }
    setHint('Drag it into place. Leave air around the names so no line runs through a third actor.');
  }

  function handleConnectClick(id) {
    if (!ui.pending) {
      ui.pending = id;
      ui.selected = { type: 'node', id: id };
      renderSheet();
      buildSelection();
      setHint(HINTS.pending);
      return;
    }
    if (ui.pending === id) {
      ui.pending = null;
      renderSheet();
      buildSelection();
      setHint(HINTS.connect);
      return;
    }
    var from = ui.pending;
    ui.pending = null;
    createEdge(from, id);
    setHint('Line added. Write the verb — and keep the line solid only if a document states it.');
  }

  svg.addEventListener('pointerdown', function (event) {
    var target = event.target;
    var nodeEl = target.closest ? target.closest('.node') : null;
    if (nodeEl) {
      var nodeId = nodeEl.getAttribute('data-node');
      if (ui.mode === 'connect') {
        handleConnectClick(nodeId);
        return;
      }
      selectNode(nodeId);
      startDrag(nodeId, event);
      return;
    }

    var edgeEl = target.closest ? target.closest('.edge') : null;
    if (edgeEl) {
      selectEdge(edgeEl.getAttribute('data-edge'));
      return;
    }

    ui.pending = null;
    ui.selected = null;
    renderSheet();
    buildSelection();
  });

  svg.addEventListener('pointermove', function (event) {
    if (!ui.dragging) return;
    var node = getNode(ui.dragging.id);
    if (!node) return;
    var point = toSvgPoint(event);
    if (!point) return;
    node.x = clamp(point.x + ui.dragging.dx, 40, W - 40);
    node.y = clamp(point.y + ui.dragging.dy, 96, H - 40);
    renderSheet();
  });

  function endDrag(event) {
    if (!ui.dragging) return;
    ui.dragging = null;
    try { svg.releasePointerCapture(event.pointerId); } catch (err) { /* already released */ }
    updateReading();
  }

  svg.addEventListener('pointerup', endDrag);
  svg.addEventListener('pointercancel', endDrag);

  document.addEventListener('keydown', function (event) {
    var tag = (event.target.tagName || '').toUpperCase();
    if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;

    if (event.key === 'Escape') {
      ui.pending = null;
      ui.selected = null;
      renderSheet();
      buildSelection();
      setHint(HINTS.move);
      return;
    }
    if (event.key === 'Backspace' || event.key === 'Delete') {
      if (ui.selected) {
        event.preventDefault();
        deleteSelected();
      }
    }
  });

  /* ---------- toolbar -------------------------------------- */

  Array.prototype.forEach.call(document.querySelectorAll('.chip[data-mode]'), function (button) {
    button.addEventListener('click', function () {
      setMode(button.getAttribute('data-mode'));
    });
  });

  function setMode(mode) {
    ui.mode = mode;
    if (mode === 'move') ui.pending = null;
    Array.prototype.forEach.call(document.querySelectorAll('.chip[data-mode]'), function (button) {
      button.classList.toggle('is-active', button.getAttribute('data-mode') === mode);
    });
    svg.classList.toggle('is-connecting', mode === 'connect');
    setHint(mode === 'connect' ? HINTS.connect : HINTS.move);
    renderSheet();
    buildSelection();
  }

  function applyZoom() {
    var zoom = ZOOMS[zoomIndex];
    var width = W / zoom;
    var height = H / zoom;
    svg.setAttribute('viewBox',
      round((W - width) / 2) + ' ' + round((H - height) / 2) + ' ' + round(width) + ' ' + round(height));
    var level = document.getElementById('zoom-level');
    if (level) level.textContent = zoom.toFixed(1) + '×';
  }

  document.getElementById('zoom-in').addEventListener('click', function () {
    if (zoomIndex < ZOOMS.length - 1) {
      zoomIndex++;
      applyZoom();
    }
  });

  document.getElementById('zoom-out').addEventListener('click', function () {
    if (zoomIndex > 0) {
      zoomIndex--;
      applyZoom();
    }
  });

  /* ---------- forms --------------------------------------- */

  Array.prototype.forEach.call(document.querySelectorAll('.chip[data-prompt]'), function (button) {
    button.addEventListener('click', function () {
      var prompt = button.getAttribute('data-prompt');
      subjectInput.value = prompt;
      state.subject = prompt;
      renderSheet();
      buildReading();
      persist();
      subjectInput.focus();
      subjectInput.select();
      setHint('Now make it specific: which building, whose company, whose street? A vague subject produces a vague drawing.');
    });
  });

  subjectInput.addEventListener('input', function () {
    state.subject = subjectInput.value;
    titleEl.textContent = state.subject || 'Untitled study';
    buildReading();
    persist();
  });

  periodInput.addEventListener('input', function () {
    state.period = periodInput.value;
    subEl.textContent = state.period || '';
    buildReading();
    persist();
  });

  document.getElementById('node-form').addEventListener('submit', function (event) {
    event.preventDefault();
    var nameField = document.getElementById('node-name');
    var kindField = document.getElementById('node-kind');
    var sourceField = document.getElementById('node-source');
    var name = nameField.value.trim();
    if (!name) {
      nameField.focus();
      return;
    }
    addNode(name, kindField.value, sourceField.value.trim());
    nameField.value = '';
    sourceField.value = '';
    nameField.focus();
    setHint('Added. Give the new actor at least one line, or take it off the sheet.');
  });

  listEl.addEventListener('click', function (event) {
    var item = event.target.closest ? event.target.closest('li[data-pick]') : null;
    if (!item) return;
    selectNode(item.getAttribute('data-pick'));
  });

  presetSelect.addEventListener('change', function () {
    var key = presetSelect.value;
    presetSelect.value = '';
    if (key) loadPreset(key);
  });

  function loadPreset(key) {
    var preset = PRESETS[key];
    if (!preset) return;
    if (state.nodes.length && !window.confirm('Replace your sheet with this starter?')) return;

    state.nodes = [];
    state.edges = [];
    state.seq = 1;
    state.subject = preset.subject;
    state.period = preset.period;
    subjectInput.value = preset.subject;
    periodInput.value = preset.period;

    preset.nodes.forEach(function (item, index) {
      var position = preset.positions[index] || [200, 200];
      state.nodes.push({
        id: 'n' + (state.seq++),
        label: item[0],
        kind: item[1],
        source: '',
        x: position[0],
        y: position[1]
      });
    });

    preset.edges.forEach(function (item) {
      state.edges.push({
        id: 'e' + (state.seq++),
        a: state.nodes[item[0]].id,
        b: state.nodes[item[1]].id,
        label: item[2],
        style: item[3] || 'solid',
        arrow: item[4] || 'forward',
        bow: 1
      });
    });

    ui.selected = null;
    ui.pending = null;
    renderSheet();
    buildSelection();
    buildEntityList();
    updateReading();
    setHint('A starter sheet. Now do the work it cannot do for you: replace every line you cannot source with a better one.');
  }

  document.getElementById('clear-sheet').addEventListener('click', function () {
    if (!state.nodes.length && !state.edges.length) return;
    if (!window.confirm('Clear everything on the sheet?')) return;
    state.nodes = [];
    state.edges = [];
    state.seq = 1;
    state.subject = '';
    state.period = '';
    subjectInput.value = '';
    periodInput.value = '';
    ui.selected = null;
    ui.pending = null;
    renderSheet();
    buildSelection();
    buildEntityList();
    updateReading();
    setHint('A blank sheet. Start with something ordinary.');
  });

  /* ---------- caption & export ---------------------------- */

  function flashCopy(message) {
    if (!copyBtn) return;
    var original = copyBtn.textContent;
    copyBtn.textContent = message;
    setTimeout(function () { copyBtn.textContent = original; }, 1600);
  }

  function fallbackCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', 'readonly');
    area.style.position = 'fixed';
    area.style.left = '-9999px';
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    document.body.removeChild(area);
    flashCopy(ok ? 'Copied' : 'Select the caption above');
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var captionEl = document.getElementById('caption-text');
      var text = captionEl ? captionEl.textContent : '';
      if (!text) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          flashCopy('Copied');
        }, function () {
          fallbackCopy(text);
        });
      } else {
        fallbackCopy(text);
      }
    });
  }

  document.getElementById('export-svg').addEventListener('click', function () {
    try {
      var clone = svg.cloneNode(true);
      clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
      clone.setAttribute('width', '1000');
      clone.setAttribute('height', '700');
      clone.setAttribute('viewBox', '0 0 1000 700');
      var data = new XMLSerializer().serializeToString(clone);
      var blob = new Blob(['<?xml version="1.0" encoding="UTF-8"?>\n' + data], { type: 'image/svg+xml;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.href = url;
      link.download = slug(state.subject || 'lombardi-study') + '.svg';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(function () { URL.revokeObjectURL(url); }, 3000);
      setHint('Exported. The file carries its own styles; open it in a browser or a drawing program.');
    } catch (err) {
      setHint('This browser would not save the file. Try again, or copy the caption instead.');
    }
  });

  /* ---------- start --------------------------------------- */

  restore();
  subjectInput.value = state.subject;
  periodInput.value = state.period;
  renderSheet();
  buildEntityList();
  buildSelection();
  buildReading();
  applyZoom();
  setHint(HINTS.move);
})();
