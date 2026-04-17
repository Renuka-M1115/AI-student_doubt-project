from sentence_transformers import SentenceTransformer
import faiss
import numpy as np

model = SentenceTransformer("all-MiniLM-L6-v2")

dimension = 384
index = faiss.IndexFlatL2(dimension)

questions = []
answers = []

def add_to_ai_memory(question, answer):
    vector = model.encode([question])

    index.add(np.array(vector).astype("float32"))

    questions.append(question)
    answers.append(answer)


def find_similar(question):
    if len(questions) == 0:
        return None

    query_vector = model.encode([question]).astype("float32")

    D, I = index.search(query_vector, 1)

    if D[0][0] < 0.5:
        return answers[I[0][0]]

    return None