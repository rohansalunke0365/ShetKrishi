"""Test Hugging Face free inference for plant disease detection."""
import requests
import base64

# Test known working models on HF serverless inference
# nateraw/vit-base-beans - trained on bean disease dataset
# juliensimon/review-sentiment-classification - not plant

# Tiny 1x1 JPEG
pixel_hex = "ffd8ffe000104a46494600010100000100010000ffdb004300080606070605080707070909080a0c140d0c0b0b0c1912130f141d1a1f1e1d1a1c1c20242e2720222c231c1c2837292c30313434341f27393d38323c2e333432ffdb0043010909090c0b0c180d0d1832211c213232323232323232323232323232323232323232323232323232323232323232323232323232323232323232323232323232ffc00011080001000103012200021101031101ffc4001f0000010501010101010100000000000000000102030405060708090a0bffc400b5100002010303020403050504040000017d01020300041105122131410613516107227114328191a1082342b1c11552d1f02433627282090a161718191a25262728292a3435363738393a434445464748494a535455565758595a636465666768696a737475767778797a838485868788898a92939495969798999aa2a3a4a5a6a7a8a9aab2b3b4b5b6b7b8b9bac2c3c4c5c6c7c8c9cad2d3d4d5d6d7d8d9dae1e2e3e4e5e6e7e8e9eaf1f2f3f4f5f6f7f8f9faffc4001f010003010101010101010101000000000000010203000405060708090a0bffc400b51100020102020403040705040400010277000102031104052131061241510761711322328108144291a1b1c109233352f0156272d10a162434e125f11718191a262728292a35363738393a434445464748494a535455565758595a636465666768696a737475767778797a82838485868788898a92939495969798999aa2a3a4a5a6a7a8a9aab2b3b4b5b6b7b8b9bac2c3c4c5c6c7c8c9cad2d3d4d5d6d7d8d9dae1e2e3e4e5e6e7e8e9eaf1f2f3f4f5f6f7f8f9faffda000c03010002110311002100f9f68a28ae23b428a28a0028a28a0028a28a0028a28a0028a28a0028a28a0028a28a0028a28a0028a28a0028a28a0028a28a0028a28a00ffd9"
image_b64 = base64.b64encode(bytes.fromhex(pixel_hex)).decode()

def test_hf_model(model_id):
    url = f"https://api-inference.huggingface.co/models/{model_id}"
    headers = {"Content-Type": "application/json"}
    payload = {"inputs": image_b64, "parameters": {"candidate_labels": ["healthy", "diseased"]}}
    try:
        r = requests.post(url, headers=headers, json=payload, timeout=30)
        print(f"Model: {model_id}")
        print(f"Status: {r.status_code}")
        if r.status_code == 200:
            print(f"Response: {r.text[:500]}")
            return True
        else:
            print(f"Error: {r.text[:300]}")
            return False
    except Exception as e:
        print(f"Exception: {e}")
        return False

# Test vision classification models
test_hf_model("nateraw/vit-base-beans")