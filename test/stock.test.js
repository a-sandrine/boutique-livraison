import { describe, it, expect } from 'vitest'
import { verifierStock } from '../src/stock.js'

describe('verifierStock', () => {
  const stock = { 'TSHIRT-01': 5, 'MUG-02': 0 }

  it('renvoie true lorsque la quantité demandée est disponible', () => {
    expect(verifierStock(stock, 'TSHIRT-01', 3)).toBe(true)
  })

  it('renvoie true lorsque la quantité demandée égale exactement le stock', () => {
    expect(verifierStock(stock, 'TSHIRT-01', 5)).toBe(true)
  })

  it('renvoie false lorsque la quantité demandée dépasse le stock', () => {
    expect(verifierStock(stock, 'TSHIRT-01', 6)).toBe(false)
    expect(verifierStock(stock, 'MUG-02', 1)).toBe(false)
  })

  it('lève une erreur lorsque le produit est absent du stock', () => {
    expect(() => verifierStock(stock, 'INCONNU-99', 1)).toThrow('Produit inconnu')
  })

  it('lève une erreur pour une quantité nulle, négative ou décimale', () => {
    expect(() => verifierStock(stock, 'TSHIRT-01', 0)).toThrow('Quantité invalide')
    expect(() => verifierStock(stock, 'TSHIRT-01', -2)).toThrow('Quantité invalide')
    expect(() => verifierStock(stock, 'TSHIRT-01', 1.5)).toThrow('Quantité invalide')
  })
})