# Hmong Language Sentence Verification Tool

A simple web application for managing and verifying Hmong sentences with their Thai translations. This tool allows users to add new sentence pairs, and then review, edit, verify, or delete them. The application is built with a minimalist user interface and a Node.js Express backend for data persistence.

## 🌟 Features

* **Add New Sentences:** Easily input Hmong sentences and their corresponding Thai translations.
* **Sentence Listing:** View a clear list of all sentences that require verification.
* **Verification System:** Mark sentences as "verified" once their accuracy is confirmed. Verified sentences are then hidden from the main verification list.
* **Edit Functionality:** Modify existing Hmong or Thai sentences if corrections are needed.
* **Delete Sentences:** Remove sentence pairs from the system.
* **Data Persistence:** All added, updated, and deleted sentences are saved to a `data.json` file on the server, ensuring data is not lost when the server restarts.
* **Separate Interfaces:** Dedicated pages for adding new sentences and for reviewing/verifying existing ones, improving user flow.

## 🚀 Tech Stack

* **Frontend:**
    * HTML5
    * CSS3 (Modern styling with CSS Variables)
    * JavaScript (ES6+)
* **Backend:**
    * Node.js
    * Express.js (for building the RESTful API)
    * `body-parser` (for parsing incoming request bodies)
    * `fs` (Node.js built-in module for file system operations, used for data persistence)

## 🛠️ Prerequisites

Before you begin, ensure you have the following installed:

* **Node.js:** (LTS version recommended) You can download it from [nodejs.org](https://nodejs.org/).
* **npm:** (Comes with Node.js)

## 📦 Installation

Follow these steps to get the project up and running on your local machine:

1.  **Clone the Repository (or create project structure):**
    If you have this project in a Git repository, clone it:
    ```bash
    git clone <your-repo-url>
    cd hmong-language-tool # Or your project folder name
    ```
    If you're creating it from scratch based on the provided code, create a new folder (e.g., `hmong-language-tool`) and navigate into it.

2.  **Create `package.json`:**
    Inside your project folder, create a file named `package.json` with the following content:
    ```json
    {
      "name": "hmong-language-tool",
      "version": "1.0.0",
      "description": "Hmong Language Sentence Verification Tool",
      "main": "server.js",
      "scripts": {
        "start": "node server.js"
      },
      "keywords": ["Hmong", "Thai", "language", "verification", "tool", "Node.js", "Express"],
      "author": "YangNobody12/Organization",
      "license": "ISC",
      "dependencies": {
        "body-parser": "^1.20.2",
        "express": "^4.19.2"
      }
    }
    ```

3.  **Install Node.js Dependencies:**
    Open your terminal or command prompt, navigate to your project's root directory (`hmong-language-tool`), and run:
    ```bash
    npm install
    ```

4.  **Create `data.json`:**
    Create an empty file named `data.json` in the root of your project directory. This file will store your sentence data.
    ```json
    []
    ```
    (You can also pre-populate it with sample data if you wish, using the structure shown in the backend `sentences` array.)

5.  **Create `public` Folder and Frontend Files:**
    Create a folder named `public` in your project's root directory. Place your two HTML files (`add_sentence.html` and `check_sentences.html`) inside this `public` folder.

    * **`public/add_sentence.html`**: Contains the form for adding new sentence pairs.
    * **`public/check_sentences.html`**: Displays the list of *unverified* sentences for review, editing, and verification.

6.  **Create `server.js`:**
    Create a file named `server.js` in the root of your project directory and paste the Node.js Express backend code into it.

## 🏃 Usage

1.  **Start the Backend Server:**
    From your terminal in the project's root directory, run:
    ```bash
    npm start
    ```
    You should see a message indicating the server is running, for example: `Server running at http://localhost:3000`.

2.  **Access the Application:**
    Open your web browser and navigate to one of the following URLs:
    * **To add new sentences:** `http://localhost:3000/add_sentence.html`
    * **To verify/manage sentences:** `http://localhost:3000/index.html`

3.  **Interact with the Tool:**
    * **Add Sentences:** On the "Add New Sentence" page, enter your Hmong sentence and its Thai translation, then click "Add Sentence". You'll get a confirmation message.
    * **Verify/Manage Sentences:** On the "Hmong Sentence List & Verification" page, you will see a list of all sentences that have **not yet been verified**.
        * Use the **"Edit"** button to modify a sentence.
        * Use the **"Verify"** button to mark a sentence as verified (it will then disappear from this list).
    * Navigation links are provided on both pages to switch between adding and checking.

## 📁 Project Structure

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
