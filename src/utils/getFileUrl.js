const getFileUrl = (filePath) => filePath.includes("http") || filePath.includes("https") ? filePath :`${import.meta.env.VITE_BASE_URL_FILES}${filePath}`;
export default getFileUrl;