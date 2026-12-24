/**
 * Phone check shared by every form and by /api/contact, so the browser and the
 * server can never disagree. Accepts any country's formatting — "+1 (555)
 * 123-4567", "555.123.4567", "+91 90822 07416" — by counting DIGITS rather than
 * characters. 15 digits is the E.164 maximum.
 */
export function isValidPhone(value: string): boolean {
    const phone = value.trim()
    if (!/^\+?[0-9\s\-.()]+$/.test(phone)) return false
    const digits = phone.replace(/\D/g, '').length
    return digits >= 7 && digits <= 15
}
