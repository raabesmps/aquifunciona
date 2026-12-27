"""Desfaz as injeções de borda no HTML servido e confere se sobra o HTML do ZIP.

Uso: python conferir-borda.py <index.html do ZIP> <index.html servido>
"""
import re
import sys


def decode(hexa: bytes) -> bytes:
    raw = bytes.fromhex(hexa.decode())
    return bytes(b ^ raw[0] for b in raw[1:])


STEPS = [
    ("link de e-mail ofuscado", rb"/cdn-cgi/l/email-protection#([0-9a-f]+)",
     lambda m: b"mailto:" + decode(m[1])),
    ("texto de e-mail ofuscado",
     rb'<span class="__cf_email__" data-cfemail="([0-9a-f]+)">\[email&#160;protected\]</span>',
     lambda m: decode(m[1])),
    ("script email-decode",
     rb'<script data-cfasync="false" src="/cdn-cgi/scripts/[^"]+/email-decode\.min\.js"></script>', b""),
    ("desafio JavaScript do Cloudflare", rb"<script>\(function\(\)\{function c\(\).*?</script>", b""),
    ("HUD do Netlify", rb'<script async src="/\.netlify/scripts/hud[^>]*></script>', b""),
]


def squash(data: bytes) -> bytes:
    return re.sub(rb"\s+", b" ", data).strip()


def main() -> int:
    with open(sys.argv[1], "rb") as f:
        original = f.read()
    with open(sys.argv[2], "rb") as f:
        served = f.read()
    print(f"ZIP {len(original)} | servido {len(served)} | diferença {len(served) - len(original)}")
    for name, pattern, repl in STEPS:
        before = len(served)
        served, count = re.subn(pattern, repl, served, flags=re.S)
        print(f"{name}: {count} ocorrência(s), {before - len(served):+d} bytes")
    print(f"resíduo depois de reverter: {len(served) - len(original)} bytes")
    same = squash(served) == squash(original)
    print("iguais a menos de espaços:", "sim" if same else "NÃO")
    return 0 if same else 1


if __name__ == "__main__":
    sys.exit(main())
