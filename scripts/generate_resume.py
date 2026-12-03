"""Generate the one-page portfolio resume. Requires reportlab."""

from pathlib import Path
import shutil

from reportlab.lib.enums import TA_LEFT
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.platypus import Paragraph


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / 'output/pdf/Bruno_Kemel_CV.pdf'
PUBLIC = ROOT / 'public/assets/Bruno_Kemel_CV.pdf'
FONT_DIR = Path('C:/Windows/Fonts')

# Calibri and the original Carlito have compatible metrics.
for name, filename in [('CV', 'calibri.ttf'), ('CV-Bold', 'calibrib.ttf'), ('CV-Italic', 'calibrii.ttf')]:
    pdfmetrics.registerFont(TTFont(name, str(FONT_DIR / filename)))
pdfmetrics.registerFontFamily('CV', normal='CV', bold='CV-Bold', italic='CV-Italic', boldItalic='CV-Bold')


def generate():
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    document = canvas.Canvas(str(OUTPUT), pagesize=(612, 792), pageCompression=1)
    document.setTitle('Bruno Kemel - Desenvolvedor Back-End e RPA')
    document.setAuthor('Bruno Kemel Corrêa Matos')
    document.setSubject('Currículo profissional - Python, Node.js, APIs e automação')
    left, width, bottom = 78, 456, 78
    y = 714

    def text(content, size=10.2, leading=13.5, font='CV', after=0):
        nonlocal y
        paragraph = Paragraph(content, ParagraphStyle(
            'resume', fontName=font, fontSize=size, leading=leading,
            alignment=TA_LEFT, textColor='#000000', splitLongWords=False,
        ))
        _, height = paragraph.wrap(width, 792)
        if y - height < bottom:
            raise ValueError('Currículo excedeu a área útil de uma página.')
        paragraph.drawOn(document, left, y - height)
        y -= height + after

    def section(title):
        nonlocal y
        y -= 10
        text(title, size=12, leading=15, font='CV-Bold', after=8)

    text('Bruno Kemel Corrêa Matos', size=16, leading=20, font='CV-Bold', after=8)
    text('Desenvolvedor Back-End Júnior | Python | RPA | Node.js | TypeScript | APIs REST', size=9.5, leading=12.2, after=5)
    text('Belém, Pará | (91) 98514-4465 | <link href="mailto:br.kemel@gmail.com">br.kemel@gmail.com</link>', size=9.5, leading=12.2, after=5)
    text('<link href="https://www.linkedin.com/in/bruno-kemel/">LinkedIn: linkedin.com/in/bruno-kemel</link> | '
         '<link href="https://github.com/brunokemel">GitHub: github.com/brunokemel</link> | '
         '<link href="https://devkemel.com.br">devkemel.com.br</link>', size=9.5, leading=12.2)

    section('Objetivo')
    text('Atuar como Desenvolvedor Back-End Júnior ou Desenvolvedor de Automações RPA com Python, '
         'contribuindo no desenvolvimento de APIs REST, integrações e aplicações web.')

    section('Highlights')
    text('Automações com Python e Selenium com redução de até 50% no tempo de processos manuais. '
         'Experiência com APIs e integrações para saúde ocupacional e projetos com Node.js, TypeScript, '
         'bancos relacionais, pagamentos e aplicações Python para desktop.')

    section('Experiência')
    text('Estágio em Desenvolvimento de Software - Digital Point | Fev. 2026 - Atual', font='CV-Italic', after=6)
    text('Desenvolvimento e manutenção de robôs RPA com Python e Selenium para rotinas de saúde ocupacional. '
         'Criação de APIs, integrações e interfaces gráficas para ferramentas internas. '
         'Extração e tratamento de dados, consultas em MySQL e versionamento com Git.')

    section('Projetos relevantes')
    text('<link href="https://github.com/1kmzinhogit/api_1kmzinho"><b>1KMzinho:</b></link> API de inscrições em corridas com '
         'Node.js, TypeScript, Express, Prisma e PostgreSQL; checkout Mercado Pago, lotes, cupons e reembolsos.',
         size=9.5, leading=12.2, after=5)
    text('<link href="https://github.com/brunokemel/agendaDev"><b>agendaDev:</b></link> aplicação offline com Python, Flask e pywebview; '
         'importação de TXT, editor de notas, pesquisa, relatórios e backup com validação de integridade.',
         size=9.5, leading=12.2, after=5)
    text('<link href="https://github.com/brunokemel/api_crud"><b>API de Usuários:</b></link> CRUD com FastAPI, SQLAlchemy, MySQL e Pydantic; '
         'documentação Swagger e infraestrutura JWT. Login e proteção de rotas em desenvolvimento.',
         size=9.5, leading=12.2)

    section('Educação')
    text('Análise e Desenvolvimento de Sistemas - Estácio | Ago. 2025 - Fev. 2028', size=9.5, leading=12.2, after=5)
    text('Full Stack e Python - EBAC, Escola Britânica de Artes Criativas e Tecnologia', size=9.5, leading=12.2, after=5)
    text('Linguagem de Programação Python - Fundação Bradesco | Set. 2025', size=9.5, leading=12.2)

    section('Skillset')
    for content in [
        '<b>Back-end:</b> Python, FastAPI, Flask, Node.js, Express, Fastify, TypeScript, APIs REST',
        '<b>Front-end:</b> React, Next.js, Vue.js, Vite',
        '<b>Dados:</b> PostgreSQL, MySQL, Supabase, Prisma, SQLAlchemy, Drizzle',
        '<b>Automação e desktop:</b> Selenium, RPA, PySide6, pywebview, PyInstaller',
        '<b>Ferramentas e testes:</b> Git, GitHub, Linux, Docker, Postman, Pytest, Vitest',
    ]:
        text(content, size=9.5, leading=12.2, after=5)

    document.showPage()
    document.save()
    shutil.copyfile(OUTPUT, PUBLIC)
    print(f'PDF gerado e integrado ao portfólio. Margem inferior: {y + 5:.1f} pt.')


if __name__ == '__main__':
    generate()
