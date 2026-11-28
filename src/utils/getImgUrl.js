const getImageUrl = (imagePath) => imagePath.includes("http") || imagePath.includes("https") ? imagePath :`${import.meta.env.VITE_BASE_URL_IMAGES}${imagePath}`;
export default getImageUrl;