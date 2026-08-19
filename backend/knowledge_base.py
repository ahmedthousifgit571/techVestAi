import os
from pathlib import Path
import chromadb
from chromadb.utils import embedding_functions

DOCUMENTS_DIR = Path(__file__).parent / "documents"
CHROMA_DB_DIR = Path(__file__).parent / "chroma_db"
COLLECTION_NAME = "indian_tech_finance"

def get_chroma_collection():
    """
    Initializes a persistent ChromaDB client and collection.
    Uses ChromaDB's default local ONNX embedding model (all-MiniLM-L6-v2).
    """
    client = chromadb.PersistentClient(path=str(CHROMA_DB_DIR))
    # Default ONNX embedding function (runs 100% locally on CPU)
    embed_fn = embedding_functions.DefaultEmbeddingFunction()
    return client.get_or_create_collection(
        name=COLLECTION_NAME,
        embedding_function=embed_fn
    )

def chunk_markdown_file(file_path: Path):
    """
    Splits a Markdown file into logical section chunks based on '## ' headers.
    """
    with open(file_path, "r", encoding="utf-8") as f:
        content = f.read()

    # Split by section headers (## )
    sections = content.split("\n## ")
    chunks = []
    
    doc_title = file_path.stem
    for idx, section in enumerate(sections):
        if not section.strip():
            continue
        header_prefix = "" if idx == 0 else "## "
        chunk_text = f"Document: {doc_title}\n{header_prefix}{section.strip()}"
        chunks.append({
            "id": f"{doc_title}_chunk_{idx}",
            "text": chunk_text,
            "metadata": {"source": doc_title, "chunk_id": idx}
        })
    return chunks

def build_knowledge_base():
    """
    Indexes all .md files from backend/documents into the ChromaDB collection.
    """
    collection = get_chroma_collection()
    
    md_files = list(DOCUMENTS_DIR.glob("*.md"))
    if not md_files:
        print(f"⚠️ No markdown files found in {DOCUMENTS_DIR}")
        return

    print(f"📚 Indexing {len(md_files)} markdown files into ChromaDB...")
    
    all_ids = []
    all_documents = []
    all_metadatas = []

    for md_file in md_files:
        chunks = chunk_markdown_file(md_file)
        for chunk in chunks:
            all_ids.append(chunk["id"])
            all_documents.append(chunk["text"])
            all_metadatas.append(chunk["metadata"])

    # Upsert chunks into ChromaDB
    collection.upsert(
        ids=all_ids,
        documents=all_documents,
        metadatas=all_metadatas
    )
    print(f"✅ Successfully indexed {len(all_ids)} document chunks into ChromaDB at {CHROMA_DB_DIR}")

def search_knowledge_base(query: str, top_k: int = 2) -> str:
    """
    Tool function used by the Educator Agent to query the ChromaDB RAG knowledge base.
    Returns concise summaries of top matching text chunks to stay within Groq TPM limits.
    """
    collection = get_chroma_collection()
    results = collection.query(
        query_texts=[query],
        n_results=top_k
    )
    
    documents = results.get("documents", [[]])[0]
    if not documents:
        return "No relevant tax or investment documents found in knowledge base."
    
    # Truncate each chunk to max 400 chars to fit within Groq 6000 TPM free tier limit
    truncated_chunks = [doc[:400] + ("..." if len(doc) > 400 else "") for doc in documents]
    formatted_results = "\n\n---\n\n".join(truncated_chunks)
    return f"Retrieved Context for '{query}':\n\n{formatted_results}"

if __name__ == "__main__":
    print("🚀 Initializing Knowledge Base Indexing...")
    build_knowledge_base()
    
    # Test Query
    print("\n🔍 Testing Search Query: 'RSU taxation at vest in India'")
    test_result = search_knowledge_base("RSU taxation at vest in India", top_k=2)
    print("\nSearch Result Preview:\n", test_result[:400], "...\n")
