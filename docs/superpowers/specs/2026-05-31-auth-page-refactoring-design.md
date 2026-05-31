# Design Spec: Standalone Authentication Page and Session Routing

## Problem Statement
The current login system operates as a dynamic DOM overlay (`#authRoot` container overlaid on top of `#layout`). This approach causes several critical failures:
1. On mobile devices (mobile browsers and the Capacitor Android Webview), the overlay often fails to scale properly, gets blocked by virtual keyboards, or fails to capture submit events, locking users out completely.
2. The user interface allows DOM elements under the overlay to be interactive or loaded optimistically before authentication is verified, which is insecure and visually jarring.

We will completely delete the overlay login mechanism and replace it with a standard, standalone `/login.html` page with strict router redirection gates.

---

## Architecture & Redirection Flow

### State Transitions
```mermaid
graph TD
    User([User visits index.html]) --> CheckSession{Has Session stored?}
    CheckSession -- No --> RedirectLogin[Redirect to login.html]
    CheckSession -- Yes --> LoadDashboard[Load dashboard app.js]
    
    UserLogin([User visits login.html]) --> CheckLoginSession{Has Session stored?}
    CheckLoginSession -- Yes --> RedirectDashboard[Redirect to index.html]
    CheckLoginSession -- No --> ShowLoginForm[Show beautiful login form]
    
    Submit[Submit login form] --> AuthAPI[Authenticate via API.login]
    AuthAPI -- Success --> SaveSession[Save session to Local/Session Storage]
    SaveSession --> RedirectDashboard
    AuthAPI -- Fail --> ShowErrorToast[Show toast notification]
```

### Session Storage Strategy ("Remember Me")
We will support session persistence preference:
*   **"Remember Me" checked:** Save the session to `localStorage` (persists indefinitely across browser restarts).
*   **"Remember Me" unchecked:** Save the session to `sessionStorage` (cleared automatically when the tab or mobile app is closed).
*   Both `boot.js` and `part3.js` will check both storage types to retrieve the active session.

---

## File Modifications & Additions

### 1. Create `dist/login.html` (New File)
A standalone, RTL-oriented, beautifully styled login page that reuses our premium aesthetic.
*   **UI Elements:** Email input, Password input, "Remember Me" checkbox, Submit button, error toasts.
*   **Script:** Checks for an existing session on load (redirects to `/index.html` if valid). On submit, performs `API.login()` using `api.js` and `env.js`, saves session user, and redirects.

### 2. Modify `dist/index.html`
*   Remove the `<div id="authRoot"></div>` element from the DOM completely.

### 3. Modify `dist/boot.js`
*   Update `getStoredSessionUser()` to inspect both `localStorage` and `sessionStorage`.
*   Remove the `showLoginScreen()`, `loadAppJs()`, and inline form submission listeners.
*   If no session is found, immediately execute:
    ```javascript
    window.location.replace('login.html');
    ```
*   If a session exists, call `loadAppJs()` to boot the main dashboard.

### 4. Modify `dist/part3.js`
*   Remove the `showLoginScreen()` function entirely.
*   Update `initAuthFlow()` to redirect to `/login.html` via `window.location.replace('login.html')` upon session invalidation instead of injecting the overlay.
*   Update `getStoredSessionUser()` inside `part3.js` (if defined separately) to match `boot.js`'s dual-storage lookup.

---

## Verification Plan

### Automated / Integration Verification
1. Run local test runner `test_login.js` to ensure the API itself continues to function correctly.
2. Run standard Node checking or linter commands.

### Manual Verification
1. Attempt to open `/index.html` directly in a clean browser session (without being logged in). Verify you are instantly redirected to `/login.html`.
2. Visit `/login.html` and attempt to log in with invalid credentials. Verify an error toast appears and you remain on the login page.
3. Log in with valid credentials and **"Remember Me" unchecked**. Verify you are redirected to `/index.html`. Close the tab, open it again, and verify you are redirected to `/login.html` (session cleared).
4. Log in with valid credentials and **"Remember Me" checked**. Verify you are redirected to `/index.html`. Close and open the browser/tab, and verify you stay logged in.
