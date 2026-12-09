from app.core.security import hash_password
from app.database.session import SessionLocal
from app.modules.users.infrastructure.models import User


def main():

    db = SessionLocal()

    try:

        existing_user = (
            db.query(User)
            .filter(
                User.email == "admin@helpdesk.local"
            )
            .first()
        )

        if existing_user:
            print("Admin already exists")
            return

        admin = User(
            first_name="System",
            last_name="Administrator",
            email="admin@helpdesk.local",
            password_hash=hash_password(
                "Admin123456"
            ),
            active=True
        )

        db.add(admin)

        db.commit()

        print("Admin created successfully")

    finally:
        db.close()


if __name__ == "__main__":
    main()