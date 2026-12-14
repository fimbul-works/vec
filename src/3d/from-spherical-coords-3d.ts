import type { Vec3DLike, Vec3Like } from "./types.js";
import { write3D } from "./utils/write-3d.js";

/**
 * Creates a 3D vector from spherical coordinates `(theta, phi, magnitude)`.
 * @param theta - Polar angle from the positive z-axis in radians.
 * @param phi - Azimuthal angle in the xy-plane in radians.
 * @param magnitude - Vector magnitude / radius (default: `1`).
 * @returns A new `Vec3Like`.
 */
export function fromSphericalCoords3D(theta: number, phi: number, magnitude?: number): Vec3Like;
/**
 * Writes a 3D vector computed from spherical coordinates `(theta, phi, magnitude)` into `out`.
 * @param theta - Polar angle from the positive z-axis in radians.
 * @param phi - Azimuthal angle in the xy-plane in radians.
 * @param magnitude - Vector magnitude / radius (defaults to `1` when `undefined`).
 * @param out - Target vector to receive the result.
 * @returns The `out` vector.
 */
export function fromSphericalCoords3D<TOut extends Vec3DLike>(
  theta: number,
  phi: number,
  magnitude: number | undefined,
  out: TOut,
): TOut;
/**
 * Creates a 3D vector from spherical coordinates `(theta, phi, magnitude)`.
 * @param theta - Polar angle from the positive z-axis in radians.
 * @param phi - Azimuthal angle in the xy-plane in radians.
 * @param magnitude - Vector magnitude / radius (defaults to `1` when `undefined`).
 * @param out - Optional target vector to receive the result.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function fromSphericalCoords3D<TOut extends Vec3DLike>(
  theta: number,
  phi: number,
  magnitude: number = 1,
  out?: TOut,
): Vec3Like | TOut {
  const sinTheta = Math.sin(theta);
  return write3D(
    magnitude * sinTheta * Math.cos(phi),
    magnitude * sinTheta * Math.sin(phi),
    magnitude * Math.cos(theta),
    out,
  );
}
