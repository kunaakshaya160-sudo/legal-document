
const fileInput = document.getElementById("document");

fileInput.addEventListener("change", function() {
    const file = this.files[0];

    document.getElementById("fileName").textContent =
        file ? "Selected: " + file.name : "No file selected";
});

async function processDocument(action) {

    const file = fileInput.files[0];

    if (!file) {
        alert("Please upload a legal document.");
        return;
    }

    const language =
        document.getElementById("language").value;

    const question =
        document.getElementById("question").value;

    const formData = new FormData();

    formData.append("file", file);
    formData.append("action", action);
    formData.append("language", language);
    formData.append("question", question);

    const result = document.getElementById("result");

    result.textContent = "Processing document...";

    try {
        const response = await fetch(
            "/api/legal/analyze",
            {
                method: "POST",
                body: formData
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Processing failed");
        }

        result.textContent = data.result;

    } catch(error) {
        result.textContent = "Error: " + error.message;
    }
}
