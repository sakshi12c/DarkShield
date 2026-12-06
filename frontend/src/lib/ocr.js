import { createWorker } from "tesseract.js";

let workerPromise = null;

export const warmOcr = () => {
  if (!workerPromise) workerPromise = createWorker("eng");
  return workerPromise;
};

const toGrayCanvas = (file) =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, 1800 / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * scale);
      c.height = Math.round(img.height * scale);
      const ctx = c.getContext("2d");
      ctx.filter = "grayscale(1) contrast(1.3)";
      ctx.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(img.src);
      resolve(c);
    };
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });

export const extractText = async (file) => {
  const [worker, canvas] = await Promise.all([warmOcr(), toGrayCanvas(file)]);
  const { data } = await worker.recognize(canvas);
  return (data.text || "").replace(/(^|\s)\|(?=\s)/g, "$1I").replace(/\s+\n/g, "\n").trim();
};
