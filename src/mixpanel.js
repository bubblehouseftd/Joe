import mixpanel from "mixpanel-browser";

// Initialize Mixpanel
mixpanel.init("31d460c58f56b7b61e44f91842262763", {
    debug: true,
    track_pageview: true,
    persistence: "localStorage",
    autocapture: true,
    record_sessions_percent: 100,
});

// --- User Identification ---

/**
 * Identify a user and set their profile properties.
 * Call this after a user signs up or signs in.
 * @param {string} userId - Unique identifier for the user
 * @param {Object} properties - Additional user properties (e.g. name, email, plan)
 */
export function identifyUser(userId, properties = {}) {
    mixpanel.identify(userId);
    mixpanel.people.set(properties);
}

/**
 * Reset the user identity (e.g. on logout).
 */
export function resetUser() {
    mixpanel.reset();
}

// --- Event Tracking ---

/**
 * Track a Sign Up event.
 * @param {Object} params
 * @param {string} params.user_id - Unique identifier for the new user
 * @param {string} [params.email] - User's email address
 * @param {string} [params.signup_method] - How they signed up (email, google, facebook, apple, etc.)
 * @param {string} [params.utm_source] - Traffic source
 * @param {string} [params.utm_medium] - Marketing medium
 * @param {string} [params.utm_campaign] - Specific campaign name
 */
export function trackSignUp({ user_id, email, signup_method, utm_source, utm_medium, utm_campaign }) {
    mixpanel.track("Sign Up", {
        user_id,
        email,
        signup_method,
        utm_source,
        utm_medium,
        utm_campaign,
    });
}

/**
 * Track a Sign In event.
 * @param {Object} params
 * @param {string} params.user_id - Unique identifier for the user
 * @param {string} [params.login_method] - How they logged in (email, google, facebook, etc.)
 * @param {boolean} [params.success] - Whether login was successful
 */
export function trackSignIn({ user_id, login_method, success }) {
    mixpanel.track("Sign In", {
        user_id,
        login_method,
        success,
    });
}

/**
 * Track a Page View event.
 * @param {Object} params
 * @param {string} [params.page_url] - Full URL of the page viewed
 * @param {string} [params.page_title] - Title of the page
 * @param {string} [params.user_id] - Unique identifier (if logged in)
 */
export function trackPageView({ page_url, page_title, user_id } = {}) {
    mixpanel.track("Page View", {
        page_url: page_url || window.location.href,
        page_title: page_title || document.title,
        user_id,
    });
}

/**
 * Track a Search event.
 * @param {Object} params
 * @param {string} params.search_query - The search term(s) entered
 * @param {string} [params.user_id] - Unique identifier (if logged in)
 * @param {number} [params.results_count] - Number of search results returned
 */
export function trackSearch({ search_query, user_id, results_count }) {
    mixpanel.track("Search", {
        search_query,
        user_id,
        results_count,
    });
}

/**
 * Track an Error event.
 * @param {Object} params
 * @param {string} [params.error_type] - Category of error (validation, server, network, etc.)
 * @param {string} [params.error_message] - Specific error message
 * @param {string} [params.error_code] - Error code if available
 * @param {string} [params.page_url] - URL where error occurred
 * @param {string} [params.user_id] - Unique identifier (if logged in)
 */
export function trackError({ error_type, error_message, error_code, page_url, user_id }) {
    mixpanel.track("Error", {
        error_type,
        error_message,
        error_code,
        page_url: page_url || window.location.href,
        user_id,
    });
}

/**
 * Track a Purchase event.
 * @param {Object} params
 * @param {string} params.user_id - Unique identifier for the buyer
 * @param {string} params.transaction_id - Unique identifier for this purchase
 * @param {number} params.revenue - Total purchase amount
 * @param {string} [params.currency] - Currency code (USD, EUR, etc.)
 */
export function trackPurchase({ user_id, transaction_id, revenue, currency }) {
    mixpanel.track("Purchase", {
        user_id,
        transaction_id,
        revenue,
        currency,
    });
}

/**
 * Track a Conversion event.
 * @param {Object} params
 * @param {string} [params.conversion_type] - Type of conversion (purchase, post creation, etc.)
 * @param {number} [params.conversion_value] - Monetary value of the conversion
 */
export function trackConversion({ conversion_type, conversion_value }) {
    mixpanel.track("Conversion", {
        "Conversion Type": conversion_type,
        "Conversion Value": conversion_value,
    });
}

export default mixpanel;
