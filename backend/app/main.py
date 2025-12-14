from fastapi import FastAPI

app = FastAPI(title="Sweet Shop Management System")

@app.get("/health")
def health():
    return {"status": "ok"}
