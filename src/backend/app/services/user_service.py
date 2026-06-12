def update_theme(
    db,
    user,
    theme,
):
    user.theme = theme

    db.commit()

    db.refresh(user)

    return user