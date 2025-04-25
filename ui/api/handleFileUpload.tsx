"use server"

export const fileUpload = async (files: File[], description :string) => {
    const SERVER_URL = process.env.SERVER_URL || "http://localhost:8080";
    console.log("SERVER_URL", SERVER_URL);

    const formData = new FormData();
    files.forEach((file) => {
        formData.append("files", file);
    });
    formData.append("description", description);
    
    const response = await fetch(`${SERVER_URL}/api/upload-files`, {
        method: "POST",
        body: formData
    });
    
    if (!response.ok) {
        throw new Error("File upload failed");
    }
    
    return response.json();
}