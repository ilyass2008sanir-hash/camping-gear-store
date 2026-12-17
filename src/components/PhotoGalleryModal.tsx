import { useState, useEffect } from "react"
import { FaTimes, FaChevronLeft, FaChevronRight, FaCamera } from "react-icons/fa"
import { type CommunityPhoto, loadPhotos, addPhoto, generateId } from "../types/photo"

type PhotoUploadModalProps = {
  isOpen: boolean
  onClose: () => void
  onPhotoAdded: () => void
}

type PreviewModalProps = {
  photo: CommunityPhoto
  onClose: () => void
}

const StarterPhotos: CommunityPhoto[] = [
  {
    id: "starter-1",
    imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80",
    originalName: "Aurore boréale",
    author: "Youssef",
    location: "Tafraoute, Atlas",
    caption: "Une nuit magique sous les étoiles, avec l'aurore boréale qui vient caresser le ciel",
    date: "15 juillet 2024"
  },
  {
    id: "starter-2",
    imageUrl: "https://images.unsplash.com/photo-1528156163617-f32d4f4c5d1e?auto=format&fit=crop&w=800&q=80",
    originalName: "Bivouac au creux",
    author: "Amina",
    location: "Oualidia",
    caption: "Notre coin de paradis établi au pied des collines",
    date: "22 juin 2024"
  },
  {
    id: "starter-3",
    imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80",
    originalName: "Feu de camp",
    author: "Hassan",
    location: "Ifrane",
    caption: "Des histoires autour du feu, des rêves dans les branches",
    date: "8 août 2024"
  },
  {
    id: "starter-4",
    imageUrl: "https://images.unsplash.com/photo-1516893623281-98535aaa2205?auto=format&fit=crop&w=800&q=80",
    originalName: "Sentier en forêt",
    author: "Fatima",
    location: "Forêt de Maâmora",
    caption: "Marche silencieuse entre les oliviers anciens",
    date: "3 septembre 2024"
  },
  {
    id: "starter-5",
    imageUrl: "https://images.unsplash.com/photo-1607194383665-b75c341d03d0?auto=format&fit=crop&w=800&q=80",
    originalName: "Vue panoramique",
    author: "Oumar",
    location: "Chefchaouen",
    caption: "Les ruelles bleues et leurs ombres",
    date: "12 août 2024"
  }
]

export const PhotoGalleryModal = ({ isOpen, onClose, onPhotoAdded }: PhotoUploadModalProps) => {
  const [photos, setPhotos] = useState<CommunityPhoto[]>([])
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState<number | null>(null)
  const [showUpload, setShowUpload] = useState(false)
  const [previewUrl, setPreviewUrl] = useState<string>("")
  const [uploadForm, setUploadForm] = useState({
    author: "",
    location: "",
    caption: ""
  })
  const [selectedFile, setSelectedFile] = useState<File | null>(null)

  useEffect(() => {
    if (isOpen) {
      const stored = loadPhotos()
      const combined = [...StarterPhotos, ...stored]
      setPhotos(combined)
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) {
      setShowUpload(false)
      setSelectedFile(null)
      setUploadForm({ author: "", location: "", caption: "" })
      setPreviewUrl("")
    }
  }, [isOpen])

  if (!isOpen) return null

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && file.type.startsWith("image/")) {
      setSelectedFile(file)
      const reader = new FileReader()
      reader.onload = () => {
        setPreviewUrl(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = () => {
    if (!selectedFile || !uploadForm.author.trim()) return

    const reader = new FileReader()
    reader.onload = () => {
      const newPhoto: CommunityPhoto = {
        id: generateId(),
        imageUrl: reader.result as string,
        originalName: selectedFile.name,
        author: uploadForm.author.trim(),
        location: uploadForm.location.trim() || undefined,
        caption: uploadForm.caption.trim(),
        date: new Date().toLocaleDateString('fr-FR', {
          day: 'long',
          month: 'long',
          year: 'numeric'
        })
      }

      addPhoto(newPhoto)
      onPhotoAdded?.()
      setShowUpload(false)
      setPhotos([...StarterPhotos, ...loadPhotos()])
    }
    reader.readAsDataURL(selectedFile)
  }

  const openPhoto = (index: number) => {
    setCurrentPhotoIndex(index)
  }

  const closePhoto = () => {
    setCurrentPhotoIndex(null)
  }

  const goToNext = () => {
    if (currentPhotoIndex !== null) {
      setCurrentPhotoIndex((currentPhotoIndex + 1) % photos.length)
    }
  }

  const goToPrev = () => {
    if (currentPhotoIndex !== null) {
      setCurrentPhotoIndex((currentPhotoIndex - 1 + photos.length) % photos.length)
    }
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen pt-4 pb-20 px-4 bg-black/50">
        <div className="relative bg-card rounded-xl max-w-4xl w-full mx-auto shadow-xl border border-border">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 bg-white/80 hover:bg-white rounded-full p-2 transition-colors"
          >
            <FaTimes className="text-slate-600" />
          </button>

          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-foreground">Galerie Camping & Nature</h2>
              <button
                onClick={() => setShowUpload(true)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-forest-500 text-white font-medium hover:bg-forest-600 transition-colors"
              >
                <FaCamera />
                Partager ma photo
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {photos.map((photo, index) => (
                <div
                  key={photo.id}
                  onClick={() => openPhoto(index)}
                  className="relative cursor-pointer rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <img
                    src={photo.imageUrl}
                    alt={photo.caption}
                    className="w-full aspect-square object-cover"
                  />
                  <div className="absolute inset-0 bg-black/30 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white text-sm font-medium">Voir</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {currentPhotoIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="relative bg-card rounded-xl max-w-2xl w-full mx-auto shadow-xl border border-border">
            <button
              onClick={closePhoto}
              className="absolute top-4 right-4 z-10 bg-white/80 hover:bg-white rounded-full p-2 transition-colors"
            >
              <FaTimes className="text-slate-600" />
            </button>

            <button
              onClick={goToPrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white rounded-full p-3 transition-colors"
            >
              <FaChevronLeft className="text-slate-600" />
            </button>

            <button
              onClick={goToNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white rounded-full p-3 transition-colors"
            >
              <FaChevronRight className="text-slate-600" />
            </button>

            <img
              src={photos[currentPhotoIndex].imageUrl}
              alt={photos[currentPhotoIndex].caption}
              className="w-full h-96 object-cover rounded-t-lg"
            />

            <div className="p-4">
              <p className="text-lg font-medium text-foreground">{photos[currentPhotoIndex].caption}</p>
              <div className="flex items-center gap-2 text-sm text-slate-500 mt-2">
                <span>Par {photos[currentPhotoIndex].author}</span>
                {photos[currentPhotoIndex].location && (
                  <>
                    <span>•</span>
                    <span>{photos[currentPhotoIndex].location}</span>
                  </>
                )}
                <span>•</span>
                <span>{photos[currentPhotoIndex].date}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {showUpload && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="relative bg-card rounded-xl max-w-md w-full mx-auto shadow-xl border border-border p-6">
            <button
              onClick={() => setShowUpload(false)}
              className="absolute top-4 right-4 text-slate-500 hover:text-slate-800"
            >
              <FaTimes />
            </button>

            <h3 className="text-xl font-bold text-foreground mb-4">Partager ma photo</h3>

            <div className="space-y-4">
              <div
                onClick={() => document.getElementById('photo-upload')?.click()}
                className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center cursor-pointer hover:border-forest-400 transition-colors"
              >
                <input
                  type="file"
                  id="photo-upload"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <FaCamera className="text-3xl text-slate-400 mx-auto mb-2" />
                <p className="text-slate-600">Cliquez pour sélectionner une photo</p>
                <p className="text-xs text-slate-400 mt-1">JPG, PNG, WebP</p>
              </div>

              {previewUrl && (
                <div>
                  <img
                    src={previewUrl}
                    alt="Aperçu"
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Prénom / Pseudo *</label>
                <input
                  type="text"
                  value={uploadForm.author}
                  onChange={(e) => setUploadForm({ ...uploadForm, author: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-forest-500"
                  placeholder="Votre nom"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Lieu (optionnel)</label>
                <input
                  type="text"
                  value={uploadForm.location}
                  onChange={(e) => setUploadForm({ ...uploadForm, location: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-forest-500"
                  placeholder="Ex: Parc de Toubkal, Forêt de Maâmora"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Légende / Avis *</label>
                <textarea
                  value={uploadForm.caption}
                  onChange={(e) => setUploadForm({ ...uploadForm, caption: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-forest-500"
                  placeholder="Décrivez votre moment de camping..."
                  rows={3}
                />
              </div>

              <button
                onClick={handleSubmit}
                disabled={!selectedFile || !uploadForm.author.trim() || !uploadForm.caption.trim()}
                className="w-full py-3 rounded-lg bg-forest-500 text-white font-semibold hover:bg-forest-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Ajouter à la galerie
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}