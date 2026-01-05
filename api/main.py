from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware

from api.routes.tarefas import router as tarefas_router

app = FastAPI(title="Gerenciador de Tarefas API")

# CORS (importante para o frontend)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Rotas da API
app.include_router(tarefas_router, prefix="/tarefas", tags=["Tarefas"])

# Servir arquivos estáticos (JS, CSS)
app.mount(
    "/static",
    StaticFiles(directory="frontend"),
    name="static"
)

# Página inicial (HTML)
@app.get("/")
def home():
    return FileResponse("frontend/index.html")
