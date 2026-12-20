import { business, known } from '../data'
import { addressLine } from './maps'

const { title, taxNo, mersis } = business.legal

/** Yasal unvan, vergi no ve MERSİS. İşletmeden gelene kadar boştur, sitede görünmez. */
export const legalLines = [known(title), known(taxNo) && `Vergi no: ${taxNo}`, known(mersis) && `MERSİS: ${mersis}`].filter((x) => x !== undefined)

/** Satıcı ve veri sorumlusu bilgisi */
export const sellerLines = [business.name, ...legalLines, `Adres: ${addressLine}`, `Telefon ve WhatsApp: ${business.phoneDisplay}`]
