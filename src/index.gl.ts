import { GLVec2, setVec2Constructor } from "./2d/index.js";
import { GLVec3, setVec3Constructor } from "./3d/index.js";
import { GLVec4, setVec4Constructor } from "./4d/index.js";

setVec2Constructor(GLVec2);
setVec3Constructor(GLVec3);
setVec4Constructor(GLVec4);

export * from "./index.js";
