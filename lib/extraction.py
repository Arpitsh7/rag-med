import fitz

def extract_pdf(file_path):
    doc = fitz.open(file_path)
    structured_data = []

    for page_num, page in enumerate(doc):
        blocks = page.get_text("blocks")

        # sort top → bottom, left → right
        blocks = sorted(blocks, key=lambda b: (b[1], b[0]))

        for b in blocks:
            text = b[4].replace("\n", " ").strip()

            if len(text) < 5:
                continue

            structured_data.append({
                "text": text,
                "page": page_num + 1,
                "y": b[1]
            })

    return structured_data
