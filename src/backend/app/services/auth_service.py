import random

from app.core.otp_store import otp_store


def generate_otp(phone_number: str):

    otp = str(
        random.randint(
            100000,
            999999,
        )
    )

    otp_store[phone_number] = otp

    print(
        f"OTP for {phone_number}: {otp}"
    )

    return otp