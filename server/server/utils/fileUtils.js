export const saveFile = (file) => {
  console.log("Fajl sačuvan:", file);
  return "path/to/file";
};

export const convertToPdf = async (filePath, format) => {
  console.log(`Konverzija fajla ${filePath} u ${format}`);
  return "path/to/converted/file.pdf";
};
