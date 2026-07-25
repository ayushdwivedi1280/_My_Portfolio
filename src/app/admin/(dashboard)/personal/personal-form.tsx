'use client'

import { useState, useCallback } from 'react'
import { updatePersonalInfo } from './actions'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import Cropper from 'react-easy-crop'
import { getCroppedImg } from '@/lib/cropImage'

export function PersonalForm({ data }: { data: any }) {
  const [imageSrc, setImageSrc] = useState<string | null>(null)
  const [crop, setCrop] = useState({ x: 0, y: 0 })
  const [zoom, setZoom] = useState(1)
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null)
  const [croppedImageBlob, setCroppedImageBlob] = useState<Blob | null>(null)
  const [croppedImageUrl, setCroppedImageUrl] = useState<string | null>(null)
  const [isCropping, setIsCropping] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const onCropComplete = useCallback((croppedArea: any, croppedAreaPixels: any) => {
    setCroppedAreaPixels(croppedAreaPixels)
  }, [])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0]
      const reader = new FileReader()
      reader.addEventListener('load', () => {
        setImageSrc(reader.result?.toString() || null)
        setIsCropping(true)
      })
      reader.readAsDataURL(file)
    }
  }

  const handleCropSave = async () => {
    try {
      if (!imageSrc || !croppedAreaPixels) return
      const croppedImage = await getCroppedImg(imageSrc, croppedAreaPixels)
      if (croppedImage) {
        setCroppedImageBlob(croppedImage)
        setCroppedImageUrl(URL.createObjectURL(croppedImage))
        setIsCropping(false)
      }
    } catch (e) {
      console.error(e)
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    const formData = new FormData(e.currentTarget)
    
    // Replace the raw file with the cropped blob if it exists
    if (croppedImageBlob) {
      formData.set('avatar_file', croppedImageBlob, 'avatar.jpg')
    }

    try {
      await updatePersonalInfo(formData)
      alert("Profile updated successfully!")
    } catch (err) {
      console.error(err)
      alert("Failed to update profile.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <Card className="bg-zinc-900 border-zinc-800 text-zinc-50 max-w-3xl">
        <CardHeader>
          <CardTitle>Profile Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form key={JSON.stringify(data)} onSubmit={handleSubmit} className="space-y-6">
            
            <div className="flex gap-6 items-center">
              <div className="w-24 h-24 rounded-full bg-zinc-800 border border-zinc-700 overflow-hidden flex-shrink-0 relative">
                {croppedImageUrl ? (
                   <img src={croppedImageUrl} alt="Avatar" className="w-full h-full object-cover" />
                ) : data?.profile?.avatar_url ? (
                  <img src={data.profile.avatar_url} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-zinc-500 text-xs">No Image</div>
                )}
              </div>
              <div className="flex-1 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="avatar_file">Upload New Picture (Drag & Crop)</Label>
                  <Input 
                    id="avatar_file" 
                    type="file" 
                    accept="image/*" 
                    onChange={handleFileChange}
                    className="bg-zinc-800 border-zinc-700 file:text-zinc-50 file:bg-zinc-700 hover:file:bg-zinc-600 file:border-0 file:rounded-md file:px-4 file:py-1 file:mr-4 cursor-pointer" 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="avatar_url" className="text-zinc-400">OR paste an Image URL (Bypasses cropper)</Label>
                  <Input id="avatar_url" name="avatar_url" defaultValue={data?.profile?.avatar_url || ''} className="bg-zinc-800 border-zinc-700" placeholder="https://example.com/my-photo.jpg" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="avatar_size">Avatar Size</Label>
                <select 
                  id="avatar_size" 
                  name="avatar_size" 
                  defaultValue={data?.profile?.avatar_size || 'md'} 
                  className="flex h-10 w-full rounded-md border bg-zinc-800 border-zinc-700 px-3 py-2 text-sm text-zinc-50 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                >
                  <option value="sm">Small</option>
                  <option value="md">Medium (Default)</option>
                  <option value="lg">Large</option>
                  <option value="xl">Extra Large</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="avatar_fit">Image Fit</Label>
                <select 
                  id="avatar_fit" 
                  name="avatar_fit" 
                  defaultValue={data?.profile?.avatar_fit || 'cover'} 
                  className="flex h-10 w-full rounded-md border bg-zinc-800 border-zinc-700 px-3 py-2 text-sm text-zinc-50 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                >
                  <option value="cover">Cover (Fills circle, crops edges)</option>
                  <option value="contain">Contain (Shows full image, leaves empty space)</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="full_name">Full Name</Label>
              <Input id="full_name" name="full_name" required defaultValue={data?.profile?.full_name || ''} className="bg-zinc-800 border-zinc-700" placeholder="e.g. Ayush Dwivedi" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="greeting">Greeting Phrase</Label>
              <Input id="greeting" name="greeting" defaultValue={data?.hero?.greeting || ''} className="bg-zinc-800 border-zinc-700" placeholder="e.g. Hi," />
            </div>

            <div className="space-y-2">
              <Label htmlFor="roles">Roles / Job Titles (Comma separated)</Label>
              <Input id="roles" name="roles" defaultValue={data?.hero?.roles?.join(', ') || ''} className="bg-zinc-800 border-zinc-700" placeholder="e.g. Data Analyst, Machine Learning Engineer" />
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="resume_file">Upload Resume (PDF)</Label>
                <Input id="resume_file" name="resume_file" type="file" accept=".pdf,.doc,.docx" className="bg-zinc-800 border-zinc-700 cursor-pointer text-zinc-400 file:text-zinc-300 file:bg-zinc-700 hover:file:bg-zinc-600 transition-colors" />
                <p className="text-xs text-zinc-500">Choosing a file will upload it and automatically override the link below.</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="resume_url">Or provide a link to your resume</Label>
                <Input id="resume_url" name="resume_url" type="url" defaultValue={data?.hero?.resume_url || ''} className="bg-zinc-800 border-zinc-700" placeholder="https://drive.google.com/..." />
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-zinc-800">
              <h3 className="text-lg font-medium text-zinc-100">Social Links</h3>
              <p className="text-sm text-zinc-400">Add your profile URLs to show them on your portfolio.</p>
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="github_url">GitHub Profile URL</Label>
                  <Input id="github_url" name="github_url" type="url" defaultValue={data?.socials?.github || ''} className="bg-zinc-800 border-zinc-700" placeholder="https://github.com/..." />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="linkedin_url">LinkedIn Profile URL</Label>
                  <Input id="linkedin_url" name="linkedin_url" type="url" defaultValue={data?.socials?.linkedin || ''} className="bg-zinc-800 border-zinc-700" placeholder="https://linkedin.com/in/..." />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="leetcode_url">LeetCode Profile URL</Label>
                  <Input id="leetcode_url" name="leetcode_url" type="url" defaultValue={data?.socials?.leetcode || ''} className="bg-zinc-800 border-zinc-700" placeholder="https://leetcode.com/u/..." />
                </div>
              </div>
            </div>

            <Button type="submit" disabled={isSubmitting} className="w-full bg-cyan-600 hover:bg-cyan-700 text-white">
              {isSubmitting ? 'Saving...' : 'Save Changes'}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Cropper Modal */}
      {isCropping && imageSrc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl w-full max-w-lg shadow-2xl relative">
            <h3 className="text-xl font-bold text-zinc-100 mb-4">Crop Your Picture</h3>
            
            <div className="relative h-64 w-full bg-zinc-950 rounded-lg overflow-hidden mb-6">
              <Cropper
                image={imageSrc}
                crop={crop}
                zoom={zoom}
                aspect={1}
                cropShape="round"
                showGrid={false}
                onCropChange={setCrop}
                onCropComplete={onCropComplete}
                onZoomChange={setZoom}
              />
            </div>
            
            <div className="space-y-2 mb-6">
              <Label className="text-zinc-400 text-sm">Zoom</Label>
              <input
                type="range"
                value={zoom}
                min={1}
                max={3}
                step={0.1}
                aria-labelledby="Zoom"
                onChange={(e) => setZoom(Number(e.target.value))}
                className="w-full accent-cyan-500"
              />
            </div>

            <div className="flex justify-end gap-3">
              <Button type="button" variant="ghost" onClick={() => setIsCropping(false)}>Cancel</Button>
              <Button type="button" onClick={handleCropSave} className="bg-cyan-600 hover:bg-cyan-700 text-white">
                Save Crop
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
