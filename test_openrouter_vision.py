# -*- coding: utf-8 -*-
"""Test OpenRouter vision with UTF-8 safe output."""
import requests
import base64
import sys
import io

# Force UTF-8 output
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8', errors='replace')

# Small JPEG
pixel_hex = "ffd8ffe000104a46494600010100000100010000ffdb004300080606070605080707070909080a0c140d0c0b0b0c1912130f141d1a1f1e1d1a1c1c20242e2720222c231c1c2837292c30313434341f27393d38323c2e333432ffdb0043010909090c0b0c180d0d1832211c213232323232323232323232323232323232323232323232323232323232323232323232323232323232323232323232323232ffc00011080001000103012200021101031101ffc4001f0000010501010101010100000000000000000102030405060708090a0bffc400b5100002010303020403050504040000017d01020300041105122131410613516107227114328191a1082342b1c11552d1f02433627282090a161718191a25262728292a3435363738393a434445464748494a535455565758595a636465666768696a737475767778797a838485868788898a92939495969798999aa2a3a4a5a6a7a8a9aab2b3b4b5b6b7b8b9bac2c3c4c5c6c7c8c9cad2d3d4d5d6d7d8d9dae1e2e3e4e5e6e7e8e9eaf1f2f3f4f5f6f7f8f9faffc4001f010003010101010101010101000000000000010203000405060708090a0bffc400b51100020102020403040705040400010277000102031104052131061241510761711322328108144291a1b1c109233352f0156272d10a162434e125f11718191a262728292a35363738393a434445464748494a535455565758595a636465666768696a737475767778797a82838485868788898a92939495969798999aa2a3a4a5a6a7a8a9aab2b3b4b5c6c7c8c9dae1e2e3e4e5e6e7e8e9eaf1f2f3f4f5f6f7f8f9faffda000c03010002110311002100f9f68a28ae23b428a28a0028a28a0028a28a0028a28a0028a28a0028a28a0028a28a0028a28a0028a28a0028a28a0028a28a0028a28a00ffd9"
image_b64 = base64.b64encode(bytes.fromhex(pixel_hex)).decode()

def test_openrouter_vision(model):
    """Test vision on OpenRouter."""
    headers = {
        "Authorization": "Bearer REDACTED_OPENROUTER_API_KEY",
        "Content-Type": "application/json",
    }
    payload = {
        "model": model,
        "messages": [
            {
                "role": "user",
                "content": [
                    {"type": "text", "text": "Is this a leaf? Reply YES or NO."},
                    {"type": "image_url", "image_url": {"url": f"data:image/jpeg;base64,{image_b64}"}},
                ],
            }
        ],
        "max_tokens": 50,
    }
    try:
        r = requests.post("https://openrouter.ai/api/v1/chat/completions", headers=headers, json=payload, timeout=90)
        print(f"Model: {model}")
        print(f"Status: {r.status_code}")
        if r.status_code == 200:
            data = r.json()
            if "choices" in data:
                content = data["choices"][0]["message"]["content"]
                print(f"Content: {content[:200]}")
                print("MODEL: ", data.get("model", "unknown"))
                return True
            else:
                print(f"Unexpected response: {str(data)[:300]}")
                return False
        else:
            print(f"Error: {r.text[:300]}")
            return False
    except Exception as e:
        print(f"Exception: {e}")
        return False

print("=== OpenRouter Vision Tests ===")
# Try multiple Qwen VL variants that returned 200 earlier
models = [
    "qwen/qwen-2.5-vl-72b-instruct",
    "qwen/qwen2.5-vl-72b-instruct",
    "qwen/qwen-2.5-vl-32b-instruct",
]
for m in models:
    test_openrouter_vision(m)
    print()