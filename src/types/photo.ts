export type CommunityPhoto = {
  id: string
  imageUrl: string
  originalName: string
  author: string
  location?: string
  caption: string
  date: string
}

export const STORAGE_KEY = "community_photos"

export function loadPhotos(): CommunityPhoto[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

export function savePhotos(photos: CommunityPhoto[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(photos))
}

export function addPhoto(photo: CommunityPhoto): void {
  const photos = loadPhotos()
  const updated = [photo, ...photos]
  savePhotos(updated)
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 5)
}