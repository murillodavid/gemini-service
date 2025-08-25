# Gemini CLI Service for Railway

This project deploys **Gemini CLI** as an HTTP API on Railway.

## 1. Setup

1. Get your Gemini API key from [AI Studio](https://aistudio.google.com/app/apikey)
2. Add it to Railway's **Environment Variables** tab:
   ```
   GEMINI_API_KEY=your_api_key_here
   ```
3. Deploy from GitHub or ZIP.

## 2. Usage

**Request:**
```bash
curl -X POST https://<your-railway-url>/ask      -H "Content-Type: application/json"      -d '{"prompt": "Summarize this Fireflies transcript"}'
```

**Response:**
```json
{
  "response": "Summary goes here."
}
```

## 3. n8n Integration

- In n8n, add an **HTTP Request** node.
- Method: POST
- URL: `https://<your-railway-url>/ask`
- Headers: `Content-Type: application/json`
- Body:
```json
{
  "prompt": "Summarize my Fireflies meeting transcript"
}
```

Gemini CLI will respond with the processed output.