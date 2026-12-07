api.controller = function ($http, $window, spUtil) {
    /* PIVOT login page. Sign-in goes to the platform's own login (the same call the standard portal
       Login widget makes), so passwords, lockout, MFA and SSO stay with the instance. */
    var c = this;
    c.remember = true;
    c.busy = false;
    c.message = '';
    var home = '/x_enno_pivot?id=x_enno_pivot_home';
    if (c.data.isLoggedIn) { $window.location = home; return; }

    // Decorative Element Map wall (no data – the visitor is not signed in yet).
    var syms = ['In', 'Pr', 'Ch', 'Ca', 'Kn', 'Va', 'Pa', 'Fl', 'Am', 'Sm', 'Ev', 'Di', 'Cs', 'Hr', 'Sp', 'Ag', 'Ti', 'Re', 'Cm', 'Sa', 'Hw', 'So', 'Vr', 'Wo'];
    var bands = ['strong', 'moderate', 'low', 'nm'];
    c.tiles = [];
    for (var i = 0; i < 180; i++) c.tiles.push({ sym: syms[(i * 7) % syms.length], band: bands[(i * 5 + (i >> 3)) % 4] });

    c.signIn = function () {
        c.message = '';
        if (!c.username || !c.password) { c.message = 'Enter your user name and password.'; return; }
        c.busy = true;
        $http({
            method: 'post',
            url: spUtil.getURL({ sysparm_type: 'view_form.login' }),
            data: $.param({
                sysparm_type: 'login',
                'ni.nolog.user_password': true,
                remember_me: !!c.remember,
                user_name: c.username,
                user_password: c.password,
                get_redirect_url: true,
                is_direct_redirect: true,
                sysparm_goto_url: home
            }),
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
        }).then(function (r) {
            var d = r.data || {};
            if (d.status == 'success') {
                $window.location = d.redirect_url || home;
            } else if (d.status == 'mfa_code_required') {
                $window.location = '/validate_multifactor_auth_code.do';
            } else {
                c.busy = false;
                c.message = d.message || c.data.errorMsg;
                c.password = '';
            }
        }, function () {
            c.busy = false;
            c.message = c.data.errorMsg;
        });
    };

    c.sso = function () {
        $window.location = c.data.defaultIdp
            ? '/login_with_sso.do?glide_sso_id=' + encodeURIComponent(c.data.defaultIdp)
            : '/login_locate_sso.do';
    };
};
