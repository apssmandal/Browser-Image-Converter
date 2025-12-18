const fileInput = document.getElementById('fileInput');
const dropZone = document.getElementById('dropZone');
const formatSelect = document.getElementById('formatSelect');
const gallery = document.getElementById('gallery');
const mainControls = document.getElementById('mainControls');
const downloadAllBtn = document.getElementById('downloadAllBtn');

let currentFiles = []; 
let convertedImages = [];

dropZone.addEventListener('click', () => fileInput.click());

['dragenter', 'dragover', 'dragleave', 'drop'].forEach(name => {
    dropZone.addEventListener(name, (e) => { e.preventDefault(); e.stopPropagation(); });
});

dropZone.addEventListener('dragover', () => dropZone.classList.add('drag-over'));
dropZone.addEventListener('dragleave', () => dropZone.classList.remove('drag-over'));

dropZone.addEventListener('drop', (e) => {
    handleFiles(e.dataTransfer.files);
    dropZone.classList.remove('drag-over');
});

fileInput.addEventListener('change', (e) => handleFiles(e.target.files));

function handleFiles(files) {
    currentFiles = Array.from(files).filter(file => file.type.startsWith('image/'));
    if (currentFiles.length > 0) {
        mainControls.classList.remove('hidden');
        convertAll();
    }
}

formatSelect.addEventListener('change', convertAll);

async function convertAll() {
    gallery.innerHTML = ''; 
    convertedImages = [];
    const targetFormat = formatSelect.value;

    for (const file of currentFiles) {
        const dataUrl = await new Promise(res => {
            const reader = new FileReader();
            reader.onload = (e) => res(e.target.result);
            reader.readAsDataURL(file);
        });

        const img = new Image();
        img.src = dataUrl;
        await new Promise(res => img.onload = res);

        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');

        if (targetFormat === 'image/jpeg') {
            ctx.fillStyle = "#FFFFFF";
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        
        ctx.drawImage(img, 0, 0);
        
        // Generate the new file
        const newUrl = canvas.toDataURL(targetFormat, 0.92);
        
        // Calculate size from Base64 string
        const head = `data:${targetFormat};base64,`;
        const fileSizeByte = Math.round((newUrl.length - head.length) * 3 / 4);
        const fileSizeKB = (fileSizeByte / 1024).toFixed(1);

        const ext = targetFormat.split('/')[1];
        const result = {
            url: newUrl,
            name: file.name.split('.')[0] + '.' + (ext === 'jpeg' ? 'jpg' : ext),
            format: ext,
            size: fileSizeKB
        };

        renderCard(result);
        convertedImages.push(result);
    }
}

function renderCard(data) {
    const card = document.createElement('div');
    card.className = 'image-card';
    card.innerHTML = `
        <img src="${data.url}">
        <div class="image-info">
            <strong>${data.name}</strong><br>
            Format: <span class="format-badge">${data.format}</span><br>
            Size: <span class="size-badge">${data.size} KB</span>
        </div>
    `;
    gallery.appendChild(card);
}

downloadAllBtn.onclick = () => {
    convertedImages.forEach((img, i) => {
        setTimeout(() => {
            const a = document.createElement('a');
            a.href = img.url;
            a.download = img.name;
            a.click();
        }, i * 250);
    });
};