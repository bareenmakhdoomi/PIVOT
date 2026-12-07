(function () {
    /* Only reads platform login settings; no PIVOT data is sent to a visitor who is not signed in. */
    data.isLoggedIn = gs.getSession().isLoggedIn();
    data.multiSSO = gs.getProperty('glide.authenticate.multisso.enabled', 'false') == 'true';
    data.defaultIdp = gs.getProperty('glide.authenticate.sso.redirect.idp', '');
    data.showForgot = gs.getProperty('glide.security.forgot_password.display.link', 'false') == 'true';
    data.resetUrl = gs.getProperty('glide.security.password_reset.uri', '');
    data.errorMsg = gs.getMessage('There was an error processing your request');
})();
