import json
import time
from pathlib import Path
from typing import Any
import requests

INPUT_FILE = Path("public/Mock_Ecommerce_Order_Dataset.json")
OUTPUT_FILE = Path("public/Mock_Ecommerce_Order_Dataset_with_images.json")

# Keep this in sync with the front-end image search id.
DEFAULT_SEARCH_ENGINE_ID = "6661fd8e234be4493"
ENV_FILE = Path(".env")


def read_env_value(key: str) -> str | None:
    value = None
    for source in (None, ENV_FILE):
        if source is None:
            from_env = __import__("os").environ.get(key)
            if from_env:
                return from_env.strip().strip('"').strip("'")
            continue

        if not source.exists():
            continue

        for line in source.read_text(encoding="utf-8").splitlines():
            stripped = line.strip()
            if not stripped or stripped.startswith("#") or "=" not in stripped:
                continue
            current_key, current_value = stripped.split("=", 1)
            if current_key.strip() != key:
                continue
            value = current_value.strip().strip('"').strip("'")
            if value:
                return value

    return value


def fetch_image_url(product_name: str, api_key: str, search_engine_id: str) -> str | None:
    query = f"{product_name} official product image white background"
    url = "https://www.googleapis.com/customsearch/v1"

    params = {
        "key": api_key,
        "cx": search_engine_id,
        "q": query,
        "searchType": "image",
        "num": 1,
        "safe": "active",
    }

    try:
        response = requests.get(url, params=params, timeout=30)
        if response.ok:
            data = response.json()
            items = data.get("items", [])
            if items:
                return items[0].get("link")
            return None

        # Return a helpful log message for API quota/permission failures.
        print(f"CSE error for {product_name}: {response.status_code} {response.text[:220]}")
        return None
    except Exception as exc:
        print(f"Error for {product_name}: {exc}")
        return None


def fetch_image_url_serpapi(product_name: str, serpapi_key: str) -> str | None:
    url = "https://serpapi.com/search.json"
    params = {
        "engine": "google_images",
        "q": f"{product_name} official product image white background",
        "api_key": serpapi_key,
        "safe": "active",
        "ijn": "0",
    }

    try:
        response = requests.get(url, params=params, timeout=30)
        if not response.ok:
            print(f"SerpAPI error for {product_name}: {response.status_code} {response.text[:220]}")
            return None

        data = response.json()
        image_results = data.get("images_results", [])
        if not image_results:
            return None

        return image_results[0].get("original") or image_results[0].get("thumbnail")
    except Exception as exc:
        print(f"SerpAPI exception for {product_name}: {exc}")
        return None


def main() -> None:
    api_key = read_env_value("VITE_GOOGLE_CSE_API_KEY") or read_env_value("VITE_CHAT_API_KEY")
    search_engine_id = read_env_value("GOOGLE_CSE_CX") or DEFAULT_SEARCH_ENGINE_ID
    serpapi_key = read_env_value("SERPAPI_KEY")

    if not api_key:
        print("Missing API key. Add VITE_GOOGLE_CSE_API_KEY or VITE_CHAT_API_KEY in .env")
        return

    if not INPUT_FILE.exists():
        print(f"File not found: {INPUT_FILE}")
        return

    payload: dict[str, Any]
    with INPUT_FILE.open("r", encoding="utf-8") as file:
        payload = json.load(file)

    products = payload.get("data") if isinstance(payload, dict) else None
    if not isinstance(products, list):
        print("Invalid dataset format. Expected {\"data\": [...]}.")
        return

    image_cache: dict[str, str | None] = {}

    for item in products:
        if not isinstance(item, dict):
            continue

        product_name = str(item.get("Product_Name", "")).strip()

        if product_name and product_name not in image_cache:
            print(f"Fetching image for: {product_name}")
            image_url = fetch_image_url(product_name, api_key, search_engine_id)
            if not image_url and serpapi_key:
                image_url = fetch_image_url_serpapi(product_name, serpapi_key)
            image_cache[product_name] = image_url
            time.sleep(1)

    for item in products:
        if not isinstance(item, dict):
            continue

        product_name = str(item.get("Product_Name", "")).strip()
        item["Product_Image_URL"] = image_cache.get(product_name)

    with OUTPUT_FILE.open("w", encoding="utf-8") as file:
        json.dump(payload, file, indent=2, ensure_ascii=False)

    print(f"Done. Output saved in {OUTPUT_FILE}")


if __name__ == "__main__":
    main()
