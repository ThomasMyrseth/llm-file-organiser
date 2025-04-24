"use server"

export const fileUpload = async (files: File[], description :string) => {
    const formData = new FormData();
    files.forEach((file) => {
        formData.append("files", file);
    });
    formData.append("description", description);
    
    const response = await fetch("http://localhost:8080/api/upload-files", {
        method: "POST",
        body: formData
    });
    
    if (!response.ok) {
        throw new Error("File upload failed");
    }
    
    return response.json();
}