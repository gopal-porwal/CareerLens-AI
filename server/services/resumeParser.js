const fs = require("fs");
const pdfParse = require("pdf-parse");

const parseResume = async (filePath) => {
  try {
    let dataBuffer;

    // ✅ Agar Cloudinary URL hai
    if (filePath.startsWith("http")) {
      console.log("Fetching Cloudinary URL:", filePath);
      const response = await fetch(filePath);
      if (!response.ok) {
        throw new Error(`Failed to fetch PDF from Cloudinary: ${response.status} ${response.statusText}`);
      }
      const arrayBuffer = await response.arrayBuffer();
      dataBuffer = Buffer.from(arrayBuffer);
      console.log("Fetched buffer length:", dataBuffer.length);
    } else {
      // ✅ Agar local file hai
      dataBuffer = fs.readFileSync(filePath);
    }

    const data = await pdfParse(dataBuffer);

    return data.text;

  } catch (error) {
    console.error("Error parsing resume:", error.message);
    throw error;
  }
};

module.exports = parseResume;