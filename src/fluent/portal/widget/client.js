api.controller = function ($element, $timeout) {
    /* Generated from client.template.js by scripts/build-portal-bundle.mjs – edit the template, not client.js.
       Loads the PIVOT workspace (UI script pivot_portal) for this exact build and mounts it. */
<<<<<<< HEAD
    var VERSION = '7ea06a4edac7';
=======
    var VERSION = 'b74eb718e7fd';
>>>>>>> ff3c2819a4cb88e910546ef97b87be61c5bf9bb6
    var host = $element[0].querySelector('.x-enno-pivot-host');
    function fail() {
        host.innerHTML = '<p style="padding:24px">PIVOT could not load its script. Ask your PIVOT admin to check the UI script x_enno_pivot.pivot_portal.</p>';
    }
    function start() {
        var p = window.x_enno_pivot_portal;
        if (!p) { fail(); return; }
        // A browser that kept an older copy of this widget asks for an older version, but the server always serves
        // the current script: mount it anyway instead of failing (a refresh then brings the widget up to date too).
        if (p.version !== VERSION && window.console) console.warn('PIVOT: widget build ' + VERSION + ', script build ' + p.version + '. Refresh the page to update the widget.');
        p.mount(host);
    }
    var p = window.x_enno_pivot_portal;
    if (p && p.version === VERSION) { $timeout(start); return; }
    var s = document.createElement('script');
    s.src = '/pivot_portal.jsdbx?v=' + VERSION;
    s.onload = function () { $timeout(start); };
    s.onerror = function () { $timeout(fail); };
    document.head.appendChild(s);
};
