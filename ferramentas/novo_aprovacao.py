"""Cria a pasta de um link de aprovação a partir do modelo.
Uso: python novo_aprovacao.py <codigo> "<Cliente>" "email1,email2" [logo_cliente.png] [pasta_imagens]
- Copia modelo/ para <APROVACAO_OUT ou Downloads>/<codigo>-aprovacao
- Preenche config.js (cliente, codigo, e-mails, pessoas)
- Logo -> media/logo-cliente.png e media/favicon.png (favicon = logo do cliente)
- Pasta de imagens -> converte para webp (1080 de largura) em media/; copia .mp4
"""
import sys, shutil, re, time
from pathlib import Path

if len(sys.argv) < 4:
    sys.exit(__doc__)
codigo, cliente = sys.argv[1], sys.argv[2]
emails = [e.strip() for e in sys.argv[3].split(",") if e.strip()]
logo = Path(sys.argv[4]) if len(sys.argv) > 4 else None
imgs = Path(sys.argv[5]) if len(sys.argv) > 5 else None

src = Path(__file__).resolve().parent.parent / "modelo"
import os
base = Path(os.environ.get("APROVACAO_OUT") or (Path.home() / "Downloads" if (Path.home() / "Downloads").exists() else Path.cwd()))
dst = base / f"{codigo}-aprovacao"
if dst.exists():
    sys.exit(f"Já existe: {dst}. Nunca reutilizar a pasta de outro cliente; escolha outro código.")
shutil.copytree(src, dst)


def nome(e):
    return e.split("@")[0].replace(".", " ").title()


pessoas = ",\n".join(f"    {{ nome: '{nome(e)}', email: '{e}' }}" for e in emails)
cfg = (dst / "config.js").read_text(encoding="utf-8")
cfg = cfg.replace("[CLIENTE]", cliente).replace("[codigo-em-minusculas]", codigo)
cfg = cfg.replace("v0000a", "v" + time.strftime("%m%d") + "a")
cfg = re.sub(r"emails: \[.*?\],", lambda m: "emails: [" + ", ".join(f"'{e}'" for e in emails) + "],", cfg, count=1)
cfg = re.sub(r"pessoas: \[.*?\n  \],", lambda m: "pessoas: [\n" + pessoas + ",\n  ],", cfg, count=1, flags=re.S)
(dst / "config.js").write_text(cfg, encoding="utf-8")

media = dst / "media"
if logo and logo.exists():
    from PIL import Image
    if logo.suffix.lower() == ".svg":
        shutil.copy(logo, media / "logo-cliente.svg")
        print("AVISO: logo SVG copiado; converta para PNG e salve como logo-cliente.png e favicon.png")
    else:
        im = Image.open(logo).convert("RGBA")
        im.thumbnail((512, 512))
        im.save(media / "logo-cliente.png")
        fav = Image.new("RGBA", (256, 256), (0, 0, 0, 0))
        f = im.copy()
        f.thumbnail((256, 256))
        fav.paste(f, ((256 - f.width) // 2, (256 - f.height) // 2), f)
        fav.save(media / "favicon.png")
if imgs and imgs.exists():
    from PIL import Image
    for p in sorted(imgs.iterdir()):
        stem = p.stem.lower().replace(" ", "-")
        if p.suffix.lower() in {".png", ".jpg", ".jpeg", ".webp"}:
            im = Image.open(p).convert("RGB")
            if im.width > 1080:
                im = im.resize((1080, round(im.height * 1080 / im.width)))
            im.save(media / (stem + ".webp"), quality=88)
        elif p.suffix.lower() == ".mp4":
            shutil.copy(p, media / (stem + ".mp4"))
print(dst)
