/**
 * Full circle in radians (`2π`).
 */
export const PI2 = Math.PI * 2;

/**
 * Internal symbol for atomic 2D vector assignment (e.g., so link  `ArrayProxyVec2` fires `onChange` once).
 */
export const SET_2D = Symbol("set2D");

/**
 * Internal symbol for atomic 3D vector assignment (e.g., so `ArrayProxyVec3` fires `onChange` once).
 */
export const SET_3D = Symbol("set3D");

/**
 * Internal symbol for atomic 4D vector assignment (e.g., so `ArrayProxyVec4` fires `onChange` once).
 */
export const SET_4D = Symbol("set4D");
