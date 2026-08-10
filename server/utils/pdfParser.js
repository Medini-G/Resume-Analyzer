const PDFParser = require("pdf2json");

const extractText = (filePath) => {
  return new Promise((resolve, reject) => {
    const pdfParser = new PDFParser();

    pdfParser.on("pdfParser_dataError", (errData) => {
      console.error("PDF Error:", errData.parserError);
      reject(errData.parserError);
    });

    pdfParser.on("pdfParser_dataReady", (pdfData) => {
      let text = "";

      pdfData.Pages.forEach((page) => {
        page.Texts.forEach((item) => {
          item.R.forEach((textItem) => {
            text += decodeURIComponent(textItem.T) + " ";
          });
        });

        text += "\n";
      });

      resolve(text);
    });

    pdfParser.loadPDF(filePath);
  });
};

module.exports = extractText;