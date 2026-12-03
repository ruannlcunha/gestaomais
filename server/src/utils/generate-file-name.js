import path from "path";

export function generateFileName(dataSrc) {
  const now = new Date();

  const pad = (n) => n.toString().padStart(2, "0");

  const hours = pad(now.getHours());
  const minutes = pad(now.getMinutes());
  const day = pad(now.getDate());
  const month = pad(now.getMonth() + 1);
  const year = now.getFullYear();

  const timestamp = `${hours}${minutes}${day}${month}${year}`;

  // Extrai o nome sem extensão e a extensão do arquivo
  const ext = path.extname(dataSrc);         // ex: ".png"
  const baseName = path.basename(dataSrc, ext); // ex: "imagem"

  // Substitui caracteres inválidos do baseName
  const safeBaseName = baseName.replace(/[^a-z0-9]/gi, "_");

  return `${safeBaseName}_${timestamp}${ext}`; 
}
