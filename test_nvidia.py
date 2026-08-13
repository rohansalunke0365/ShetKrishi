"""Test NVIDIA API connectivity."""
import os
import sys

# Set env
os.environ["NVIDIA_API_KEY"] = "REDACTED_NVIDIA_API_KEY"

import requests

api_key = os.environ["NVIDIA_API_KEY"]
headers = {
    "Authorization": f"Bearer {api_key}",
    "Content-Type": "application/json",
}

# Test 1: Chat model
print("=== Test 1: Chat Model (meta/llama-3.1-8b-instruct) ===")
payload = {
    "model": "meta/llama-3.1-8b-instruct",
    "messages": [{"role": "user", "content": "say hello"}],
    "max_tokens": 20,
}
try:
    r = requests.post("https://integrate.api.nvidia.com/v1/chat/completions", headers=headers, json=payload, timeout=30)
    print(f"Status: {r.status_code}")
    print(f"Response: {r.text[:300]}")
except Exception as e:
    print(f"Error: {e}")

print()
print("=== Test 2: Vision Model (meta/llama-3.2-90b-vision-instruct) ===")
# Create a tiny 1x1 JPEG image
import base64
pixel_hex = "ffd8ffe000104a46494600010100000100010000ffdb004300080606070605080707070909080a0c140d0c0b0b0c1912130f141d1a1f1e1d1a1c1c20242e2720222c231c1c2837292c30313434341f27393d38323c2e333432ffdb0043010909090c0b0c180d0d1832211c213232323232323232323232323232323232323232323232323232323232323232323232323232323232323232323232323232ffc00011080001000103012200021101031101ffc4001f0000010501010101010100000000000000000102030405060708090a0bffc400b5100002010303020403050504040000017d01020300041105122131410613516107227114328191a1082342b1c11552d1f02433627282090a161718191a25262728292a3435363738393a434445464748494a535455565758595a636465666768696a737475767778797a838485868788898a92939495969798999aa2a3a4a5a6a7a8a9aab2b3b4b5b6b7b8b9bac2c3c4c5c6c7c8c9cad2d3d4d5d6d7d8d9dae1e2e3e4e5e6e7e8e9eaf1f2f3f4f5f6f7f8f9faffc4001f0100030101010101010101010000000000000102030405060708090a0bffc400b51100020102040403040705040400010277000102031104052131063141510761711322328108144291a1b1c109233352f0156272d10a162434e125f11718191a262728292a35363738393a434445464748494a535455565758595a636465666768696a737475767778797a82838485868788898a92939495969798999aa2a3a4a5a6a7a8a9aab2b3b4b5b6b7b8b9bac2c3c4c5c6c7c8c9cad2d3d4d5d6d7d8d9dae2e3e4e5e6e7e8e9eaf2f3f4f5f6f7f8f9faffda000c03010002110311002100f9f68a28ae23b428a28a0028a28a0028a28a0028a28a0028a28a0028a28a0028a28a0028a28a0028a28a0028a28a0028a28a0028a28a00ffd9"
image_b64 = base64.b64encode(bytes.fromhex(pixel_hex)).decode()

def test_vision_model(model_name):
    payload = {
        "model": model_name,
        "messages": [
            {
                "role": "user",
                "content": [
                    {"type": "text", "text": "What is in this image? Answer in one word."},
                    {"type": "image_url", "image_url": {"url": f"data:image/jpeg;base64,{image_b64}"}},
                ],
            }
        ],
        "max_tokens": 50,
    }
    try:
        r = requests.post("https://integrate.api.nvidia.com/v1/chat/completions", headers=headers, json=payload, timeout=30)
        print(f"Model: {model_name}")
        print(f"Status: {r.status_code}")
        if r.status_code == 200:
            data = r.json()
            content = data["choices"][0]["message"]["content"]
            print(f"Content: {content[:200]}")
            return True
        else:
            print(f"Error: {r.text[:200]}")
            return False
    except Exception as e:
        print(f"Exception: {e}")
        return False

# Try vision models
vision_models = [
    "meta/llama-3.2-90b-vision-instruct",
    "nvidia/llama-3.2-90b-vision-instruct",
    "meta/llama-3.2-11b-vision-instruct",
]
for m in vision_models:
    ok = test_vision_model(m)
    print()
    if ok:
        break

if not any(test_vision_model(m) for m in vision_models):
    print("No vision model worked - checking available models...")
    r = requests.get("https://integrate.api.nvidia.com/v1/models", headers=headers, timeout=30)
    print(f"Models status: {r.status_code}")
    if r.status_code == 200:
        models = r.json().get("data", [])
        vision_like = [m["id"] for m in models if "vision" in m["id"].lower() or "vlm" in m["id"].lower()]
        print("Vision-like models:", vision_like[:20])