import { describe, it, expect } from 'vitest'
import { calculerFacture } from '../src/facture.js'

describe('calculerFacture', () => {
  const panier = [
    { prix: 20, quantite: 2 },
    { prix: 15, quantite: 1 }
  ]

  it('calcule la facture sans option', () => {
    expect(calculerFacture(panier)).toEqual({
      sousTotal: 55,
      apresRemise: 55,
      frais: 0,
      total: 55
    })
  })

  it('applique le code MOINS5', () => {
    expect(calculerFacture(panier, { code: 'MOINS5' })).toEqual({
      sousTotal: 55,
      apresRemise: 50,
      frais: 0,
      total: 50
    })
  })

  it('applique le code BIENVENUE10 et recalcule les frais de livraison', () => {
    expect(calculerFacture(panier, { code: 'BIENVENUE10' })).toEqual({
      sousTotal: 55,
      apresRemise: 49.5,
      frais: 4.9,
      total: 54.4
    })
  })

  it('applique la livraison express', () => {
    expect(calculerFacture(panier, { express: true })).toEqual({
      sousTotal: 55,
      apresRemise: 55,
      frais: 9.9,
      total: 64.9
    })
  })

  it('calcule la facture pour un panier vide', () => {
    expect(calculerFacture([])).toEqual({
      sousTotal: 0,
      apresRemise: 0,
      frais: 4.9,
      total: 4.9
    })
  })
})