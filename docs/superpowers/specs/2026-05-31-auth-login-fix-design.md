# Design Spec: Fix Authentication Login Issue

## Problem Statement
Users are unable to log in or maintain their session. Every authentication attempt or session validation fails immediately.
Our audit shows that a recent modification in `dist/api.js` added a `_ts` cache-busting query parameter to all `GET` requests to Supabase:
```javascript
if (method === 'GET') {
    url += (url.indexOf('?') !== -1 ? '&' : '?') + '_ts=' + Date.now();
}
```
However, PostgREST (Supabase's REST API layer) interprets any query parameter not recognized as a system parameter (like `select`, `order`, etc.) as a column filter. Because `_ts` is not a column in our tables and lacks a PostgREST operator (e.g., `eq.`), Supabase rejects every single `GET` request with a `400 Bad Request` (`PGRST100`):
```json
{"code":"PGRST100","details":"unexpected \"1\" expecting \"not\" or operator (eq, gt, ...)","hint":null,"message":"\"failed to parse filter (1780244097134)\""}
```
This failure breaks `API.ensureSuperuser()`, `API.getUsers()`, and `API.validateSessionUser()`, making login and session validation completely non-functional.

---

## Proposed Approaches

### Approach 1 (Recommended): Remove `_ts` Query Parameter Entirely
Since `nativeSupabaseRequest` already passes `cache: 'no-store'` in its `fetch` configuration, modern browsers and network layers will respect this header and not cache the response. The `_ts` query parameter is redundant and actively breaks the PostgREST API parser.

*   **Pros:** Extremely clean, fully standards-compliant, and immediately fixes the 400 Bad Request error.
*   **Cons:** None.

### Approach 2: Use Cache-Control HTTP Headers
Instead of a query parameter, ensure explicit HTTP headers (`Cache-Control: no-cache, no-store, must-revalidate` and `Pragma: no-cache`) are set on the fetch request.

*   **Pros:** Safe cache-busting without touching the URL query string.
*   **Cons:** Redundant because `cache: 'no-store'` is already configured.

---

## Detailed Design: Approach 1

We will modify `dist/api.js` to remove the query-parameter-based cache-busting logic in `nativeSupabaseRequest`.

### Code Diff in `dist/api.js`
```diff
 function nativeSupabaseRequest(method, table, query, body, options) {
     var opts = options || {};
     var select = opts.select || '*';
     var url = SUPABASE.url + '/rest/v1/' + table + '?select=' + encodeURIComponent(select) + (query || '');
     
-    // Add cache busting for GET requests to prevent mobile browser caching
-    if (method === 'GET') {
-        url += (url.indexOf('?') !== -1 ? '&' : '?') + '_ts=' + Date.now();
-    }
-
     var headers = {
         apikey: SUPABASE.anonKey,
         Authorization: 'Bearer ' + SUPABASE.anonKey,
         'Content-Type': 'application/json'
     };
```

---

## Verification Plan

### Automated Verification
Run `node test_login.js` to verify that `API.login` successfully queries the database and completes without error.

### Manual Verification
1. Start the server using `npm start` or `node server.js`.
2. Open the application in the browser.
3. Test logging in with credentials.
4. Verify that page data load correctly and the user session is preserved upon page refresh.
