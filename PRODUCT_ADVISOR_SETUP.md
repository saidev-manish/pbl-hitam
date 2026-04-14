# AI Product Advisor - Setup & Running Guide

## What Changed

✅ **Removed:** Hardcoded product advice for iPhone, Samsung, laptops, etc.  
✅ **Added:** Dynamic product advisor that works with ANY product name  
✅ **Backend:** Node.js server with Ollama integration (server.js)  
✅ **Frontend:** React component that calls the backend API  

## How It Works

```
User types product name
    ↓
Frontend sends to http://localhost:3000/api/product-advice
    ↓
Backend sends prompt to Ollama (localhost:11434)
    ↓
Ollama (qwen2.5:7b model) generates response
    ↓
Website displays answer
```

## Prerequisites

1. **Ollama installed** - Download from https://ollama.ai
2. **Node.js** installed (v18+)
3. **Your project dependencies** - `bun install` or `npm install`

## Step-by-Step: How to Run

### Terminal 1: Start Ollama
```bash
ollama run qwen2.5:7b
```
Wait for it to say "listening on 127.0.0.1:11434"

### Terminal 2: Start the Backend Server
```bash
cd /path/to/helpful-bot-guide-main
node server.js
```
You should see: `Server running on http://localhost:3000`

### Terminal 3: Start the Frontend (Your React App)
```bash
cd /path/to/helpful-bot-guide-main
npm run dev
# or
bun dev
```

### Browser: Test It
1. Open http://localhost:5173 (or whatever Vite shows)
2. Navigate to the "Product Advisor" page
3. Enter any product name:
   - iPhone 15
   - Nike Air Max
   - Sony WH-1000XM5
   - Dell XPS 13
   - LG washing machine
   - Any product you want advice on

4. Optionally add:
   - Budget (e.g., $500)
   - Product link (e.g., Amazon URL)

5. Click "Get AI Advice" and wait for Ollama to respond

## What You Can Ask

- "Is it worth buying?"
- "What are the alternatives?"
- "Should I wait for a sale?"
- "What do reviews say?"
- Any custom question about the product

## Troubleshooting

### "Could not connect to backend"
- ❌ Server not running? Run `node server.js` in Terminal 2
- ❌ Wrong port? Check server.js listens on port 3000
- ❌ Ollama not running? Start with `ollama run qwen2.5:7b`

### "Failed to get response from Ollama"
- ❌ Ollama service not running
- ❌ Ollama model not downloaded? Run: `ollama pull qwen2.5:7b`
- ❌ Wrong port? Ollama should run on 11434 (default)

### Command Not Found: ollama
- Install Ollama: https://ollama.ai
- On Windows, restart terminal after installation
- On Mac/Linux: `which ollama` to verify install

## Files Updated

1. **server.js** (NEW) - Backend server with Ollama integration
2. **src/pages/ProductAdvisor.tsx** - Frontend component updated to use API

## API Endpoint

```
POST http://localhost:3000/api/product-advice

Request body:
{
  "product": "iPhone 15",
  "budget": "$1000",
  "link": "https://example.com/..."
}

Response:
{
  "success": true,
  "answer": "AI-generated product advice..."
}
```

## Next Steps (Optional Improvements)

1. **Add web scraping** - Fetch real product details before sending to Ollama
2. **Add real prices** - Use product APIs to get current pricing
3. **Save conversations** - Store chats in database
4. **Deploy backend** - Run server.js on a real server (Heroku, AWS, etc.)

## Production Notes

- Ollama runs locally by default (port 11434)
- For production, you could use online LLM APIs (OpenAI, Anthropic, etc.)
- Replace the Ollama endpoint in server.js with your chosen API

That's it! Your product advisor now works with any product. 🚀
