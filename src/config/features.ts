export const features = {
  enquiryForm: true,
  whatsappContact: process.env.ENABLE_WHATSAPP_CONTACT === "true",
  sellYourCar: false,
  brandShowcase: false,
  testimonials: false,
  heroVideo: false,
  analytics: false,
  vehicleCatalogue: false,
  vehicleDetails: false,
  vehiclePricing: false,
} as const;
