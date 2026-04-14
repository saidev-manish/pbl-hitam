# Quick Start: AI Product Advisor

## 3-Terminal Setup (Copy & Paste)

**Terminal 1:**
```bash
ollama run qwen2.5:7b
```

**Terminal 2:**
```bash
cd "c:\Users\saide\Desktop\helpful-bot-guide-main"
node server.js
```

**Terminal 3:**
```bash
cd "c:\Users\saide\Desktop\helpful-bot-guide-main"
npm run dev
```

Then open your browser and navigate to the Product Advisor page.

## Test Examples

Try these products:
- iPhone 15
- Nike Air Max
- Sony WH-1000XM5
- Dell XPS 13
- LG washing machine
- HP printer
- Dyson vacuum
- MacBook Pro
- Any product you want!

## What Works Now

✅ Type any product name (not just predefined ones)  
✅ Get AI advice powered by Ollama  
✅ Optional budget and product link  
✅ Follow-up questions about the product  

## What Changed

❌ Removed hardcoded advice database (500+ lines)  
✅ Added dynamic backend API (Ollama integration)  
✅ Works with unlimited product names  

## Debug Tips

If it doesn't work:
1. Is Terminal 1 running? (`ollama run qwen2.5:7b`)
2. Is Terminal 2 running? (`node server.js` - should say "Server running on http://localhost:3000")
3. Does your browser console show errors? (F12 → Console tab)
4. Try refreshing the page
5. Check the 3-terminal setup above

## Files Created/Modified

- ✅ **server.js** - NEW backend server
- ✅ **src/pages/ProductAdvisor.tsx** - Updated to use API
- ✅ **PRODUCT_ADVISOR_SETUP.md** - Full setup guide

## That's It!

Your product advisor now works with any product. No more hardcoded lists! 🚀
