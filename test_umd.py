from py_mini_racer import py_mini_racer

umd_path = r"C:\Users\rohan\AppData\Local\Temp\supabase_root.js"
code = open(umd_path, encoding="utf-8", errors="replace").read()

ctx = py_mini_racer.MiniRacer()

err = None
try:
    ctx.eval(code)
except Exception as e:
    err = f"{type(e).__name__}: {e}"

print("=== Load result ===")
print("Load error:", err if err else "NONE (loaded cleanly)")

print("=== Global checks ===")
checks = [
    "typeof supabase",
    "supabase === undefined",
    "supabase === null",
    "typeof (supabase && supabase.createClient)",
    "typeof (supabase && supabase.SupabaseClient)",
    "supabase && typeof supabase.createClient === 'function'",
]
for c in checks:
    try:
        val = ctx.eval(c)
    except Exception as e:
        val = f"THREW: {e}"
    print(f"{c:55} => {val}")

try:
    res = ctx.eval("""
        try {
            const SUPABASE_URL = "https://YOUR_PROJECT_REF.supabase.co";
            const SUPABASE_KEY = "YOUR_SUPABASE_PUBLISHABLE_KEY";
            const client = supabase && supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
            typeof client === 'object' ? 'createClient OK -> auth type: ' + typeof client.auth : 'client is: ' + String(client);
        } catch (e) {
            'createClient threw: ' + e.message;
        }
    """)
    print("createClient test =>", res)
except Exception as e:
    print("createClient test THREW:", e)
