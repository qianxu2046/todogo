document.addEventListener('DOMContentLoaded', () => {
    const imageUpload = document.getElementById('imageUpload');
    const fileNameSpan = document.getElementById('fileName');
    const subtitleTextarea = document.getElementById('subtitleText');
    const subtitleHeightInput = document.getElementById('subtitleHeight');
    const fontSizeInput = document.getElementById('fontSize');
    const fontColorInput = document.getElementById('fontColor');
    const strokeColorInput = document.getElementById('strokeColor');
    const generateBtn = document.getElementById('generateBtn');
    const saveBtn = document.getElementById('saveBtn');
    const imageCanvas = document.getElementById('imageCanvas');
    const ctx = imageCanvas.getContext('2d');

    let uploadedImage = null; // Stores the uploaded image object

    // Function to draw everything on the canvas
    function drawCanvas() {
        if (!uploadedImage) {
            // Clear canvas if no image is loaded
            ctx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);
            return;
        }

        // Set canvas dimensions to match the image
        imageCanvas.width = uploadedImage.width;
        imageCanvas.height = uploadedImage.height;

        // Draw the uploaded image
        ctx.drawImage(uploadedImage, 0, 0, imageCanvas.width, imageCanvas.height);

        // Get subtitle settings
        const subtitleLines = subtitleTextarea.value.split('\n').filter(line => line.trim() !== '');
        const subtitleHeight = parseInt(subtitleHeightInput.value); // This will now represent the total height allocated per line, including text and separator
        const fontSize = parseInt(fontSizeInput.value);
        const fontColor = fontColorInput.value;
        const strokeColor = strokeColorInput.value;

        // Position for subtitles (from bottom)
        let currentY = imageCanvas.height;

        // Draw subtitles from bottom up
        for (let i = subtitleLines.length - 1; i >= 0; i--) {
            const line = subtitleLines[i];

            // Calculate text position
            const textY = currentY - (subtitleHeight / 2); // Center text vertically within the allocated height
            const textX = imageCanvas.width / 2; // Center text horizontally

            // Draw text
            ctx.fillStyle = fontColor;
            ctx.strokeStyle = strokeColor;
            ctx.lineWidth = 2; // Stroke width
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle'; // Align text vertically in the middle of the textY
            ctx.font = `${fontSize}px Arial`;

            ctx.strokeText(line, textX, textY);
            ctx.fillText(line, textX, textY);

            // Draw separator line below the text
            const lineY = currentY - 5; // Position the line slightly above the next line's start, creating a small gap
            ctx.strokeStyle = '#FFFFFF'; // White line for contrast, similar to reference image
            ctx.lineWidth = 1; // Thin line
            ctx.beginPath();
            ctx.moveTo(0, lineY);
            ctx.lineTo(imageCanvas.width, lineY);
            ctx.stroke();

            currentY -= subtitleHeight; // Move up for the next line
        }

        // Draw Watermark
        const watermarkText = '💬 公众号・南瓜博士'; // Added emoji and middle dot
        const watermarkFontSize = 30; // Increased font size
        const watermarkFontColor = '#FFFFFF'; // Pure white
        const watermarkStrokeColor = '#000000'; // Black stroke
        const watermarkStrokeWidth = 2; // Stroke width
        const watermarkPadding = 20;

        ctx.fillStyle = watermarkFontColor;
        ctx.strokeStyle = watermarkStrokeColor; // Set stroke style
        ctx.lineWidth = watermarkStrokeWidth; // Set stroke width
        ctx.font = `${watermarkFontSize}px Arial`;
        ctx.textAlign = 'right';
        ctx.textBaseline = 'bottom';

        const watermarkX = imageCanvas.width - watermarkPadding;
        const watermarkY = imageCanvas.height - watermarkPadding;

        ctx.strokeText(watermarkText, watermarkX, watermarkY); // Draw stroke
        ctx.fillText(watermarkText, watermarkX, watermarkY); // Draw fill
    }

    // Event Listener for image upload
    imageUpload.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (file) {
            fileNameSpan.textContent = file.name;
            const reader = new FileReader();
            reader.onload = (e) => {
                const img = new Image();
                img.onload = () => {
                    uploadedImage = img;
                    drawCanvas();
                };
                img.src = e.target.result;
            };
            reader.readAsDataURL(file);
        } else {
            fileNameSpan.textContent = '未选择文件';
            uploadedImage = null;
            drawCanvas(); // Clear canvas if no image
        }
    });

    // Event listeners for settings changes and generate button
    subtitleTextarea.addEventListener('input', drawCanvas);
    subtitleHeightInput.addEventListener('change', drawCanvas);
    fontSizeInput.addEventListener('change', drawCanvas);
    fontColorInput.addEventListener('input', drawCanvas);
    strokeColorInput.addEventListener('input', drawCanvas);
    generateBtn.addEventListener('click', drawCanvas);

    // Event listener for save button
    saveBtn.addEventListener('click', () => {
        if (uploadedImage) {
            const link = document.createElement('a');
            link.download = 'subtitle_image.png';
            link.href = imageCanvas.toDataURL('image/png');
            link.click();
        } else {
            alert('请先上传图片并生成字幕！');
        }
    });

    // Initial draw (clears canvas or shows empty state)
    drawCanvas();
});