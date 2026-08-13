# -*- coding: utf-8 -*-
"""Test vision models with a real valid RGB image."""
import requests
import base64
import io
import sys

# Force UTF-8 output
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8', errors='replace')

def make_real_image():
    """Create a real, valid JPEG using pure Python (no PIL dependency)."""
    # Use a tiny valid PNG (green leaf-ish 1x1 pixel)
    # 1x1 green pixel PNG
    import struct, zlib
    def chunk(chunk_type, data):
        c = struct.pack(">I", len(data)) + chunk_type + data
        checksum = zlib.crc32(chunk_type + data)
        return c + struct.pack(">I", checksum)
    
    def make_png(width, height, rgb):
        sig = b'\x89PNG\r\n\x1a\n'
        ihdr = chunk(b'IHDR', struct.pack(">IIBBBBB", width, height, 8, 2, 0, 0, 0))
        raw = b''
        for y in range(height):
            raw += b'\x00' + bytes(rgb) * width
        idat = chunk(b'IDAT', zlib.compress(raw))
        iend = chunk(b'IEND', b'')
        return sig + ihdr + idat + iend
    
    # 10x10 green image (like a leaf)
    return make_png(10, 10, (34, 139, 34))

def test_openrouter_vision(model, image_bytes):
    """Test vision on OpenRouter."""
    image_b64 = base64.b64encode(image_bytes).decode()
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
                    {"type": "text", "text": "What color is this image? Reply with just the color name."},
                    {"type": "image_url", "image_url": {"url": f"data:image/png;base64,{image_b64}"}},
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
                model_used = data.get("model", "unknown")
                print(f"Content: {content[:200]}")
                print(f"Model reported: {model_used}")
                return True
            else:
                print(f"Unexpected: {str(data)[:300]}")
                return False
        else:
            print(f"Error: {r.text[:400]}")
            return False
    except Exception as e:
        print(f"Exception: {e}")
        return False

def test_nvidia_vision(image_bytes):
    """Test NVIDIA vision with valid image."""
    image_b64 = base64.b64encode(image_bytes).decode()
    headers = {
        "Authorization": "Bearer REDACTED_NVIDIA_API_KEY",
        "Content-Type": "application/json",
    }
    payload = {
        "model": "meta/llama-3.2-11b-vision-instruct",
        "messages": [
            {
                "role": "user",
                "content": [
                    {"type": "text", "text": "What color is this image? Reply with just the color name."},
                    {"type": "image_url", "image_url": {"url": f"data:image/png;base64,{image_b64}"}},
                ],
            }
        ],
        "max_tokens": 50,
    }
    try:
        r = requests.post("https://integrate.api.nvidia.com/v1/chat/completions", headers=headers, json=payload, timeout=90)
        print(f"\nModel: NVIDIA meta/llama-3.2-11b-vision-instruct")
        print(f"Status: {r.status_code}")
        if r.status_code == 200:
            data = r.json()
            content = data["choices"][0]["message"]["content"]
            print(f"Content: {content[:200]}")
            return True
        else:
            print(f"Error: {r.text[:400]}")
            return False
    except Exception as e:
        print(f"Exception: {e}")
        return False

image = make_real_image()
print("=== OpenRouter Vision (valid PNG) ===")
test_openrouter_vision("qwen/qwen-2.5-vl-72b-instruct", image)
print()
test_openrouter_vision("meta-llama/llama-3.2-11b-vision-instruct", image)
print()
print("=== NVIDIA Vision (valid PNG) ===")
test_nvidia_vision(image)