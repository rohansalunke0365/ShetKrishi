from py_mini_racer import py_mini_racer
import re

html = open(r"C:\Users\rohan\Desktop\FarmSathi\frontend\login.html", encoding="utf-8").read()

# Extract the inline <script> that contains the login functions (the 2nd script tag)
scripts = re.findall(r"<script[^>]*>([\s\S]*?)</script>", html)
inline = None
for s in scripts:
    if "emailLogin" in s:
        inline = s
        break

if inline is None:
    print("Could not find inline login script")
    raise SystemExit

ctx = py_mini_racer.MiniRacer()

# Realistic browser shims (window + document + location + supabase stub)
shim = """
globalThis.window = globalThis;
globalThis.location = { href: "file:///login.html", assign(){}, replace(){}, hash: "" };
let _els = {};
globalThis.document = {
  getElementById: (id) => _els[id] || null,
  addEventListener: () => {},
  querySelector: () => null,
  querySelectorAll: () => []
};
globalThis.localStorage = { _d: {}, getItem: function(k){return this._d[k]||null}, setItem: function(k,v){this._d[k]=String(v)}, removeItem: function(k){delete this._d[k]} };
globalThis.window.supabase = {
  createClient: (url, key) => ({
    auth: {
      getSession: () => Promise.resolve({ data: { session: null } }),
      signInWithPassword: () => Promise.resolve({ data: { user: null, session: null }, error: new Error("stub: no real auth in V8") }),
      signInWithOAuth: () => ({ data: {}, error: null })
    }
  })
};
"""

err = None
try:
    ctx.eval(shim)
    ctx.eval(inline)
except Exception as e:
    err = f"{type(e).__name__}: {e}"

print("=== Login inline script load result ===")
print("Load error:", err if err else "NONE (parsed + executed cleanly)")

print("=== Function definitions (should all be 'function') ===")
for fn in ["toggleForm", "emailLogin", "emailSignup", "googleLogin", "showError", "showLoading", "validateEmail", "validatePassword"]:
    try:
        v = ctx.eval(f"typeof {fn}")
    except Exception as e:
        v = f"THREW: {e}"
    print(f"  {fn:18} => {v}")
