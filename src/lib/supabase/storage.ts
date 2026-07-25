import { createClient } from './server'

/**
 * Uploads a file to the 'portfolio-images' bucket and returns its public URL.
 * @param file The File object from FormData
 * @returns The public URL string, or null if no file was provided
 */
export async function uploadImage(file: File | null): Promise<string | null> {
  if (!file || file.size === 0) return null

  const supabase = await createClient()
  
  // Clean filename and add timestamp to prevent collisions
  const cleanName = file.name.replace(/[^a-zA-Z0-9.\-_]/g, '')
  const fileName = `${Date.now()}-${cleanName}`

  const { data, error } = await supabase.storage
    .from('portfolio-images')
    .upload(fileName, file, {
      cacheControl: '3600',
      upsert: false
    })

  if (error) {
    console.error("Upload error:", error.message)
    throw new Error(`Failed to upload image: ${error.message}`)
  }

  // Get the public URL
  const { data: urlData } = supabase.storage
    .from('portfolio-images')
    .getPublicUrl(fileName)

  return urlData.publicUrl
}
