import fitz
from docx import Document
import re


def extract_text_from_pdf(file_path):
    text = ""

    pdf = fitz.open(file_path)

    for page in pdf:
        text += page.get_text()

    pdf.close()

    return text


def extract_text_from_docx(file_path):
    document = Document(file_path)

    text = ""

    for paragraph in document.paragraphs:
        text += paragraph.text + "\n"

    return text


def clean_resume_text(text):
    # Replace unusual characters with a space
    text = re.sub(r"[^\x00-\x7F]+", " ", text)

    # Remove multiple spaces
    text = re.sub(r"[ \t]+", " ", text)

    # Remove excessive blank lines
    text = re.sub(r"\n\s*\n+", "\n\n", text)

    return text.strip()


def extract_resume_text(file_path):
    if file_path.lower().endswith(".pdf"):
        text = extract_text_from_pdf(file_path)

    elif file_path.lower().endswith(".docx"):
        text = extract_text_from_docx(file_path)

    else:
        return ""

    return clean_resume_text(text)