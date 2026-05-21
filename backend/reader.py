import pdfplumber
import os
import json


# Paths
PAPERS_FOLDER = "../papers"
OUTPUT_FILE = "../data/papers_text.json"


def read_all_papers():

    all_text = {}

    # List all files
    try:
        files = os.listdir(PAPERS_FOLDER)
    except Exception as e:
        print("❌ Cannot read papers folder:", e)
        return all_text


    for file in files:

        # Only PDFs
        if not file.lower().endswith(".pdf"):
            continue


        file_path = os.path.join(PAPERS_FOLDER, file)

        print("\n📄 Reading:", file)

        text = ""


        try:
            # Open PDF
            pdf = pdfplumber.open(file_path)

            # Read each page
            for page in pdf.pages:

                page_text = page.extract_text()

                if page_text:
                    text += page_text + " "


            pdf.close()


            # Check if meaningful text exists
            if len(text.strip()) > 100:

                all_text[file] = text
                print("✅ Success:", file)

            else:
                print("⚠️ Very little text found:", file)


        except BaseException as e:

            print("❌ Skipped:", file)
            print("   Reason:", e)

            continue


    return all_text



def save_to_json(data):

    # Create data folder if not exists
    os.makedirs("../data", exist_ok=True)

    try:
        with open(OUTPUT_FILE, "w", encoding="utf-8") as f:

            json.dump(data, f, indent=2)

        print("\n💾 Saved to:", OUTPUT_FILE)

    except Exception as e:

        print("❌ Failed to save JSON:", e)



if __name__ == "__main__":

    print("\n🚀 Starting GATE PDF Reader...\n")

    papers_data = read_all_papers()

    if len(papers_data) == 0:

        print("\n⚠️ No valid PDFs processed.")

    else:

        save_to_json(papers_data)

        print("\n🎯 Total files processed:", len(papers_data))

    print("\n✅ Done.\n")
