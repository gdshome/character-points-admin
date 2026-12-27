// Shows administrators the way to the page of the server part (server/index.js).
const HTML = `
<div class="inline-drawer" id="cpa_settings">
    <div class="inline-drawer-toggle inline-drawer-header">
        <b>Character Points Admin</b>
        <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
    </div>
    <div class="inline-drawer-content"><a class="menu_button" href="/api/plugins/character-points-admin/manage" target="_blank" rel="noopener">Open the points overview</a></div>
</div>`;

jQuery(async () => {
    const status = await fetch('/api/plugins/character-points-admin/status', { cache: 'no-store' }).then(r => r.ok ? r.json() : null, () => null);
    if (status?.admin) $('#extensions_settings2').append(HTML);
    if (!status) console.warn('[Character Points Admin] The server part is not running.');
});
