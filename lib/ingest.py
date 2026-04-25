import json
from extraction import extract_pdf
from structure import block_struct
from cleaning import clean_blocks
from chunking import create_semantic_chunks

def ingest_pdf(file_path):
    blocks=extract_pdf(file_path)
    cleaned=clean_blocks(blocks)
    structured=block_struct(cleaned)
    chunks=create_semantic_chunks(structured)
    return chunks

if _name_= "_main_":
    file_path="ML.pdf"
    chunks=ingest_pdf(file_path)
    with open("chunks.json","w",encoding="utf-8") as f:
        json.dump(chunks , f ,indent=2)
    print(f"Saved {len(chunks)} chnunks")
