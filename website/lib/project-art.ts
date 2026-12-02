import type { ArtRecipe } from "@/components/GlassFolder";

export const mednowArt: ArtRecipe = {
  style: "streak", colors: ["#041c12", "#07572e", "#16a461", "#72df9b", "#0c7846"],
  scale: 0.7, warp: 1.6, angle: -0.5, gloss: 0.3,
};
export const filmArt: ArtRecipe[] = [
  { style: "marble", colors: ["#11091f", "#37205b", "#7944ba", "#bb8be6", "#432364"], scale: 0.7, warp: 3, gloss: 0.4 },
  { style: "streak", colors: ["#331204", "#943307", "#ec6a17", "#ffc17c", "#bc4b10"], scale: 0.7, warp: 1.8, angle: -0.4, gloss: 0.35 },
  { style: "marble", colors: ["#08080a", "#171014", "#650c17", "#b51d2b", "#ec3c44", "#110b0d"], scale: 0.7, warp: 3.2, gloss: 0.4, veins: 0.5 },
];
export const cretoxArt: ArtRecipe = {
  style: "streak", colors: ["#321004", "#943307", "#ff6a00", "#ffb36b", "#bc4b10"],
  scale: 0.7, warp: 1.6, angle: 0.35, gloss: 0.3,
};

export const filmFolderArt: ArtRecipe = {
  style: "marble",
  colors: ["#110b17", "#6736a1", "#bc88dc", "#f49a3d", "#a1391a", "#91182b", "#09090b"],
  scale: 0.65, warp: 3.4, angle: -0.4, gloss: 0.4, veins: 0.25,
};
