from cryptography import x509
from cryptography.hazmat.primitives import serialization
from cryptography.hazmat.backends import default_backend
import sys


def load_certificate(cert_path):
    """Load an X.509 certificate (PEM or DER)."""
    with open(cert_path, "rb") as f:
        data = f.read()

    try:
        # Try PEM first
        cert = x509.load_pem_x509_certificate(data, backend=default_backend())
    except ValueError:
        # Fall back to DER
        cert = x509.load_der_x509_certificate(data, backend=default_backend())

    return cert.public_key()


def load_public_key(pubkey_path):
    """Load a PEM-encoded public key."""
    with open(pubkey_path, "rb") as f:
        data = f.read()

    try:
        pubkey = serialization.load_pem_public_key(data, backend=default_backend())
    except ValueError:
        pubkey = serialization.load_der_public_key(data, backend=default_backend())

    return pubkey


def compare_rsa_keys(cert_key, pubkey):
    """Compare two RSA public keys by modulus and exponent."""
    from cryptography.hazmat.primitives.asymmetric import rsa

    if not isinstance(cert_key, rsa.RSAPublicKey) or not isinstance(pubkey, rsa.RSAPublicKey):
        print("❌ One or both keys are not RSA keys.")
        return False

    cert_numbers = cert_key.public_numbers()
    pub_numbers = pubkey.public_numbers()

    return (cert_numbers.n == pub_numbers.n) and (cert_numbers.e == pub_numbers.e)


def main():
    if len(sys.argv) != 3:
        print("Usage: python check_rsa_key_match.py <certificate.pem> <public_key.pem>")
        sys.exit(1)

    cert_path, pubkey_path = sys.argv[1], sys.argv[2]

    cert_key = load_certificate(cert_path)
    pubkey = load_public_key(pubkey_path)

    if compare_rsa_keys(cert_key, pubkey):
        print("✅ The RSA public key in the certificate matches the provided public key.")
    else:
        print("❌ The keys do NOT match.")


if __name__ == "__main__":
    main()
