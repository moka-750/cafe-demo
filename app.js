(function () {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('.mk-tab'));
    var panels = Array.prototype.slice.call(document.querySelectorAll('.mk-panel'));
    function select(tab) {
        tabs.forEach(function (t) {
            var on = t === tab;
            t.setAttribute('aria-selected', on ? 'true' : 'false');
            t.setAttribute('tabindex', on ? '0' : '-1');
        });
        panels.forEach(function (p) {
            if (p.id === 'mk-panel-' + tab.dataset.cat) { p.removeAttribute('hidden'); }
            else { p.setAttribute('hidden', ''); }
        });
    }
    tabs.forEach(function (tab, index) {
        tab.addEventListener('click', function () { select(tab); });
        tab.addEventListener('keydown', function (event) {
            var next = null;
            if (event.key === 'ArrowLeft') { next = tabs[(index + 1) % tabs.length]; }
            if (event.key === 'ArrowRight') { next = tabs[(index - 1 + tabs.length) % tabs.length]; }
            if (next) { event.preventDefault(); select(next); next.focus(); }
        });
    });
})();
