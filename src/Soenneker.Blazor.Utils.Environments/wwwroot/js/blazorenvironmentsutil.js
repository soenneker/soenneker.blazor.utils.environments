(function () {
    const hostname = window.location.hostname.toLowerCase().replace(/^\[|\]$/g, "");

    if (hostname === "localhost" || hostname === "127.0.0.1" || hostname === "::1") {
        window.BlazorEnvironment = "Local";
        return;
    }

    // Development takes precedence over staging regardless of token order.
    if (/(?:^|[.-])dev(?:elopment)?(?:[.-]|$)/.test(hostname))
        window.BlazorEnvironment = "Development";
    else if (/(?:^|[.-])(?:staging|qa|test)(?:[.-]|$)/.test(hostname))
        window.BlazorEnvironment = "Staging";
    else
        window.BlazorEnvironment = "Production";
})();
