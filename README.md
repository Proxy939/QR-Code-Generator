# 📱 QR Code Generator

> A modern, fast, and beautiful QR Code Generator built with **FastAPI** and **Vanilla JS**.

![QR Code Generator Preview](static/assets/app_preview.png)

## ✨ Features

- **⚡ Blazing Fast**: Powered by FastAPI for high-performance generation.
- **🎨 Modern UI**: Clean, responsive interface designed with CSS3 variables and soft gradients.
- **📏 Adjustable Sizes**: Choose between Small, Medium, and Large QR codes.
- **🖼️ Instant Preview**: See your QR code immediately without page reloads.
- **💾 Easy Download**: Download generated QR codes as PNG files with one click.
- **📱 Mobile Responsive**: Works perfectly on desktop, tablet, and mobile devices.

---

## 🛠️ Tech Stack

- **Backend**: Python 3.9+, FastAPI, Uvicorn, Pillow (PIL), Qrcode
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)

---

## 🚀 Getting Started

Follow these instructions to get the project up and running on your local machine.

### Prerequisites

- Python 3.8 or higher installed.

### Installation

1.  **Clone the repository** (if applicable) or download the source code.

2.  **Create a Virtual Environment**:
    ```bash
    python -m venv venv
    ```

3.  **Activate the Virtual Environment**:
    - **Windows**:
        ```bash
        .\venv\Scripts\activate
        ```
    - **macOS / Linux**:
        ```bash
        source venv/bin/activate
        ```

4.  **Install Dependencies**:
    ```bash
    pip install -r requirements.txt
    ```

### Running the App

1.  **Start the Server**:
    ```bash
    uvicorn main:app --reload
    ```

2.  **Open in Browser**:
    Navigate to [http://127.0.0.1:8000](http://127.0.0.1:8000)

---

## 📂 Project Structure

```text
QR Code Generator/
│
├── main.py                  # 🚀 FastAPI Application Entry Point
├── requirements.txt         # 📦 Python Dependencies
│
├── templates/
│   └── index.html           # 🌐 Main Frontend Template
│
└── static/
    ├── assets/
    │   └── app_preview.png  # 📸 Application Screenshot
    ├── style.css            # 🎨 Styles & Animations
    └── script.js            # ⚡ Frontend Logic
```

## 🔌 API Endpoints

### `POST /generate`

Generates a QR code image based on the provided data.

**Request Body (JSON):**
```json
{
  "data": "https://example.com",
  "size": "medium"
}
```
*   `data`: The text or URL to encode.
*   `size`: Options are `small`, `medium`, `large`.

**Response:**
*   Returns a `image/png` stream of the generated QR code.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
