import json
import re


INPUT_FILE = "../data/papers_text.json"
OUTPUT_FILE = "../data/questions.json"


def load_text():

    with open(INPUT_FILE, "r", encoding="utf-8") as f:
        return json.load(f)



def extract_questions(text):

    questions = []

    # Pattern for GATE style questions
    pattern = re.compile(
        r"(Q\.\s*\d+|Question\s*\d+|\d+\.)\s*(.*?)\s*\(A\)(.*?)\(B\)(.*?)\(C\)(.*?)\(D\)(.*?)(?=Q\.|\Z)",
        re.S
    )


    matches = pattern.findall(text)


    for m in matches:

        question = m[1].strip()

        options = [
            m[2].strip(),
            m[3].strip(),
            m[4].strip(),
            m[5].strip()
        ]


        questions.append({
            "question": question,
            "options": options
        })


    return questions



def main():

    data = load_text()

    all_questions = []


    for file, text in data.items():

        print("Processing:", file)

        qs = extract_questions(text)

        print("Found:", len(qs))

        all_questions.extend(qs)


    with open(OUTPUT_FILE, "w", encoding="utf-8") as f:

        json.dump(all_questions, f, indent=2)


    print("\nSaved to:", OUTPUT_FILE)
    print("Total Questions:", len(all_questions))



if __name__ == "__main__":
    main()
