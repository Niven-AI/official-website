(function () {
    const STORAGE_KEY = 'niven_analytics_consent';

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
        window.dataLayer.push(arguments);
    };

    function getStoredConsent() {
        try {
            return localStorage.getItem(STORAGE_KEY);
        } catch (e) {
            return null;
        }
    }

    function saveConsent(value) {
        try {
            localStorage.setItem(STORAGE_KEY, value);
        } catch (e) {
            // Storage may be unavailable in restricted browsing contexts
        }
    }

    // Must run synchronously before gtm.js loads so Consent Mode v2 defaults apply
    window.gtag('consent', 'default', {
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        analytics_storage: 'denied'
    });

    const initialConsent = getStoredConsent();
    if (initialConsent === 'granted') {
        window.gtag('consent', 'update', {
            analytics_storage: 'granted'
        });
    }

    window.gtag('js', new Date());

    document.addEventListener('DOMContentLoaded', function () {
        const banner = document.getElementById('consent-banner');
        const acceptBtn = document.getElementById('consent-accept');
        const declineBtn = document.getElementById('consent-decline');
        const settingsBtn = document.getElementById('cookie-settings-btn');

        if (!banner || !acceptBtn || !declineBtn || !settingsBtn) {
            return;
        }

        function applyChoice(value) {
            saveConsent(value);
            window.gtag('consent', 'update', {
                analytics_storage: value
            });
            banner.hidden = true;
        }

        if (!initialConsent) {
            banner.hidden = false;
        }

        acceptBtn.addEventListener('click', function () {
            applyChoice('granted');
        });

        declineBtn.addEventListener('click', function () {
            applyChoice('denied');
        });

        settingsBtn.addEventListener('click', function () {
            banner.hidden = false;
            declineBtn.focus();
        });
    });
})();

