/**
 * Namensabstimmung – Google Apps Script (Server).
 * Daten liegen in den Skript-Eigenschaften dieses Projekts, nicht öffentlich.
 * Zugriff nur über persönliche Links (?t=CODE): ein Admin-Link, je ein Link pro Familienmitglied.
 */

var PROPS = PropertiesService.getScriptProperties();

function load_() {
  var s = PROPS.getProperty('state');
  var st = s ? JSON.parse(s) : {};
  st.names = st.names || [];
  st.voters = st.voters || [];
  st.votes = st.votes || {};
  st.admin = st.admin || null;
  return st;
}

function save_(st) {
  PROPS.setProperty('state', JSON.stringify(st));
}

function withLock_(fn) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var st = load_();
    var result = fn(st);
    save_(st);
    return result;
  } finally {
    lock.releaseLock();
  }
}

function code_() {
  return Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '').slice(0, 8);
}

function baseUrl_() {
  return ScriptApp.getService().getUrl() || '';
}

function clean_(s) {
  return String(s == null ? '' : s).replace(/\s+/g, ' ').trim().slice(0, 40);
}

/** Einmal im Editor ausführen: erzeugt den Admin-Link und schreibt ihn ins Ausführungsprotokoll. */
function adminLinkAnzeigen() {
  var t = withLock_(function (st) {
    if (!st.admin) st.admin = code_();
    return st.admin;
  });
  var url = baseUrl_();
  if (url) {
    Logger.log('Dein Admin-Link (nicht weitergeben!): ' + url + '?t=' + t);
  } else {
    Logger.log('Bitte zuerst „Bereitstellen → Neue Bereitstellung → Web-App“ ausführen und diese Funktion danach erneut starten.');
  }
}

/** Notfall: macht den alten Admin-Link ungültig und erzeugt einen neuen. */
function adminLinkErneuern() {
  withLock_(function (st) { st.admin = code_(); });
  adminLinkAnzeigen();
}

function doGet(e) {
  var tpl = HtmlService.createTemplateFromFile('Index');
  tpl.token = (e && e.parameter && e.parameter.t) ? String(e.parameter.t).slice(0, 80) : '';
  return tpl.evaluate()
    .setTitle('Wie soll er heißen?')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function role_(st, t) {
  if (!t) return null;
  if (st.admin && t === st.admin) return { admin: true };
  for (var i = 0; i < st.voters.length; i++) {
    if (st.voters[i].token === t) return { voter: st.voters[i] };
  }
  return null;
}

function requireAdmin_(st, t) {
  var r = role_(st, t);
  if (!r || !r.admin) throw new Error('Nur mit dem Admin-Link möglich.');
}

/** Liefert, was der Besitzer dieses Links sehen darf. */
function getState(t) {
  var st = load_();
  var r = role_(st, t);
  if (!r) return { error: 'Dieser Link ist ungültig oder wurde ersetzt. Bitte frag nach einem neuen Link.' };
  var names = st.names.map(function (n) { return { id: n.id, name: n.name }; });
  if (r.voter) {
    return { role: 'voter', me: r.voter.name, names: names, mine: st.votes[r.voter.id] || null };
  }
  var base = baseUrl_();
  return {
    role: 'admin',
    names: names,
    voters: st.voters.map(function (v) {
      return { id: v.id, name: v.name, link: base + '?t=' + v.token, choice: st.votes[v.id] || null };
    })
  };
}

/** Stimme abgeben (nameId) oder zurücknehmen (nameId = null). */
function vote(t, nameId) {
  withLock_(function (st) {
    var r = role_(st, t);
    if (!r || !r.voter) throw new Error('Mit diesem Link kann nicht abgestimmt werden.');
    if (nameId) {
      var ok = st.names.some(function (n) { return n.id === nameId; });
      if (!ok) throw new Error('Diesen Namen gibt es nicht mehr.');
      st.votes[r.voter.id] = nameId;
    } else {
      delete st.votes[r.voter.id];
    }
  });
  return getState(t);
}

function addName(t, name) {
  var n = clean_(name);
  withLock_(function (st) {
    requireAdmin_(st, t);
    if (!n) throw new Error('Bitte einen Namen eingeben.');
    if (st.names.length >= 100) throw new Error('Die Liste ist voll.');
    var dup = st.names.some(function (x) { return x.name.toLowerCase() === n.toLowerCase(); });
    if (dup) throw new Error('„' + n + '“ steht schon auf der Liste.');
    st.names.push({ id: code_().slice(0, 12), name: n });
  });
  return getState(t);
}

function removeName(t, id) {
  withLock_(function (st) {
    requireAdmin_(st, t);
    st.names = st.names.filter(function (x) { return x.id !== id; });
    Object.keys(st.votes).forEach(function (k) { if (st.votes[k] === id) delete st.votes[k]; });
  });
  return getState(t);
}

function addVoter(t, name) {
  var n = clean_(name);
  withLock_(function (st) {
    requireAdmin_(st, t);
    if (!n) throw new Error('Bitte einen Namen eingeben.');
    if (st.voters.length >= 200) throw new Error('Die Liste ist voll.');
    var dup = st.voters.some(function (x) { return x.name.toLowerCase() === n.toLowerCase(); });
    if (dup) throw new Error('„' + n + '“ hat schon einen Link.');
    st.voters.push({ id: code_().slice(0, 12), name: n, token: code_() });
  });
  return getState(t);
}

function removeVoter(t, id) {
  withLock_(function (st) {
    requireAdmin_(st, t);
    st.voters = st.voters.filter(function (x) { return x.id !== id; });
    delete st.votes[id];
  });
  return getState(t);
}

/** Neuer Link für eine Person (der alte wird ungültig, die Stimme bleibt). */
function renewVoter(t, id) {
  withLock_(function (st) {
    requireAdmin_(st, t);
    st.voters.forEach(function (x) { if (x.id === id) x.token = code_(); });
  });
  return getState(t);
}

function resetVotes(t) {
  withLock_(function (st) {
    requireAdmin_(st, t);
    st.votes = {};
  });
  return getState(t);
}
