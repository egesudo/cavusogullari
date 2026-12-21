/** Ana sayfadaki canlı pastanın seçimleri, Özel gün pastası formuna taşınır. Yalnızca bellekte durur: adres satırına ve cihaza yazılmaz. */
export interface CakeDraft {
  occasion: string
  guests: string
  inscription: string
}

let draft: CakeDraft | null = null

export const saveDraft = (d: CakeDraft) => void (draft = d)

export const readDraft = () => draft
/** Form bir kez kullanınca silinir, sonraki ziyarette boş başlar */
export const clearDraft = () => void (draft = null)
