from fastapi import FastAPI

app = FastAPI()

@app.get("/ping")
def ping():
    return {"status":"ok"}

@app.post("/start")
def start_engine():
    return{"Status":"Running", "message":"TradeWise Ai has started"}

@app.post("/stop")
def stop_engine():
    return{"status":"Stopped","message":"TradeWise Ai stopped"}


