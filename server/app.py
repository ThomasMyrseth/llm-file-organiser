from flask import Flask, request, jsonify
import os
import requests
import base64

app = Flask(__name__)
GROQ_API_KEY = os.getenv("GROQ_API_KEY")
SYSTEM_PROMPT = """
    You are a calorie estimation assistant. You will be provided with an image and a description.
    You have one task, which is to estimate the number of calories in the image.
    Use the description provided to you to help you with this task.
"""


def upload_file_to_groq(api_key, file_path):

    url = "https://api.groq.com/openai/v1/files"
    headers = {
        "Authorization": f"Bearer {api_key}"
    }
    files = {
        "file": (os.path.basename(file_path), open(file_path, "rb"))
    }
    data = {
        "purpose": "batch"
    }
    response = requests.post(url, headers=headers, files=files, data=data)
    return response.json()


# Helper functions for vision API
def encode_image_to_base64(image_path):
    with open(image_path, "rb") as img_file:
        encoded = base64.b64encode(img_file.read()).decode("utf-8")
    ext = os.path.splitext(image_path)[1].lower().lstrip('.')
    mime = 'jpeg' if ext in ['jpg', 'jpeg'] else ext
    return f"data:image/{mime};base64,{encoded}"

def query_groq_vision(api_key, image_data, question, model='meta-llama/llama-4-scout-17b-16e-instruct'):
    url = "https://api.groq.com/openai/v1/chat/completions"
    headers = {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json"
    }
    payload = {
        "model": model,
        "messages": [
            {
                "role": "system",
                "content": SYSTEM_PROMPT
            },
            {
                "role": "user",
                "content": [
                    {"type": "text", "text": question},
                    {"type": "image_url", "image_url": {"url": image_data}}
                ]
            }
        ]
    }
    response = requests.post(url, headers=headers, json=payload)
    response.raise_for_status()
    data = response.json()
    return data["choices"][0]["message"]["content"]



@app.route("/api/upload-files", methods=["POST"])
def upload_files_route():
    uploaded_files = request.files.getlist("files")
    description = request.form.get("description")

    if not uploaded_files or description:
        return jsonify({"error": "Missing fields"}), 400
    
    upload_dir = "uploads"
    os.makedirs(upload_dir, exist_ok=True)
    

    api_key = GROQ_API_KEY
    for file in uploaded_files:
        filepath = os.path.join(upload_dir, file.filename)
        file.save(filepath)
        # Batch upload
        groq_batch = upload_file_to_groq(api_key, filepath)
        # Vision query
        image_data = encode_image_to_base64(filepath)
        answer_text = query_groq_vision(api_key, image_data, description)
        print(f"Vision answer for {file.filename}:", answer_text)
        

    return jsonify({
        "results": answer_text
    }), 200


if __name__ == "__main__":
    app.run(debug=True, port=8080)