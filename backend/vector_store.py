from sentence_transformers import SentenceTransformer
import faiss
import numpy as np

model = SentenceTransformer('all-MiniLM-L6-v2')

dimension = 384
index = faiss.IndexFlatL2(dimension)

questions = []
answers = []

def add_to_index(question, answer):
    vector = model.encode([question])
    index.add(np.array(vector))
    questions.append(question)
    answers.append(answer)


def find_similar(question):
    if len(questions) == 0:
        return None

    vector = model.encode([question])
    D, I = index.search(np.array(vector), k=1)

    if D[0][0] < 0.8:  # threshold
        return answers[I[0][0]]

    return None