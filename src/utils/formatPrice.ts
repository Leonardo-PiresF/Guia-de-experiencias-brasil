/** Formata um preço em reais. null = gratuito ou não se aplica à categoria. */
export function formatPrice(price: number | null): string {
  if (price === null) return 'Gratuito';
  if (price === 0) return 'Gratuito';
  return `R$ ${price.toLocaleString('pt-BR')}`;
}
