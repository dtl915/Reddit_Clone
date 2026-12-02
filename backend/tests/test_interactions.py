import time
import pytest
from flask import Flask
from typing import Callable
from app import db
from app.models import ViewHistory, SavedPost, HiddenPost


def test_view_history_viewed_at_default(
    app: Flask, user: dict, post: dict
):
    with app.app_context():
        entry1 = ViewHistory(user_id=user["id"], post_id=post["id"])
        db.session.add(entry1)
        db.session.commit()
        time.sleep(0.05)
        entry2 = ViewHistory(user_id=user["id"], post_id=post["id"])
        db.session.add(entry2)
        db.session.commit()
        assert entry1.viewed_at != entry2.viewed_at


@pytest.mark.parametrize(
    "model, field", [(SavedPost, "saved_at"), (HiddenPost, "hidden_at")]
)
def test_post_interaction_timestamp_default(
    app: Flask,
    make_user: Callable[[str], dict],
    post: dict,
    model,
    field: str,
):
    user1 = make_user("user1")
    user2 = make_user("user2")
    with app.app_context():
        entry1 = model(user_id=user1["id"], post_id=post["id"])
        db.session.add(entry1)
        db.session.commit()
        time.sleep(0.05)
        entry2 = model(user_id=user2["id"], post_id=post["id"])
        db.session.add(entry2)
        db.session.commit()
        assert getattr(entry1, field) != getattr(entry2, field)
