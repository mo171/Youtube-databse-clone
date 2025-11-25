// Require the cloudinary library
import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

// Configure Cloudinary with your credentials
cloudinary.config({
  secure: true,
  cloud_name: proccess.env.CLOUDINARY_CLOUD_NAME,
  api_key: proccess.env.CLOUDINARY_API_KEY,
  api_secret: proccess.env.CLOUDINARY_API_SECRET,
});

const uploadOnCloundinary = async (filePath) => {
  try {
    if (!filePath) return null;
    const response = await cloudinary.uploader.upload(filePath, {
      resource_type: "auto",
    });

    return response;
  } catch (error) {
    fs.unlinkSync(filePath);
    console.error("Error uploading to Cloudinary:", error);
    return null;
  }
};

export { uploadOnCloundinary };
