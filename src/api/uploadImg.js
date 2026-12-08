export const uploadImage = async (file) => {
  const key = import.meta.env.VITE_IMGBB_API_KEY
  if (!key) throw new Error('IMGBB key missing')
  const formData = new FormData()
  formData.append('image', file)
  const res = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, {
    method: 'POST',
    body: formData,
  })
  const data = await res.json()
  if (data.success) return data.data.url
  throw new Error('Image upload failed')
} 