export const shippingConfig = {
  mode: 'city-based' as 'flat' | 'city-based',
  flatRate: 350,
  cityRates: {
    Karachi: 300,
    Lahore: 250,
    Islamabad: 250,
    Rawalpindi: 250,
    Faisalabad: 300,
    Multan: 325
  }
};

export function getShippingRate(city: string) {
  if (shippingConfig.mode === 'flat') return shippingConfig.flatRate;
  return shippingConfig.cityRates[city as keyof typeof shippingConfig.cityRates] ?? shippingConfig.flatRate;
}
