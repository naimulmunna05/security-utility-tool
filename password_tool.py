import random
import string

def check_strength(password):
    length = len(password)
    has_upper = any(c.isupper() for c in password)
    has_lower = any(c.islower() for c in password)
    has_digit = any(c.isdigit() for c in password)
    has_special = any(c in string.punctuation for c in password)
    
    score = sum([has_upper, has_lower, has_digit, has_special])
    
    if length >= 8 and score >= 3:
        return "Strong"
    elif length >= 6 and score >= 2:
        return "Moderate"
    else:
        return "Weak"

def generate_password(length=10):
    characters = string.ascii_letters + string.digits + string.punctuation
    password = "".join(random.choice(characters) for _ in range(length))
    return password

if __name__ == "__main__":
    print("--- Security Utility Tool ---")
    new_pass = generate_password(12)
    print(f"Generated Password: {new_pass}")
    strength = check_strength(new_pass)
    print(f"Password Strength: {strength}")
