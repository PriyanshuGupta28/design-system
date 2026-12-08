/** Libraries used by the /examples demos that ship no type declarations. */
declare module "react-payment-inputs";
declare module "react-payment-inputs/images" {
  export type CardImages = Record<string, unknown>;
  const images: CardImages;
  export default images;
}
