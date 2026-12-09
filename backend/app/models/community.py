from app import db
from datetime import datetime, timezone
from sqlalchemy.orm import joinedload
from flask import abort


class Community(db.Model):
    """
    - id: the unique id of this community
    - name: the name of this community
    - description: a brief description of this community
    - creator_id: the id of the user who created this community
    - created_at: the date that this community is being created
    - creator: the creator of this community
    """

    __tablename__ = "communities"
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String, nullable=False, unique=True)
    description = db.Column(db.Text)
    creator_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False)
    created_at = db.Column(
        db.DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        nullable=False,
    )
    creator = db.relationship("User")

    @classmethod
    def get_or_404(cls, community_id):
        community = db.session.get(cls, community_id, options=[joinedload(cls.creator)])
        if community is None:
            abort(404)
        return community

    def to_dict(self):
        return {
            "id": self.id,
            "name": self.name,
            "description": self.description,
            "creator_id": self.creator_id,
            "created_at": self.created_at.isoformat(),
            "creator": self.creator.username,
        }
