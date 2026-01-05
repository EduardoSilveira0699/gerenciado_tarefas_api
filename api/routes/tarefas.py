from fastapi import APIRouter
from api.schemas.tarefa_schema import TarefaCreate
from services.tarefa_service import TarefaService
from models.tarefa import Tarefa


router = APIRouter()
service = TarefaService()

@router.post("/")
def criar_tarefa(tarefa: TarefaCreate):
    nova = Tarefa(titulo=tarefa.titulo, descricao=tarefa.descricao)
    return service.criar(nova)

from datetime import datetime

@router.get("/")
def listar_tarefas():
    tarefas = service.listar()

    for t in tarefas:
        if isinstance(t.get("data_criacao"), datetime):
            t["data_criacao"] = t["data_criacao"].isoformat()

    return tarefas

@router.put("/{id}/concluir")
def concluir_tarefa(id: int):
    service.atualizar_status(id, "concluido")
    return {"message": "Tarefa concluída"}

@router.delete("/{id}")
def deletar_tarefa(id: int):
    return service.deletar(id)
