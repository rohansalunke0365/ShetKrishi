"""
NVIDIA AI Service for FarmSathi.
Integrates with NVIDIA NIM API + OpenRouter + TeamoRouter fallback for:
1. Vision-based disease detection (meta/llama-3.2-11b-vision-instruct)
2. Multi-language AI assistant (meta/llama-3.1-8b-instruct)
"""
import os
import base64
import json
import requests

def _load_env_file(path_fallback=None):
    """Manually load .env file if python-dotenv is unavailable.
    Reads KEY=VALUE pairs (ignores comments and blank lines)."""
    candidates = [
        path_fallback,
        os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), ".env"),
        os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))), ".env"),
    ]
    for env_path in candidates:
        if not env_path or not os.path.exists(env_path):
            continue
        try:
            with open(env_path, "r", encoding="utf-8") as f:
                for line in f:
                    line = line.strip()
                    if not line or line.startswith("#") or "=" not in line:
                        continue
                    key, _, value = line.partition("=")
                    key = key.strip()
                    value = value.strip().strip('"').strip("'")
                    if key and key not in os.environ:
                        os.environ[key] = value
        except OSError:
            pass
        return
    return

# Load .env file (check backend/ dir first, then project root)
try:
    from dotenv import load_dotenv
    _backend_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    _project_root = os.path.dirname(_backend_dir)
    for _env_path in (
        os.path.join(_backend_dir, ".env"),
        os.path.join(_project_root, ".env"),
    ):
        if os.path.exists(_env_path):
            load_dotenv(_env_path)
            break
except ImportError:
    pass
# Always ensure keys load even if python-dotenv is missing
if not os.environ.get("NVIDIA_API_KEY"):
    _load_env_file()

# Multi-provider API configuration
NVIDIA_API_KEYS = [k for k in [
    os.environ.get("NVIDIA_API_KEY", ""),
    os.environ.get("NVIDIA_API_KEY_BACKUP", ""),
] if k]
NVIDIA_BASE_URL = os.environ.get("NVIDIA_BASE_URL", "https://integrate.api.nvidia.com/v1")

OPENROUTER_API_KEY = os.environ.get("OPENROUTER_API_KEY", "")
OPENROUTER_BASE_URL = "https://openrouter.ai/api/v1"

TEAMOROUTER_API_KEYS = [k for k in [
    os.environ.get("TEAMOROUTER_API_KEY", ""),
    os.environ.get("TEAMOROUTER_API_KEY_BACKUP", ""),
] if k]
TEAMOROUTER_BASE_URL = os.environ.get("TEAMOROUTER_BASE_URL", "https://api.teamorouter.com/v1")

# Model endpoints
VISION_MODEL_NVIDIA = "meta/llama-3.2-11b-vision-instruct"
VISION_MODEL_OPENROUTER = "qwen/qwen-2.5-vl-72b-instruct"
VISION_MODEL_TEAMO = "qwen/qwen-2.5-vl-72b-instruct"

CHAT_MODEL_NVIDIA = "meta/llama-3.1-8b-instruct"
CHAT_MODEL_TEAMO = "qwen/qwen-2.5-72b-instruct"

# Track working models to avoid repeated failures
_working_vision_provider = None
_working_chat_provider = None


def _call_provider(base_url, api_keys, model, messages, max_tokens=1024, temperature=0.7, extra_headers=None):
    """Call an OpenAI-compatible API with key rotation."""
    headers = {
        "Content-Type": "application/json",
    }
    if extra_headers:
        headers.update(extra_headers)

    for api_key in api_keys:
        headers["Authorization"] = f"Bearer {api_key}"
        payload = {
            "model": model,
            "messages": messages,
            "max_tokens": max_tokens,
            "temperature": temperature,
        }
        try:
            response = requests.post(
                f"{base_url}/chat/completions",
                headers=headers,
                json=payload,
                timeout=90,
            )
            if response.status_code in (401, 403):
                print(f"  [AI] {base_url} auth failed for model {model}")
                continue  # Bad key, try next
            if response.status_code == 429:
                print(f"  [AI] {base_url} rate limited for model {model}")
                continue  # Rate limited, try next
            if response.status_code >= 400:
                print(f"  [AI] {base_url} error {response.status_code} for model {model}: {response.text[:300]}")
                continue
            response.raise_for_status()
            data = response.json()
            return data["choices"][0]["message"]["content"]
        except requests.RequestException as e:
            print(f"  [AI] {base_url} request failed: {e}")
            continue
        except (KeyError, IndexError, json.JSONDecodeError) as e:
            print(f"  [AI] {base_url} bad response: {e}")
            continue
    return None


def _detect_mime(image_bytes):
    """Detect image MIME type from magic bytes."""
    if image_bytes[:8] == b'\x89PNG\r\n\x1a\n':
        return "image/png"
    if image_bytes[:3] == b'\xff\xd8\xff':
        return "image/jpeg"
    if image_bytes[:6] in (b'GIF87a', b'GIF89a'):
        return "image/gif"
    if image_bytes[:2] == b'BM':
        return "image/bmp"
    if image_bytes[:4] == b'RIFF' and image_bytes[8:12] == b'WEBP':
        return "image/webp"
    return "image/jpeg"


def _call_vision(image_bytes, crop_hint="", detail_prompt=""):
    """
    Vision detection with fallback chain:
    1. NVIDIA llama-3.2-11b-vision-instruct
    2. OpenRouter qwen-2.5-vl-72b-instruct
    3. TeamoRouter qwen-2.5-vl-72b-instruct
    """
    image_b64 = base64.b64encode(image_bytes).decode("utf-8")
    mime_type = _detect_mime(image_bytes)
    image_data_url = f"data:{mime_type};base64,{image_b64}"

    prompt = DISEASE_PROMPT
    if detail_prompt:
        prompt = f"{DISEASE_PROMPT}\n\nAdditional detail request: {detail_prompt}"
    if crop_hint:
        prompt = f"The user indicated this is a {crop_hint} leaf. {prompt}"

    messages = [
        {
            "role": "user",
            "content": [
                {"type": "text", "text": prompt},
                {"type": "image_url", "image_url": {"url": image_data_url}},
            ],
        }
    ]

    # Provider 1: NVIDIA
    if NVIDIA_API_KEYS:
        result = _call_provider(NVIDIA_BASE_URL, NVIDIA_API_KEYS, VISION_MODEL_NVIDIA, messages, max_tokens=1024, temperature=0.3)
        if result:
            return result, "NVIDIA Vision AI (meta/llama-3.2-11b-vision-instruct)"

    # Provider 2: OpenRouter
    if OPENROUTER_API_KEY:
        result = _call_provider(
            OPENROUTER_BASE_URL, [OPENROUTER_API_KEY], VISION_MODEL_OPENROUTER,
            messages, max_tokens=1024, temperature=0.3,
            extra_headers={"HTTP-Referer": "https://farmsathi.app", "X-Title": "FarmSathi"}
        )
        if result:
            return result, "OpenRouter Qwen-2.5-VL-72B"

    # Provider 3: TeamoRouter
    if TEAMOROUTER_API_KEYS:
        result = _call_provider(TEAMOROUTER_BASE_URL, TEAMOROUTER_API_KEYS, VISION_MODEL_TEAMO, messages, max_tokens=1024, temperature=0.3)
        if result:
            return result, "TeamoRouter Qwen-2.5-VL-72B"

    return None, None


def _call_chat(messages, max_tokens=1024, temperature=0.7):
    """Chat completion with fallback chain: NVIDIA → TeamoRouter."""
    # Provider 1: NVIDIA
    if NVIDIA_API_KEYS:
        result = _call_provider(NVIDIA_BASE_URL, NVIDIA_API_KEYS, CHAT_MODEL_NVIDIA, messages, max_tokens=max_tokens, temperature=temperature)
        if result:
            return result, "NVIDIA (meta/llama-3.1-8b-instruct)"

    # Provider 2: TeamoRouter
    if TEAMOROUTER_API_KEYS:
        result = _call_provider(TEAMOROUTER_BASE_URL, TEAMOROUTER_API_KEYS, CHAT_MODEL_TEAMO, messages, max_tokens=max_tokens, temperature=temperature)
        if result:
            return result, "TeamoRouter (qwen-2.5-72b)"

    return None, None


# Disease detection prompt template
DISEASE_PROMPT = """You are an expert agricultural plant pathologist. Analyze this leaf image carefully and identify:
1. The crop type (if visible)
2. Any disease present (or if healthy)
3. Confidence level (0-100%)
4. Symptoms description (detailed, specific to what you actually see)
5. Treatment recommendations (organic and chemical, specific to the disease)
6. Prevention measures

Respond ONLY in JSON format:
{
  "crop": "crop name",
  "disease": "disease name or Healthy",
  "confidence": 0-100,
  "symptoms": "detailed description of symptoms actually visible in image",
  "treatment": ["treatment 1", "treatment 2", "treatment 3"],
  "prevention": "prevention advice"
}

If the image is not a plant leaf, respond with:
{
  "crop": "Unknown",
  "disease": "Not a plant leaf",
  "confidence": 0,
  "symptoms": "The uploaded image does not appear to be a plant leaf.",
  "treatment": ["Please upload a clear photo of a plant leaf."],
  "prevention": "Take a clear, well-lit photo of the affected leaf."
}

IMPORTANT: Analyze the ACTUAL image content. Do NOT guess based on crop name alone. Look at leaf color, spots, lesions, and patterns visible in the image.
"""


# AI Assistant system prompt
ASSISTANT_SYSTEM_PROMPT = """You are Shetkrishi AI, a helpful agricultural assistant for Indian farmers. 
You provide advice on:
- Crop selection and farming practices
- Soil management and fertilizers
- Irrigation and water management
- Pest and disease control
- Market prices and selling strategies
- Government schemes and subsidies

Always respond in the language the user asks in (Hindi, Marathi, English, or any other language).
Keep responses practical, actionable, and easy to understand for farmers.
Use simple language and avoid overly technical jargon.
If asked about something outside agriculture, politely redirect to farming topics.

IMPORTANT: Always use the user's specific context (their location, crops, soil type, water availability, farm area) to give personalized advice. Never give generic advice when you have user-specific data available.
"""


def _encode_image(image_bytes: bytes) -> str:
    """Encode image bytes to base64 data URL."""
    return base64.b64encode(image_bytes).decode("utf-8")


def detect_disease_with_vision(image_bytes: bytes, crop_hint: str = "", detail_prompt: str = ""):
    """
    Use vision model to detect crop disease from leaf image.
    
    Args:
        image_bytes: Raw image bytes
        crop_hint: Optional crop name hint
        detail_prompt: Optional additional instruction for deeper analysis
    
    Returns:
        dict with crop, disease, confidence, symptoms, treatment, prevention
        or None if all API calls fail
    """
    result, model_used = _call_vision(image_bytes, crop_hint, detail_prompt)
    if result is None:
        return None
    
    # Try to parse JSON from response
    try:
        json_start = result.find("{")
        json_end = result.rfind("}") + 1
        if json_start >= 0 and json_end > json_start:
            json_str = result[json_start:json_end]
            data = json.loads(json_str)
            return {
                "crop": data.get("crop", crop_hint or "Unknown"),
                "disease": data.get("disease", "Unknown"),
                "confidence": float(data.get("confidence", 0)),
                "symptoms": data.get("symptoms", ""),
                "treatment": data.get("treatment", []),
                "prevention": data.get("prevention", ""),
                "model_used": f"{model_used}",
            }
    except (json.JSONDecodeError, ValueError):
        pass
    
    # Fallback: return raw text
    return {
        "crop": crop_hint or "Unknown",
        "disease": "Analysis Result",
        "confidence": 50,
        "symptoms": result[:500],
        "treatment": ["Please consult a local agricultural expert for detailed treatment."],
        "prevention": "Maintain good agricultural practices and regular monitoring.",
        "model_used": f"{model_used}",
    }


def chat_with_assistant(message: str, language: str = "en", context: dict = None):
    """
    Chat with the AI assistant.
    
    Args:
        message: User's message
        language: Preferred language code (en, hi, mr, etc.)
        context: Optional context about the user (farm, crops, location)
    
    Returns:
        str: AI response text
    """
    # Build context string with ALL user data
    context_str = ""
    if context:
        parts = []
        if context.get("name"):
            parts.append(f"Farmer name: {context['name']}")
        if context.get("village"):
            parts.append(f"Village: {context['village']}")
        if context.get("block"):
            parts.append(f"Block/Taluka: {context['block']}")
        if context.get("district"):
            parts.append(f"District: {context['district']}")
        if context.get("state"):
            parts.append(f"State: {context['state']}")
        if context.get("soil_type"):
            parts.append(f"Soil type: {context['soil_type']}")
        if context.get("water_availability"):
            parts.append(f"Water availability: {context['water_availability']}")
        if context.get("area_acres"):
            parts.append(f"Farm area: {context['area_acres']} acres")
        if context.get("crops"):
            parts.append(f"Current crops: {', '.join(context['crops'])}")
        if context.get("crop_stages"):
            parts.append(f"Crop stages: {', '.join(context['crop_stages'])}")
        if context.get("weather"):
            parts.append(f"Current weather: {context['weather']}")
        if context.get("rain_probability"):
            parts.append(f"Rain probability: {context['rain_probability']}%")
        if parts:
            context_str = "\nUser context (use this to personalize ALL advice):\n" + "\n".join(parts)
    
    language_names = {
        "en": "English",
        "hi": "Hindi (हिंदी)",
        "mr": "Marathi (मराठी)",
        "ta": "Tamil (தமிழ்)",
        "te": "Telugu (తెలుగు)",
        "bn": "Bengali (বাংলা)",
        "gu": "Gujarati (ગુજરાતી)",
        "kn": "Kannada (ಕನ್ನಡ)",
        "ml": "Malayalam (മലയാളം)",
        "pa": "Punjabi (ਪੰਜਾਬੀ)",
        "or": "Odia (ଓଡ଼ିଆ)",
        "as": "Assamese (অসমীয়া)",
    }
    lang_name = language_names.get(language, "English")
    
    system_prompt = f"""{ASSISTANT_SYSTEM_PROMPT}
Respond in {lang_name} language.
{context_str}"""
    
    messages = [
        {"role": "system", "content": system_prompt},
        {"role": "user", "content": message},
    ]
    
    result, _ = _call_chat(messages, max_tokens=1024, temperature=0.7)
    if result is None:
        return None
    
    return result.strip()