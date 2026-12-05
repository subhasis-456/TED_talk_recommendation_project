
from fastapi import APIRouter, HTTPException

from backend.app.services.recommendation_service import (
    talks_df,
    convert_talk_to_frontend
)

router = APIRouter(
    prefix="/talks",
    tags=["TED Talks"]
)


@router.get("/")
def get_all_talks():
    return [
        convert_talk_to_frontend(index)
        for index in range(len(talks_df))
    ]


@router.get("/{talk_id}")
def get_single_talk(talk_id: int):

    if talk_id < 0 or talk_id >= len(talks_df):
        raise HTTPException(
            status_code=404,
            detail="TED Talk not found"
        )

    return convert_talk_to_frontend(talk_id)
