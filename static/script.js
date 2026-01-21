document.addEventListener('DOMContentLoaded', () => {
    const textInput = document.getElementById('text-input');
    const sizeSelect = document.getElementById('size-select');
    const generateBtn = document.getElementById('generate-btn');
    const downloadBtn = document.getElementById('download-btn');
    const clearBtn = document.getElementById('clear-btn');
    const previewContainer = document.getElementById('preview-container');
    const qrImage = document.getElementById('qr-image');
    const loading = document.getElementById('loading');
    const errorMsg = document.getElementById('error-msg');

    let currentBlob = null;

    generateBtn.addEventListener('click', async () => {
        const text = textInput.value.trim();
        const size = sizeSelect.value;

        // Validation
        if (!text) {
            showError("Please enter text or link!");
            return;
        }

        resetUI();
        loading.classList.remove('hidden');

        try {
            const response = await fetch('/generate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    data: text,
                    size: size
                })
            });

            if (!response.ok) {
                throw new Error('Failed to generate QR Code');
            }

            // Handle Blob
            const blob = await response.blob();
            currentBlob = blob;
            const imageUrl = URL.createObjectURL(blob);

            qrImage.src = imageUrl;
            qrImage.onload = () => {
                loading.classList.add('hidden');
                previewContainer.classList.remove('hidden');
            };

        } catch (error) {
            console.error(error);
            loading.classList.add('hidden');
            showError("Something went wrong. Please try again.");
        }
    });

    downloadBtn.addEventListener('click', () => {
        if (currentBlob) {
            const link = document.createElement('a');
            link.href = URL.createObjectURL(currentBlob);
            link.download = `qrcode_${Date.now()}.png`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    });

    clearBtn.addEventListener('click', () => {
        textInput.value = '';
        currentBlob = null;
        qrImage.src = '';
        previewContainer.classList.add('hidden');
        errorMsg.classList.add('hidden');
        textInput.focus();
    });

    function showError(message) {
        errorMsg.textContent = message;
        errorMsg.classList.remove('hidden');
        setTimeout(() => {
            errorMsg.classList.add('hidden');
        }, 3000);
    }
    
    function resetUI() {
        errorMsg.classList.add('hidden');
        previewContainer.classList.add('hidden');
    }
});
