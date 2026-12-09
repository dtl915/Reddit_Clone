"""store timestamps with time zone

Revision ID: 98c55243bef0
Revises: a63af7415197
Create Date: 2026-12-09 16:18:28.246092

"""

from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql

# revision identifiers, used by Alembic.
revision = "98c55243bef0"
down_revision = "a63af7415197"
branch_labels = None
depends_on = None


def upgrade():
    with op.batch_alter_table("comment_votes", schema=None) as batch_op:
        batch_op.alter_column(
            "voted_at",
            existing_type=postgresql.TIMESTAMP(),
            type_=sa.DateTime(timezone=True),
            existing_nullable=False,
            postgresql_using="voted_at AT TIME ZONE 'UTC'",
        )

    with op.batch_alter_table("comments", schema=None) as batch_op:
        batch_op.alter_column(
            "created_at",
            existing_type=postgresql.TIMESTAMP(),
            type_=sa.DateTime(timezone=True),
            existing_nullable=False,
            postgresql_using="created_at AT TIME ZONE 'UTC'",
        )

    with op.batch_alter_table("communities", schema=None) as batch_op:
        batch_op.alter_column(
            "created_at",
            existing_type=postgresql.TIMESTAMP(),
            type_=sa.DateTime(timezone=True),
            existing_nullable=False,
            postgresql_using="created_at AT TIME ZONE 'UTC'",
        )

    with op.batch_alter_table("hidden_posts", schema=None) as batch_op:
        batch_op.alter_column(
            "hidden_at",
            existing_type=postgresql.TIMESTAMP(),
            type_=sa.DateTime(timezone=True),
            existing_nullable=False,
            postgresql_using="hidden_at AT TIME ZONE 'UTC'",
        )

    with op.batch_alter_table("post_votes", schema=None) as batch_op:
        batch_op.alter_column(
            "voted_at",
            existing_type=postgresql.TIMESTAMP(),
            type_=sa.DateTime(timezone=True),
            existing_nullable=False,
            postgresql_using="voted_at AT TIME ZONE 'UTC'",
        )

    with op.batch_alter_table("posts", schema=None) as batch_op:
        batch_op.alter_column(
            "created_at",
            existing_type=postgresql.TIMESTAMP(),
            type_=sa.DateTime(timezone=True),
            existing_nullable=False,
            postgresql_using="created_at AT TIME ZONE 'UTC'",
        )

    with op.batch_alter_table("saved_posts", schema=None) as batch_op:
        batch_op.alter_column(
            "saved_at",
            existing_type=postgresql.TIMESTAMP(),
            type_=sa.DateTime(timezone=True),
            existing_nullable=False,
            postgresql_using="saved_at AT TIME ZONE 'UTC'",
        )

    with op.batch_alter_table("users", schema=None) as batch_op:
        batch_op.alter_column(
            "created_at",
            existing_type=postgresql.TIMESTAMP(),
            type_=sa.DateTime(timezone=True),
            existing_nullable=False,
            postgresql_using="created_at AT TIME ZONE 'UTC'",
        )

    with op.batch_alter_table("view_history", schema=None) as batch_op:
        batch_op.alter_column(
            "viewed_at",
            existing_type=postgresql.TIMESTAMP(),
            type_=sa.DateTime(timezone=True),
            existing_nullable=False,
            postgresql_using="viewed_at AT TIME ZONE 'UTC'",
        )

    # ### end Alembic commands ###


def downgrade():
    with op.batch_alter_table("view_history", schema=None) as batch_op:
        batch_op.alter_column(
            "viewed_at",
            existing_type=sa.DateTime(timezone=True),
            type_=postgresql.TIMESTAMP(),
            existing_nullable=False,
            postgresql_using="viewed_at AT TIME ZONE 'UTC'",
        )

    with op.batch_alter_table("users", schema=None) as batch_op:
        batch_op.alter_column(
            "created_at",
            existing_type=sa.DateTime(timezone=True),
            type_=postgresql.TIMESTAMP(),
            existing_nullable=False,
            postgresql_using="created_at AT TIME ZONE 'UTC'",
        )

    with op.batch_alter_table("saved_posts", schema=None) as batch_op:
        batch_op.alter_column(
            "saved_at",
            existing_type=sa.DateTime(timezone=True),
            type_=postgresql.TIMESTAMP(),
            existing_nullable=False,
            postgresql_using="saved_at AT TIME ZONE 'UTC'",
        )

    with op.batch_alter_table("posts", schema=None) as batch_op:
        batch_op.alter_column(
            "created_at",
            existing_type=sa.DateTime(timezone=True),
            type_=postgresql.TIMESTAMP(),
            existing_nullable=False,
            postgresql_using="created_at AT TIME ZONE 'UTC'",
        )

    with op.batch_alter_table("post_votes", schema=None) as batch_op:
        batch_op.alter_column(
            "voted_at",
            existing_type=sa.DateTime(timezone=True),
            type_=postgresql.TIMESTAMP(),
            existing_nullable=False,
            postgresql_using="voted_at AT TIME ZONE 'UTC'",
        )

    with op.batch_alter_table("hidden_posts", schema=None) as batch_op:
        batch_op.alter_column(
            "hidden_at",
            existing_type=sa.DateTime(timezone=True),
            type_=postgresql.TIMESTAMP(),
            existing_nullable=False,
            postgresql_using="hidden_at AT TIME ZONE 'UTC'",
        )

    with op.batch_alter_table("communities", schema=None) as batch_op:
        batch_op.alter_column(
            "created_at",
            existing_type=sa.DateTime(timezone=True),
            type_=postgresql.TIMESTAMP(),
            existing_nullable=False,
            postgresql_using="created_at AT TIME ZONE 'UTC'",
        )

    with op.batch_alter_table("comments", schema=None) as batch_op:
        batch_op.alter_column(
            "created_at",
            existing_type=sa.DateTime(timezone=True),
            type_=postgresql.TIMESTAMP(),
            existing_nullable=False,
            postgresql_using="created_at AT TIME ZONE 'UTC'",
        )

    with op.batch_alter_table("comment_votes", schema=None) as batch_op:
        batch_op.alter_column(
            "voted_at",
            existing_type=sa.DateTime(timezone=True),
            type_=postgresql.TIMESTAMP(),
            existing_nullable=False,
            postgresql_using="voted_at AT TIME ZONE 'UTC'",
        )

    # ### end Alembic commands ###
