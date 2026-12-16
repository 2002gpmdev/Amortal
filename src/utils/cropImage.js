// Recorta la imagen con canvas y devuelve un Blob JPEG
export default function getCroppedImg(imageSrc, pixelCrop) {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = pixelCrop.width
      canvas.height = pixelCrop.height
      canvas
        .getContext('2d')
        .drawImage(
          image,
          pixelCrop.x, pixelCrop.y, pixelCrop.width, pixelCrop.height,
          0, 0, pixelCrop.width, pixelCrop.height
        )
      canvas.toBlob(
        (blob) => (blob ? resolve(blob) : reject(new Error('No se pudo recortar'))),
        'image/jpeg',
        0.9
      )
    }
    image.onerror = reject
    image.src = imageSrc
  })
}