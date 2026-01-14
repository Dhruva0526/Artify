
        
// --- Custom File Upload Interaction ---
const uploadArea = document.querySelector('.upload-area');
const fileInput = document.getElementById('reference_image');

if (uploadArea && fileInput) {
    uploadArea.addEventListener('click', () => {
        fileInput.click();
    });

    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.classList.add('is-dragover');
    });

    uploadArea.addEventListener('dragleave', () => {
        uploadArea.classList.remove('is-dragover');
    });

    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('is-dragover');
        if (e.dataTransfer.files.length) {
            fileInput.files = e.dataTransfer.files;
            // Optional: Provide visual feedback on the dropped file
            const uploadText = uploadArea.querySelector('.upload-text');
            if (uploadText) {
                uploadText.textContent = fileInput.files[0].name;
            }
        }
    });
}