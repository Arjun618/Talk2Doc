
import sys
import os
print("Starting granular debug...", flush=True)

try:
    print("Importing openai...", flush=True)
    import openai
    print("OpenAI imported", flush=True)

    print("Importing vector_store...", flush=True)
    from vector_store import VectorStore
    print("VectorStore imported", flush=True)

    print("Importing opentelemetry...", flush=True)
    from opentelemetry import trace
    print("OpenTelemetry trace imported", flush=True)

    print("Importing google.generativeai...", flush=True)
    import google.generativeai as genai
    print("Google GenAI imported", flush=True)

    print("Importing sentence_transformers...", flush=True)
    from sentence_transformers import CrossEncoder
    print("Sentence Transformers imported", flush=True)

    print("All specific imports successful", flush=True)

except Exception as e:
    print(f"Error during imports: {e}", flush=True)
