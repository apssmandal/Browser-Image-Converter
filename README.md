# 🔄 Browser Image Converter

**Browser Image Converter** is a high-speed, client-side utility that allows users to change image formats (PNG, JPG, WEBP) without uploading files to a server. By utilizing the browser's native processing power, it ensures maximum privacy and instant results.

## 🚀 Key Features

* **Format Transformation:** Convert any standard image into **PNG**, **JPG**, or **WEBP** formats.
* **Privacy-First:** Processing is performed locally via the **Canvas API**. Your images are never sent to a cloud server.
* **Size Transparency:** Displays the exact file size (in KB) after conversion so you can track the impact of the format change.
* **Intelligent JPG Conversion:** Automatically applies a white background when converting transparent PNGs to JPG, preventing black background artifacts.
* **Batch Conversion:** Upload multiple files at once and convert them all to a target format with one click.
* **Drag & Drop Interface:** Optimized for desktop productivity with visual hover feedback.

## 🛠️ Technical Details

* **HTML5 Canvas:** Used for drawing and re-encoding pixel data into different MIME types.
* **FileReader API:** Reads local file data securely for instant browser-side preview.
* **Base64 Processing:** Calculates resulting file sizes using Base64 string length math for accurate post-conversion metrics.

## 📖 How to Use

1.  **Select Target Format:** Use the "Convert to" dropdown to choose your desired output (PNG, JPG, or WEBP).
2.  **Upload Images:** Drag and drop your files into the box or click to select them from your device.
3.  **Preview:** View the generated thumbnails along with the new filename and calculated file size.
4.  **Download:** Click "Download All Converted" to save all results to your local storage.

## 📱 Mobile Compatibility

The tool is fully responsive and supports:
* **iOS Safari** and **Android Chrome**.
* Direct **Camera Uploads** on supported mobile devices.
* *Note: On mobile, use the tap-to-upload feature as drag-and-drop is limited to desktop environments.*

## 🤝 Contributing

Suggestions and improvements are welcome! Feel free to open an issue or submit a pull request on the [GitHub repository](https://github.com/apssmandal/).

## 👤 Author

**apssmandal**
* GitHub: [@apssmandal](https://github.com/apssmandal/)

---
Created for a more efficient and private web workflow.