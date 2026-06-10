# CodeCraftHub 🚀

  

Welcome to **CodeCraftHub**! This is a beginner-friendly REST API built using Python and the Flask framework. It is designed to help you understand how backend systems manage resources—specifically educational courses—using standard HTTP methods (GET, POST, PUT, DELETE).

  

If you are new to web development and REST APIs, this project is the perfect starting point to learn how a server receives data from a client, validates it, and sends back a response.

  

---

  

## 1. Project Overview & Description

  

A **REST API** (Representational State Transfer Application Programming Interface) allows different applications to talk to each other over the web using HTTP requests.

  

**CodeCraftHub** acts as a course management backend. It allows clients (like a frontend website, a mobile app, or command-line tools like `curl`) to:

* View existing courses.

* Create new courses with validation rules.

* Update a course's status (e.g., from "Not Started" to "In Progress").

* Delete courses.

  

All data is sent and received in **JSON** (JavaScript Object Notation) format, which is the universal language of modern APIs.

  

---

  

## 2. Features List

  

* **Full CRUD Operations**: Create, Read, Update, and Delete courses.

* **Data Validation**: Automatically rejects requests missing mandatory fields (like course `name`) or containing invalid values (like incorrect statuses).

* **Cross-Platform Compatibility**: Complete instructions and commands optimized for Windows PowerShell, Command Prompt (CMD), and Linux/macOS terminals.

* **Clean JSON Responses**: Returns descriptive success messages or meaningful error details along with standard HTTP status codes (e.g., `200 OK`, `201 Created`, `400 Bad Request`).

  

---

  

## 3. Installation Instructions (Step-by-Step)

  

Follow these steps exactly to set up the project on your local machine:

  

### Step 1: Open your project folder

Open your terminal (PowerShell, CMD, or Git Bash) and navigate to your project directory:

  

```

  

```text

File README.md successfully created.

  

```bash

cd "C:\\Users\\your_username\\Desktop\\ibm fullstack developer\\CodeCraftHub"

  

```

  

### Step 2: Create a Virtual Environment (`venv`)

  

A virtual environment keeps the dependencies of this project isolated from your global Python installation.

  

```bash

python -m venv venv

  

```

  

### Step 3: Activate the Virtual Environment

  

Activate the environment depending on the operating system and terminal application you are using:

  

* **Windows PowerShell:**

```powershell

.\\venv\\Scripts\\Activate.ps1

  

```

  
  

*(If you get a script execution error, run `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope Process` first, then run the activation script again).*

* **Windows Command Prompt (CMD):**

```cmd

venv\\Scripts\\activate.bat

  

```

  
  

* **Linux / macOS / Windows Git Bash:**

```bash

source venv/bin/activate

  

```

  
  
  

Once activated, you will see `(venv)` appear at the beginning of your terminal line!

  

### Step 4: Install Dependencies

  

Install Flask and its required web utilities:

  

```bash

pip install flask werkzeug

  

```

  

---

  

## 4. How to Run the Application

  

With your virtual environment activated, launch the development server by running:

  

```bash

python app.py

  

```

  

By default, the server will start running at **`http://localhost:5000`** (or `http://127.0.0.1:5000`). Keep this terminal open; closing it will stop the API server.

  

---

  

## 5. API Endpoints Documentation with Examples

  

Because Windows PowerShell and Linux handle quotation marks differently, distinct examples are provided below for each terminal type to prevent common parsing bugs.

  

### 📌 1. Get All Courses

  

* **Method:** `GET`

* **URL:** `http://localhost:5000/api/courses`

* **Description:** Retrieves a list of all currently tracked courses.

* **How to test it:**

* **Any Browser / Git Bash:** Simply open `http://localhost:5000/api/courses` in your web browser, or run:

```bash

curl -X GET http://localhost:5000/api/courses

  

```

  
  

* **Windows PowerShell:**

```powershell

Invoke-RestMethod -Uri "http://localhost:5000/api/courses" -Method Get

  

```

  
  
  
  
  

---

  

### 📌 2. Create a New Course

  

* **Method:** `POST`

* **URL:** `http://localhost:5000/api/courses`

* **Description:** Adds a new course to the catalog. Requires a JSON body.

* **Expected JSON Body Structure:**

```json

{

    "name": "Python Basics",

    "description": "Learn Python fundamentals including variables, loops, and functions",

    "target_date": "2025-12-31",

    "status": "Not Started"

}

  

```

  
  

* **How to test it:**

* **Option A: Windows PowerShell (Natice & Safest)**

```powershell

$body = @{

    name = "Python Basics"

    description = "Learn Python fundamentals including variables, loops, and functions"

    target_date = "2025-12-31"

    status = "Not Started"

} | ConvertTo-Json

  

Invoke-RestMethod -Uri "http://localhost:5000/api/courses" -Method Post -Body $body -ContentType "application/json"

  

```

  
  

* **Option B: Windows PowerShell (Using curl.exe with escaped quotes)**

```powershell

curl.exe -X POST http://localhost:5000/api/courses -H "Content-Type: application/json" -d "{\\`"name\\`": \\`"Python Basics\\`", \\`"description\\`": \\`"Learn Python fundamentals\\`", \\`"target_date\\`": \\`"2025-12-31\\`", \\`"status\\`": \\`"Not Started\\`"}"

  

```

  
  

* **Option C: Git Bash / Linux Terminal**

```bash

curl -X POST http://localhost:5000/api/courses \\

  -H "Content-Type: application/json" \\

  -d '{

    "name": "Python Basics",

    "description": "Learn Python fundamentals including variables, loops, and functions",

    "target_date": "2025-12-31",

    "status": "Not Started"

  }'

  

```

  
  
  
  
  

---

  

### 📌 3. Update Course Status

  

* **Method:** `PUT`

* **URL:** `http://localhost:5000/api/courses/<id>` (Replace `<id>` with the actual ID number of the course, e.g., `1`)

* **Description:** Updates specific properties of an existing course.

* **How to test it (Updating Course ID 1 to "In Progress"):**

* **Windows PowerShell:**

```powershell

curl.exe -X PUT http://localhost:5000/api/courses/1 -H "Content-Type: application/json" -d "{\\`"status\\`": \\`"In Progress\\`"}"

  

```

  
  

* **Git Bash / Linux Terminal:**

```bash

curl -X PUT http://localhost:5000/api/courses/1 \\

  -H "Content-Type: application/json" \\

  -d '{"status": "In Progress"}'

  

```

  
  
  
  
  

---

  

## 6. Testing Instructions

  

To ensure your REST API behaves correctly, run test scenarios evaluating how it handles validation rules:

  

1. **Test Missing Required Fields:** Try sending a POST request containing *only* a name field, or a request without a course name. Check if your API responds with a `400 Bad Request` status or fills in default values.

2. **Test Invalid Status Entry:** Send a request containing `"status": "Invalid Status"`. A robust backend should validate this input and reject it with an error message detailing valid options (e.g., `Not Started`, `In Progress`, `Completed`).

3. **Use API Client Utilities:** While testing via command line (`curl` or `Invoke-RestMethod`) is useful, installing graphical clients like **Postman** or the **Thunder Client** extension in VS Code makes inspecting headers and complex JSON payloads significantly easier.

  

---

  

## 7. Troubleshooting Common Issues

  

### ❌ Issue 1: `The term 'source' is not recognized...`

  

* **Why it happens:** You are attempting to run a Linux/macOS bash command (`source`) inside a Windows PowerShell environment.

* **Fix:** Use PowerShell's native activation syntax instead:

```powershell

.\\venv\\Scripts\\Activate.ps1

  

```

  
  
  

### ❌ Issue 2: `ImportError: cannot import name 'url_quote' from 'werkzeug.urls'`

  

* **Why it happens:** You are using a legacy version of Flask alongside a modern version of the Werkzeug utility library (Werkzeug 3.0+ removed the deprecated `url_quote` function).

* **Fix:** Upgrade your environment packages to establish code compatibility:

```bash

pip install --upgrade flask werkzeug

  

```

  
  

*Alternatively, force installation of a compatible legacy version:* `pip install "werkzeug<3.0.0"`

  

### ❌ Issue 3: `400 Bad Request: Failed to decode JSON object`

  

* **Why it happens:** When running native `curl` in Windows PowerShell, PowerShell strips single quotes (`'`), causing JSON data structures to break before they hit the server. The server reads this as malformed syntax and throws parsing errors.

* **Fix:** Wrap the command parameters in double quotes and escape internal JSON keys with a backtick accent (```):

```powershell

curl.exe -X POST http://localhost:5000/api/courses -H "Content-Type: application/json" -d "{\\`"name\\`": \\`"Test Course\\`"}"

  

```

  
  

Alternatively, use the cleaner PowerShell native cmdlet `Invoke-RestMethod`.

  

---

  

## 8. Project Structure Explanation

  

A typical blueprint for this project looks like this:

  

```text

CodeCraftHub/

│

├── venv/                  # Isolated environment housing Python binaries & Flask libraries (Auto-generated)

│

├── app.py                 # The core application file containing configuration, routes, and logic

│

└── README.md              # Documentation manual explaining project usage (This file!)

  

```

  

* **`app.py`**: This is where the magic happens. It instantiates the Flask application server (`app = Flask(__name__)`), contains your mock databases (usually a Python list of dictionaries), and maps your URL routes (`@app.route('/api/courses', methods=['POST'])`) to active code logic.

* **`venv/`**: Never manually alter files inside this folder! This workspace belongs entirely to your system package manager (`pip`) to track libraries.

"""

  

with open("README.md", "w", encoding="utf-8") as f:

f.write(readme_content)

  

print("File README.md successfully created.")

  

```

Your MD file is ready

[file-tag: code-generated-file-0-1780851895906898133]

  

Here is the complete, beginner-friendly `README.md` file designed for your project. It includes specific sections detailing how to solve the exact Windows PowerShell, comillas, and Werkzeug version errors you encountered earlier.

  

You can copy and paste the code block below directly into your workspace:

  

```markdown

# CodeCraftHub 🚀

  

Welcome to **CodeCraftHub**! This is a beginner-friendly REST API built using Python and the Flask framework. It is designed to help you understand how backend systems manage resources—specifically educational courses—using standard HTTP methods (GET, POST, PUT, DELETE).

  

If you are new to web development and REST APIs, this project is the perfect starting point to learn how a server receives data from a client, validates it, and sends back a response.

  

---

  

## 1. Project Overview & Description

  

A **REST API** (Representational State Transfer Application Programming Interface) allows different applications to talk to each other over the web using HTTP requests.

  

**CodeCraftHub** acts as a course management backend. It allows clients (like a frontend website, a mobile app, or command-line tools like `curl`) to:

* View existing courses.

* Create new courses with validation rules.

* Update a course's status (e.g., from "Not Started" to "In Progress").

* Delete courses.

  

All data is sent and received in **JSON** (JavaScript Object Notation) format, which is the universal language of modern APIs.

  

---

  

## 2. Features List

  

* **Full CRUD Operations**: Create, Read, Update, and Delete courses.

* **Data Validation**: Automatically rejects requests missing mandatory fields (like course `name`) or containing invalid values (like incorrect statuses).

* **Cross-Platform Compatibility**: Complete instructions and commands optimized for Windows PowerShell, Command Prompt (CMD), and Linux/macOS terminals.

* **Clean JSON Responses**: Returns descriptive success messages or meaningful error details along with standard HTTP status codes (e.g., `200 OK`, `201 Created`, `400 Bad Request`).

  

---

  

## 3. Installation Instructions (Step-by-Step)

  

Follow these steps exactly to set up the project on your local machine:

  

### Step 1: Open your project folder

Open your terminal (PowerShell, CMD, or Git Bash) and navigate to your project directory:

```bash

cd "C:\Users\your_username\Desktop\ibm fullstack developer\CodeCraftHub"

  

```

  

### Step 2: Create a Virtual Environment (`venv`)

  

A virtual environment keeps the dependencies of this project isolated from your global Python installation.

  

```bash

python -m venv venv

  

```

  

### Step 3: Activate the Virtual Environment

  

Activate the environment depending on the operating system and terminal application you are using:

  

* **Windows PowerShell:**

```powershell

.\venv\Scripts\Activate.ps1

  

```

  
  

*(If you get a script execution error, run `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope Process` first, then run the activation script again).*

* **Windows Command Prompt (CMD):**

```cmd

venv\Scripts\activate.bat

  

```

  
  

* **Linux / macOS / Windows Git Bash:**

```bash

source venv/bin/activate

  

```

  
  
  

Once activated, you will see `(venv)` appear at the beginning of your terminal line!

  

### Step 4: Install Dependencies

  

Install Flask and its required web utilities:

  

```bash

pip install flask werkzeug

  

```

  

---

  

## 4. How to Run the Application

  

With your virtual environment activated, launch the development server by running:

  

```bash

python app.py

  

```

  

By default, the server will start running at **`http://localhost:5000`** (or `http://127.0.0.1:5000`). Keep this terminal open; closing it will stop the API server.

  

---

  

## 5. API Endpoints Documentation with Examples

  

Because Windows PowerShell and Linux handle quotation marks differently, distinct examples are provided below for each terminal type to prevent common parsing bugs.

  

### 📌 1. Get All Courses

  

* **Method:** `GET`

* **URL:** `http://localhost:5000/api/courses`

* **Description:** Retrieves a list of all currently tracked courses.

* **How to test it:**

* **Any Browser / Git Bash:** Simply open `http://localhost:5000/api/courses` in your web browser, or run:

```bash

curl -X GET http://localhost:5000/api/courses

  

```

  
  

* **Windows PowerShell:**

```powershell

Invoke-RestMethod -Uri "http://localhost:5000/api/courses" -Method Get

  

```

  
  
  
  
  

---

  

### 📌 2. Create a New Course

  

* **Method:** `POST`

* **URL:** `http://localhost:5000/api/courses`

* **Description:** Adds a new course to the catalog. Requires a JSON body.

* **Expected JSON Body Structure:**

```json

{

    "name": "Python Basics",

    "description": "Learn Python fundamentals including variables, loops, and functions",

    "target_date": "2025-12-31",

    "status": "Not Started"

}

  

```

  
  

* **How to test it:**

* **Option A: Windows PowerShell (Native & Safest)**

```powershell

$body = @{

    name = "Python Basics"

    description = "Learn Python fundamentals including variables, loops, and functions"

    target_date = "2025-12-31"

    status = "Not Started"

} | ConvertTo-Json

  

Invoke-RestMethod -Uri "http://localhost:5000/api/courses" -Method Post -Body $body -ContentType "application/json"

  

```

  
  

* **Option B: Windows PowerShell (Using curl.exe with escaped quotes)**

```powershell

curl.exe -X POST http://localhost:5000/api/courses -H "Content-Type: application/json" -d "{\`"name\`": \`"Python Basics\`", \`"description\`": \`"Learn Python fundamentals\`", \`"target_date\`": \`"2025-12-31\`", \`"status\`": \`"Not Started\`"}"

  

```

  
  

* **Option C: Git Bash / Linux Terminal**

```bash

curl -X POST http://localhost:5000/api/courses \

  -H "Content-Type: application/json" \

  -d '{

    "name": "Python Basics",

    "description": "Learn Python fundamentals including variables, loops, and functions",

    "target_date": "2025-12-31",

    "status": "Not Started"

  }'

  

```

  
  
  
  
  

---

  

### 📌 3. Update Course Status

  

* **Method:** `PUT`

* **URL:** `http://localhost:5000/api/courses/<id>` (Replace `<id>` with the actual ID number of the course, e.g., `1`)

* **Description:** Updates specific properties of an existing course.

* **How to test it (Updating Course ID 1 to "In Progress"):**

* **Windows PowerShell:**

```powershell

curl.exe -X PUT http://localhost:5000/api/courses/1 -H "Content-Type: application/json" -d "{\`"status\`": \`"In Progress\`"}"

  

```

  
  

* **Git Bash / Linux Terminal:**

```bash

curl -X PUT http://localhost:5000/api/courses/1 \

  -H "Content-Type: application/json" \

  -d '{"status": "In Progress"}'

  

```

  
  
  
  
  

---

  

## 6. Testing Instructions

  

To ensure your REST API behaves correctly, run test scenarios evaluating how it handles validation rules:

  

1. **Test Missing Required Fields:** Try sending a POST request containing *only* a name field, or a request without a course name. Check if your API responds with a `400 Bad Request` status or fills in default values.

2. **Test Invalid Status Entry:** Send a request containing `"status": "Invalid Status"`. A robust backend should validate this input and reject it with an error message detailing valid options (e.g., `Not Started`, `In Progress`, `Completed`).

3. **Use API Client Utilities:** While testing via command line (`curl` or `Invoke-RestMethod`) is useful, installing graphical clients like **Postman** or the **Thunder Client** extension in VS Code makes inspecting headers and complex JSON payloads significantly easier.

  

---

  

## 7. Troubleshooting Common Issues

  

### ❌ Issue 1: `The term 'source' is not recognized...`

  

* **Why it happens:** You are attempting to run a Linux/macOS bash command (`source`) inside a Windows PowerShell environment.

* **Fix:** Use PowerShell's native activation syntax instead:

```powershell

.\venv\Scripts\Activate.ps1

  

```

  
  
  

### ❌ Issue 2: `ImportError: cannot import name 'url_quote' from 'werkzeug.urls'`

  

* **Why it happens:** You are using a legacy version of Flask alongside a modern version of the Werkzeug utility library (Werkzeug 3.0+ removed the deprecated `url_quote` function).

* **Fix:** Upgrade your environment packages to establish code compatibility:

```bash

pip install --upgrade flask werkzeug

  

```

  
  

*Alternatively, force installation of a compatible legacy version:* `pip install "werkzeug<3.0.0"`

  

### ❌ Issue 3: `400 Bad Request: Failed to decode JSON object`

  

* **Why it happens:** When running native `curl` in Windows PowerShell, PowerShell strips single quotes (`'`), causing JSON data structures to break before they hit the server. The server reads this as malformed syntax and throws parsing errors.

* **Fix:** Wrap the command parameters in double quotes and escape internal JSON keys with a backtick accent (```):

```powershell

curl.exe -X POST http://localhost:5000/api/courses -H "Content-Type: application/json" -d "{\`"name\`": \`"Test Course\`}"

  

```

  
  

Alternatively, use the cleaner PowerShell native cmdlet `Invoke-RestMethod`.

  

---

  

## 8. Project Structure Explanation

  

A typical blueprint for this project looks like this:

  

```text

CodeCraftHub/

│

├── venv/                  # Isolated environment housing Python binaries & Flask libraries (Auto-generated)

│

├── app.py                 # The core application file containing configuration, routes, and logic

│

└── README.md              # Documentation manual explaining project usage (This file!)

  

```

  

* **`app.py`**: This is where the magic happens. It instantiates the Flask application server (`app = Flask(__name__)`), contains your mock databases (usually a Python list of dictionaries), and maps your URL routes (`@app.route('/api/courses', methods=['POST'])`) to active code logic.

* **`venv/`**: Never manually alter files inside this folder! This workspace belongs entirely to your system package manager (`pip`) to track libraries.