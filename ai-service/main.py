from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import os
from dotenv import load_dotenv
from google import genai

# Paksa dotenv muat turun dari direktori semasa
load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")

# Semak sama ada kunci dibaca dengan betul
if not api_key:
    raise ValueError("AMARAN: GEMINI_API_KEY tidak ditemui di dalam fail .env!")

client = genai.Client(api_key=api_key)

app = FastAPI(title="EduSync AI Service")

class PromptRequest(BaseModel):
    prompt: str

@app.get("/")
def read_root():
    return {"message": "EduSync AI Service is online with Gemini!"}

@app.post("/generate")
def generate_text(request: PromptRequest):
    try:
        response = client.models.generate_content(
            model='gemini-2.5-flash',
            contents=request.prompt,
        )
        return {
            "status": "success",
            "response": response.text
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))