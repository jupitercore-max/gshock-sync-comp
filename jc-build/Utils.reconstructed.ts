export default class Utils {
  static toHex(n: number): string {
    return ('0' + (n & 0xff).toString(16)).slice(-2).toUpperCase()
  }

  static bytesToHex(bytes: Uint8Array): string {
    return Array.from(bytes).map(b => Utils.toHex(b)).join(' ')
  }

  static toHexStr(bytes: Uint8Array): string {
    return Array.from(bytes).map(b => Utils.toHex(b)).join('')
  }

  static hexToBytes(hex: string): Uint8Array {
    const clean = hex.replace(/[^0-9a-fA-F]/g, '')
    const out = new Uint8Array(clean.length / 2)
    for (let i = 0; i < out.length; i++) {
      out[i] = parseInt(clean.substr(i * 2, 2), 16)
    }
    return out
  }

  static byteArrayOfInts(ints: number[]): Uint8Array {
    return new Uint8Array(ints.map(i => i & 0xff))
  }

  static toByteArray(str: string): Uint8Array {
    return new Uint8Array(Array.from(str).map(c => c.charCodeAt(0) & 0xff))
  }

  static toAsciiString(bytes: Uint8Array): string {
    return Array.from(bytes).map(b => String.fromCharCode(b)).join('')
  }

  static toCompactString(bytes: Uint8Array): string {
    return Utils.toAsciiString(bytes).replace(/\u0000.*$/, '')
  }

  static toIntArray(bytes: Uint8Array): number[] {
    return Array.from(bytes)
  }

  static trimNonAsciiCharacters(s: string): string {
    let out = ''
    for (const c of s) {
      const code = c.charCodeAt(0)
      if (code >= 32 && code < 127) out += c
    }
    return out.trim()
  }
}
