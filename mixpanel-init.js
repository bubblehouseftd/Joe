mixpanel.init("31d460c58f56b7b61e44f91842262763", {
    debug: true,
    track_pageview: true,
    persistence: "localStorage",
    autocapture: true,
    record_sessions_percent: 100,
});

function identifyUser(userId, properties) {
    mixpanel.identify(userId);
    mixpanel.people.set(properties);
}

function trackSignUp(userId, email, signupMethod, utmSource, utmMedium, utmCampaign) {
    mixpanel.track('Sign Up', {
        'user_id': userId,
        'email': email,
        'signup_method': signupMethod,
        'utm_source': utmSource,
        'utm_medium': utmMedium,
        'utm_campaign': utmCampaign,
    });
}

function trackSignIn(userId, loginMethod, success) {
    mixpanel.track('Sign In', {
        'user_id': userId,
        'login_method': loginMethod,
        'success': success,
    });
}

function trackPageView(pageUrl, pageTitle, userId) {
    mixpanel.track('Page View', {
        'page_url': pageUrl,
        'page_title': pageTitle,
        'user_id': userId,
    });
}

function trackSearch(searchQuery, userId, resultsCount) {
    mixpanel.track('Search', {
        'search_query': searchQuery,
        'user_id': userId,
        'results_count': resultsCount,
    });
}

function trackError(errorType, errorMessage, errorCode, pageUrl, userId) {
    mixpanel.track('Error', {
        'error_type': errorType,
        'error_message': errorMessage,
        'error_code': errorCode,
        'page_url': pageUrl,
        'user_id': userId,
    });
}

function trackPurchase(userId, transactionId, revenue, currency) {
    mixpanel.track('Purchase', {
        'user_id': userId,
        'transaction_id': transactionId,
        'revenue': revenue,
        'currency': currency,
    });
}

function trackConversion(conversionType, conversionValue) {
    mixpanel.track('Conversion', {
        'Conversion Type': conversionType,
        'Conversion Value': conversionValue,
    });
}
