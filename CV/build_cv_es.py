"""Generate Spanish CV PDF matching the English two-column layout."""
from __future__ import annotations

from pathlib import Path

from reportlab.lib.colors import Color, black, white
from reportlab.lib.enums import TA_CENTER, TA_JUSTIFY, TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    BaseDocTemplate,
    Frame,
    FrameBreak,
    KeepTogether,
    ListFlowable,
    ListItem,
    PageTemplate,
    Paragraph,
    Spacer,
    HRFlowable,
)

OUT = Path(__file__).resolve().parent / "Raul_Acuna_CV_ES.pdf"

pdfmetrics.registerFont(TTFont("Calibri", r"C:\Windows\Fonts\calibri.ttf"))
pdfmetrics.registerFont(TTFont("Calibri-Bold", r"C:\Windows\Fonts\calibrib.ttf"))
pdfmetrics.registerFont(TTFont("Calibri-Italic", r"C:\Windows\Fonts\calibrii.ttf"))
pdfmetrics.registerFont(TTFont("Calibri-BoldItalic", r"C:\Windows\Fonts\calibriz.ttf"))

GRAY = Color(0.35, 0.35, 0.35)
TEAL = Color(70 / 255, 120 / 255, 134 / 255)
PAGE_W, PAGE_H = A4

# Margins matching original (~85pt left, etc.)
LEFT_MARGIN = 85.1
RIGHT_MARGIN = 55.0
TOP_MARGIN = 55.0
BOTTOM_MARGIN = 40.0
GUTTER = 22.0
SIDEBAR_W = 148.0


def styles():
    return {
        "name": ParagraphStyle(
            "name",
            fontName="Calibri",
            fontSize=28,
            leading=32,
            alignment=TA_CENTER,
            textColor=black,
            spaceAfter=18,
        ),
        "h_sidebar": ParagraphStyle(
            "h_sidebar",
            fontName="Calibri",
            fontSize=18,
            leading=22,
            textColor=black,
            spaceBefore=10,
            spaceAfter=2,
        ),
        "h_main": ParagraphStyle(
            "h_main",
            fontName="Calibri-Bold",
            fontSize=18,
            leading=22,
            alignment=TA_CENTER,
            textColor=black,
            spaceBefore=0,
            spaceAfter=2,
        ),
        "body": ParagraphStyle(
            "body",
            fontName="Calibri",
            fontSize=9,
            leading=11.5,
            alignment=TA_LEFT,
            textColor=black,
            spaceAfter=2,
        ),
        "body_just": ParagraphStyle(
            "body_just",
            fontName="Calibri",
            fontSize=9,
            leading=11.5,
            alignment=TA_JUSTIFY,
            textColor=black,
            spaceAfter=2,
        ),
        "contact": ParagraphStyle(
            "contact",
            fontName="Calibri",
            fontSize=9,
            leading=14,
            textColor=black,
            spaceAfter=4,
        ),
        "job": ParagraphStyle(
            "job",
            fontName="Calibri-Bold",
            fontSize=9,
            leading=11.5,
            textColor=black,
            spaceBefore=6,
            spaceAfter=1,
        ),
        "meta": ParagraphStyle(
            "meta",
            fontName="Calibri-Italic",
            fontSize=9,
            leading=11.5,
            textColor=GRAY,
            spaceAfter=4,
        ),
        "bullet": ParagraphStyle(
            "bullet",
            fontName="Calibri",
            fontSize=9,
            leading=11.5,
            textColor=black,
            spaceAfter=1,
        ),
        "interest_lead": ParagraphStyle(
            "interest_lead",
            fontName="Calibri-Italic",
            fontSize=9,
            leading=11.5,
            textColor=black,
            spaceAfter=0,
        ),
        "interest_rest": ParagraphStyle(
            "interest_rest",
            fontName="Calibri",
            fontSize=9,
            leading=11.5,
            textColor=black,
            spaceAfter=8,
        ),
        "extra": ParagraphStyle(
            "extra",
            fontName="Calibri",
            fontSize=9,
            leading=11.5,
            textColor=black,
            spaceBefore=2,
            spaceAfter=8,
        ),
    }


def hr(width=None):
    return HRFlowable(
        width=width or "100%",
        thickness=0.7,
        color=black,
        spaceBefore=0,
        spaceAfter=6,
        hAlign="LEFT",
    )


def section_header(text: str, st, *, main=False):
    style = st["h_main"] if main else st["h_sidebar"]
    return KeepTogether([Paragraph(text, style), hr("40%" if not main else "35%")])


def job_block(title: str, meta: str, bullets: list[str], st, extra: str | None = None):
    items = [
        Paragraph(title, st["job"]),
        hr("55%"),
        Paragraph(meta, st["meta"]),
        bullet_list(bullets, st),
    ]
    if extra:
        items.append(Paragraph(extra, st["extra"]))
    else:
        items.append(Spacer(1, 4))
    return KeepTogether(items)


def bullet_list(items: list[str], st):
    return ListFlowable(
        [ListItem(Paragraph(t, st["bullet"]), leftIndent=12, bulletColor=black) for t in items],
        bulletType="bullet",
        start="•",
        leftIndent=14,
        bulletFontName="Calibri",
        bulletFontSize=9,
        spaceBefore=0,
        spaceAfter=2,
    )


def build():
    st = styles()

    doc = BaseDocTemplate(
        str(OUT),
        pagesize=A4,
        leftMargin=LEFT_MARGIN,
        rightMargin=RIGHT_MARGIN,
        topMargin=TOP_MARGIN,
        bottomMargin=BOTTOM_MARGIN,
        title="CV Raúl Acuña Ruiz (ES)",
        author="Raúl Acuña Ruiz",
    )

    # Page 1: two columns under the name
    # Name sits in a top frame spanning full width
    name_h = 50
    content_top = PAGE_H - TOP_MARGIN - name_h
    content_h = content_top - BOTTOM_MARGIN

    frame_name = Frame(
        LEFT_MARGIN,
        content_top,
        PAGE_W - LEFT_MARGIN - RIGHT_MARGIN,
        name_h,
        id="name",
        showBoundary=0,
        leftPadding=0,
        rightPadding=0,
        topPadding=0,
        bottomPadding=0,
    )
    frame_left = Frame(
        LEFT_MARGIN,
        BOTTOM_MARGIN,
        SIDEBAR_W,
        content_h,
        id="left",
        showBoundary=0,
        leftPadding=0,
        rightPadding=4,
        topPadding=0,
        bottomPadding=0,
    )
    frame_right = Frame(
        LEFT_MARGIN + SIDEBAR_W + GUTTER,
        BOTTOM_MARGIN,
        PAGE_W - LEFT_MARGIN - RIGHT_MARGIN - SIDEBAR_W - GUTTER,
        content_h,
        id="right",
        showBoundary=0,
        leftPadding=0,
        rightPadding=0,
        topPadding=0,
        bottomPadding=0,
    )
    frame_full = Frame(
        LEFT_MARGIN,
        BOTTOM_MARGIN,
        PAGE_W - LEFT_MARGIN - RIGHT_MARGIN,
        PAGE_H - TOP_MARGIN - BOTTOM_MARGIN,
        id="full",
        showBoundary=0,
        leftPadding=0,
        rightPadding=0,
        topPadding=0,
        bottomPadding=0,
    )

    doc.addPageTemplates(
        [
            PageTemplate(id="page1", frames=[frame_name, frame_left, frame_right]),
            PageTemplate(id="rest", frames=[frame_full]),
        ]
    )

    story = []

    # --- Name ---
    story.append(Paragraph("Raúl Acuña Ruiz", st["name"]))
    story.append(FrameBreak())

    # --- Left sidebar ---
    story.append(section_header("Sobre mí", st))
    story.append(
        Paragraph(
            "Científico marino motivado y con formación académica, interesado en una "
            "investigación doctoral en ciencias pesqueras. Cuento con una sólida base en "
            "ecología y análisis de datos, y con experiencia investigadora en especies "
            "pelágicas y en los efectos de la variabilidad ambiental sobre los rasgos "
            "biológicos. Soy un investigador responsable y proactivo, con ganas de seguir "
            "desarrollando mis competencias y de contribuir a la investigación pesquera "
            "sostenible en el Atlántico Norte y la Macaronesia.",
            st["body"],
        )
    )
    story.append(Spacer(1, 8))

    story.append(section_header("Datos personales", st))
    story.append(Paragraph("+34 698 136 423", st["contact"]))
    story.append(Paragraph(f'<font color="#467886">Acrzrl38@gmail.com</font>', st["contact"]))
    story.append(Paragraph("www.linkedin.com/in/raulruiz29", st["contact"]))
    story.append(Paragraph("Pontevedra / Galicia", st["contact"]))
    story.append(Spacer(1, 6))

    story.append(section_header("Idiomas", st))
    for lang in [
        "Castellano / Gallego — Nativo",
        "Inglés — B2 técnico",
        "Francés — Comunicación básica",
        "Portugués — Comunicación básica",
    ]:
        story.append(Paragraph(lang, st["contact"]))
    story.append(Spacer(1, 6))

    story.append(section_header("Intereses", st))
    interests = [
        (
            "Actividades subacuáticas como el buceo",
            "y el snorkel, con un marcado interés en observar y documentar la biodiversidad marina.",
        ),
        (
            "Entrenamiento estructurado de la",
            "condición física y mental, en particular CrossFit y carrera de resistencia.",
        ),
        (
            "Senderismo en entornos montañosos y",
            "naturales, incluidos los Picos de Europa, que favorece la resiliencia y la conciencia ambiental.",
        ),
        (
            "Viajes y exploración cultural, con un",
            "vivo interés por perspectivas y formas de pensar diversas.",
        ),
    ]
    for lead, rest in interests:
        story.append(Paragraph(lead, st["interest_lead"]))
        story.append(Paragraph(rest, st["interest_rest"]))

    story.append(FrameBreak())

    # --- Right column: Experience ---
    story.append(section_header("Experiencia", st, main=True))

    experiences = [
        (
            "CSIC-IEO Vigo | Especialista en datos de investigación pesquera",
            "Vigo | Mayo 2025 – Septiembre 2025",
            [
                "Analicé datos oceanográficos de las campañas PELACUS (1992–2024).",
                "Evalué el impacto de la temperatura superficial del mar (SST) sobre los stocks de caballa (<i>Scomber scombrus</i>).",
                "Desarrollé flujos de trabajo en R y Python aplicando regresiones Lasso/Ridge y análisis multivariante.",
                "Optimicé modelos ecológicos para la gestión pesquera, asegurando la reproducibilidad de los datos para informes oficiales.",
            ],
        ),
        (
            "Foro de Cogobernanza de las Islas Canarias | Relator",
            "Las Palmas de Gran Canaria | Octubre 2024",
            [
                "Participé activamente como relator en un diálogo multisectorial centrado en la gestión sostenible de los recursos marinos y costeros.",
                "Sinteticé los debates y elaboré informes para apoyar la toma de decisiones colaborativa entre pescadores, científicos, gestores y otros agentes clave.",
                "Contribuí a promover la gobernanza integrada y el intercambio de conocimiento entre sectores.",
            ],
        ),
        (
            "IX Simposio Internacional de Ciencias Marinas (ISMS 2024) | Presentación de póster",
            "Valencia | Julio 2024",
            [
                "Presenté un póster científico sobre «Cómo la anchura de la playa afecta a la pesca», compartiendo los resultados y las conclusiones de mi investigación.",
                "Participé como autor y ponente en uno de los principales encuentros europeos de ciencias marinas, favoreciendo el intercambio de conocimiento con investigadores y profesionales.",
                "Reforcé la divulgación científica y el contacto internacional mediante la interacción directa con la comunidad investigadora marina.",
            ],
        ),
        (
            "Snorkel Cíes | Gestión de grupos y seguridad. Experiencia en liderazgo de equipos y divulgación científica.",
            "Islas Cíes | Julio 2022 – Septiembre 2022",
            [
                "Liderazgo de grupos en entornos dinámicos, aplicando protocolos de seguridad y rescate, con atención a la divulgación científica y la fidelización.",
                "Ponente y divulgador científico, transmitiendo la importancia de los ecosistemas costeros e intermareales de las islas atlánticas.",
                "Formación en los principios fundamentales del snorkel.",
            ],
        ),
    ]
    for title, meta, bullets in experiences:
        story.append(job_block(title, meta, bullets, st))

    # --- Page 2+: Education & Certifications (full width) ---
    from reportlab.platypus import NextPageTemplate, PageBreak

    story.append(NextPageTemplate("rest"))
    story.append(PageBreak())

    story.append(section_header("Formación", st, main=True))
    story.append(Spacer(1, 6))

    education = [
        (
            "Máster en Ciencia de Datos y Analítica de Negocio | Indra / UCAV",
            "En línea | Septiembre 2025 – Actualidad",
            [
                "Adquirí experiencia práctica en análisis estadístico, visualización de datos y modelado predictivo con R y Python.",
                "Desarrollé competencia en SQL, Power BI y Microsoft Office Suite para la gestión de datos, la elaboración de informes y el análisis de negocio.",
            ],
            None,
        ),
        (
            "Máster en Gestión Sostenible de Recursos Pesqueros",
            "Universidad de Las Palmas de Gran Canaria | Septiembre 2024 – Julio 2025 | Nota 9,4/10",
            [
                "Formación centrada en las ciencias pesqueras: recogida y tratamiento de datos biológicos y ambientales en laboratorio y en campo, asegurando la calidad de los datos y el rigor metodológico.",
                "Apliqué R al análisis estadístico, el contraste de hipótesis y el modelado biológico, reforzando el razonamiento cuantitativo y los flujos de trabajo reproducibles.",
                "Realicé limpieza, visualización e interpretación de datos para sustentar conclusiones basadas en la evidencia en estudios de pesquerías y ecología marina.",
                "Desarrollé competencias sólidas de redacción y presentación científica al comunicar resultados a públicos académicos y no académicos.",
                "Demostré colaboración y sensibilidad hacia los distintos agentes, trabajando con investigadores, profesionales del sector pesquero y socios institucionales.",
                "Elaboré planes de acción para áreas marinas protegidas, con especial énfasis en la difusión de los resultados.",
                "Nota: 9,4/10",
            ],
            "TFM: Influencia de la temperatura en los atributos parentales de la caballa en la península ibérica",
        ),
        (
            "Grado en Ciencias del Mar",
            "Universidad de Vigo | Septiembre 2019 – Septiembre 2024 | Nota 6,2/10",
            [
                "Formación orientada a conectar las distintas disciplinas de las ciencias marinas, como la geología, la química, la física, las matemáticas y la biología.",
                "Reforcé la comunicación interdisciplinar, la colaboración y el diálogo con los agentes implicados, trabajando entre ámbitos científicos y traduciendo conceptos entre disciplinas.",
                "Apliqué pensamiento sistémico, resolución de problemas y análisis crítico a la interpretación de procesos marinos y ambientales complejos.",
                "TFG: Efectos de la variabilidad de la anchura de playa sobre la pesca artesanal y el marisqueo mediante imágenes de satélite y observaciones in situ.",
            ],
            None,
        ),
    ]
    for title, meta, bullets, extra in education:
        story.append(job_block(title, meta, bullets, st, extra=extra))

    story.append(Spacer(1, 10))
    story.append(section_header("Certificaciones", st, main=True))
    story.append(Spacer(1, 6))

    certifications = [
        (
            "Formación en los estándares MSC y ASC — Marine Stewardship Council",
            "Plataforma MSC 2024",
            [
                "Completé el módulo de Cadena de Custodia (CoC) v1.1 del Aquaculture Stewardship Council (ASC) y los cursos de auditorías remotas.",
                "Adquirí una comprensión práctica de los estándares de certificación, los requisitos de trazabilidad y los procedimientos de auditoría en pesquerías y acuicultura sostenibles.",
                "Amplío esta formación con cursos adicionales del MSC centrados en estándares de sostenibilidad y marcos de auditoría.",
            ],
        ),
        (
            "Formación en gestión y restauración de arrecifes de coral",
            "Plataforma Reef Resilience 2024",
            [
                "Completé Restauración de arrecifes de coral (español) — Certificado en Restauración de arrecifes de coral e Introducción a la gestión de arrecifes de coral.",
                "Adquirí conocimientos fundamentales sobre conservación de arrecifes, técnicas de restauración y enfoques de gestión basados en la resiliencia.",
                "Amplío esta formación con cursos adicionales de Reef Resilience centrados en la conservación marina y la resiliencia de los arrecifes.",
            ],
        ),
    ]
    for title, meta, bullets in certifications:
        story.append(job_block(title, meta, bullets, st))

    doc.build(story)
    return OUT


if __name__ == "__main__":
    path = build()
    print(f"Wrote {path}")
