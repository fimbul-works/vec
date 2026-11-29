# @fimbul-works/vec

## Classes

### ArrayProxyVec2

Proxying 2D vector backed by an interleaved array or TypedArray.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` *extends* [`ProxyArrayVectorTarget`](#proxyarrayvectortarget) |

#### Implements

- [`Vec2Like`](#vec2like)
- [`Settable2D`](#settable2d)

#### Constructors

##### Constructor

```ts
new ArrayProxyVec2<T>(
   target, 
   offset, 
   gap?, 
   options?
): ArrayProxyVec2<T>;
```

Creates a new `ArrayProxyVec2` instance.

###### Parameters

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `target` | `T` | `undefined` | The target array. |
| `offset` | `number` | `undefined` | The offset in the array. |
| `gap?` | `number` | `0` | Gap between components (stride). |
| `options?` | [`ArrayProxyVec2Options`](#arrayproxyvec2options)\<`T`\> | `{}` | Optional configuration (`defaultValue`, `onChange`). |

###### Returns

[`ArrayProxyVec2`](#arrayproxyvec2)\<`T`\>

###### Throws

Error when `offset` is negative or not an integer.

###### Throws

Error when `gap` is negative or not an integer.

###### Throws

Error when the y-component index is out of target array bounds.

#### Properties

| Property | Modifier | Type | Description |
| ------ | ------ | ------ | ------ |
| <a id="property-onchange"></a> `onChange?` | `public` | (`v`) => `void` | Callback to be invoked whenever properties change. |

#### Accessors

##### angleX

###### Get Signature

```ts
get angleX(): number;
```

Gets the angle between the vector and the positive x-axis in radians.

###### Returns

`number`

The angle in radians, always in the range `[0, 2π)`.

###### Set Signature

```ts
set angleX(phi): void;
```

Sets the angle between the vector and the positive x-axis, maintaining the vector's magnitude.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `phi` | `number` | The new angle in radians. |

###### Returns

`void`

###### Implementation of

[`Vec2Like`](#vec2like).[`angleX`](#property-anglex)

##### angleY

###### Get Signature

```ts
get angleY(): number;
```

Gets the angle between the vector and the positive y-axis in radians.

###### Returns

`number`

The angle in radians, always in the range `[0, 2π)`.

###### Set Signature

```ts
set angleY(phi): void;
```

Sets the angle between the vector and the positive y-axis, maintaining the vector's magnitude.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `phi` | `number` | The new angle in radians. |

###### Returns

`void`

###### Implementation of

[`Vec2Like`](#vec2like).[`angleY`](#property-angley)

##### indexRange

###### Get Signature

```ts
get indexRange(): readonly [number, number];
```

Range of min and max component indices.

###### Returns

readonly \[`number`, `number`\]

##### magnitude

###### Get Signature

```ts
get magnitude(): number;
```

Gets the magnitude (length) of the vector.

###### Returns

`number`

The magnitude of the vector.

###### Set Signature

```ts
set magnitude(m): void;
```

Sets the magnitude (length) of the vector, maintaining its direction.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `m` | `number` | The new magnitude. |

###### Returns

`void`

###### Implementation of

[`Vec2Like`](#vec2like).[`magnitude`](#property-magnitude)

##### magnitudeSq

###### Get Signature

```ts
get magnitudeSq(): number;
```

Gets the squared magnitude of the vector.

###### Returns

`number`

The squared magnitude of the vector.

###### Implementation of

[`Vec2Like`](#vec2like).[`magnitudeSq`](#property-magnitudesq)

##### offset

###### Get Signature

```ts
get offset(): number;
```

Get the current offset in the target array.

###### Returns

`number`

###### Set Signature

```ts
set offset(offset): void;
```

Set a new offset in the current target array.

###### Throws

Error when `offset` is negative or not an integer.

###### Throws

Error when the y-component index is out of target bounds.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `offset` | `number` | The offset in the array. |

###### Returns

`void`

##### x

###### Get Signature

```ts
get x(): number;
```

Gets the x-component of the vector.

###### Returns

`number`

The x-component.

###### Set Signature

```ts
set x(x): void;
```

Sets the x-component of the vector.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `x` | `number` | The new x-component. |

###### Returns

`void`

###### Implementation of

[`Vec2Like`](#vec2like).[`x`](#property-x-3)

##### xy

###### Get Signature

```ts
get xy(): ArrayVector2D;
```

Gets a copy of the vector's components as a 2-element array.

###### Returns

[`ArrayVector2D`](#arrayvector2d)

A tuple `[x, y]`.

###### Set Signature

```ts
set xy(xy): void;
```

Sets both components of the vector at once.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `xy` | [`ArrayVector2D`](#arrayvector2d) | An array containing the new x and y components. |

###### Returns

`void`

###### Implementation of

[`Vec2Like`](#vec2like).[`xy`](#property-xy)

##### y

###### Get Signature

```ts
get y(): number;
```

Gets the y-component of the vector.

###### Returns

`number`

The y-component.

###### Set Signature

```ts
set y(y): void;
```

Sets the y-component of the vector.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `y` | `number` | The new y-component. |

###### Returns

`void`

###### Implementation of

[`Vec2Like`](#vec2like).[`y`](#property-y-3)

#### Methods

##### \[iterator\]()

```ts
[iterator](): IterableIterator<number>;
```

Iterator over this vector's components.

###### Returns

`IterableIterator`\<`number`\>

###### Yields

The x and y components of the vector.

###### Implementation of

[`Vec2Like`](#vec2like).[`[iterator]`](#iterator-9)

##### \[SET\_2D\]()

```ts
[SET_2D](x, y): void;
```

Atomically updates both components and triggers `onChange` once if either changed.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `x` | `number` | The new x-component. |
| `y` | `number` | The new y-component. |

###### Returns

`void`

###### Implementation of

[`Settable2D`](#settable2d).[`[SET_2D]`](#set_2d-1)

##### apply()

```ts
apply<TArgs>(fn, ...args): this;
```

Applies a 2D vector operation in-place, passing `this` as both the input and `out` argument.

###### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-targs"></a> `TArgs` *extends* `unknown`[] |

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `fn` | (`v`, ...`args`) => [`Vec2DLike`](#vec2dlike) | The vector operation function to apply. |
| ...`args` | `NoInfer`\<`TArgs`\> | Additional arguments required by `fn` (excluding `out`). |

###### Returns

`this`

`this` instance for method chaining.

###### Implementation of

[`Vec2Like`](#vec2like).[`apply`](#apply-9)

##### bind()

```ts
bind(
   target, 
   offset, 
   gap
): void;
```

Set the proxy target, offset, and gap.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `target` | `T` | The target array. |
| `offset` | `number` | The offset in the array. |
| `gap` | `number` | The gap (stride) between components. |

###### Returns

`void`

###### Throws

Error when `offset` is negative or not an integer.

###### Throws

Error when `gap` is negative or not an integer.

###### Throws

Error when the y-component index is out of target array bounds.

##### toJSON()

```ts
toJSON(): XYObject;
```

Serializes the vector to a JSON-friendly format.

###### Returns

[`XYObject`](#xyobject)

A plain object with `x` and `y` properties.

###### Implementation of

[`Vec2Like`](#vec2like).[`toJSON`](#tojson-9)

##### toObject()

```ts
toObject(): XYObject;
```

Converts the vector to a plain object.

###### Returns

[`XYObject`](#xyobject)

An object with `x` and `y` properties.

###### Implementation of

[`Vec2Like`](#vec2like).[`toObject`](#toobject-9)

##### toString()

```ts
toString(): string;
```

Returns a string representation of the vector.

###### Returns

`string`

A string in the format `"ArrayProxyVec2(x, y)"`.

###### Implementation of

[`Vec2Like`](#vec2like).[`toString`](#tostring-9)

***

### ArrayProxyVec3

Proxying 3D vector backed by an interleaved array or TypedArray.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-1"></a> `T` *extends* [`ProxyArrayVectorTarget`](#proxyarrayvectortarget) |

#### Implements

- [`Vec3Like`](#vec3like)
- [`Settable3D`](#settable3d)

#### Constructors

##### Constructor

```ts
new ArrayProxyVec3<T>(
   target, 
   offset, 
   gap?, 
   options?
): ArrayProxyVec3<T>;
```

Creates a new `ArrayProxyVec3` instance.

###### Parameters

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `target` | `T` | `undefined` | The target array. |
| `offset` | `number` | `undefined` | The offset in the array. |
| `gap?` | `number` | `0` | Gap between components (stride). |
| `options?` | [`ArrayProxyVec3Options`](#arrayproxyvec3options)\<`T`\> | `{}` | Optional configuration (`defaultValue`, `onChange`). |

###### Returns

[`ArrayProxyVec3`](#arrayproxyvec3)\<`T`\>

###### Throws

Error when `offset` is negative or not an integer.

###### Throws

Error when `gap` is negative or not an integer.

###### Throws

Error when the z-component index is out of target array bounds.

#### Properties

| Property | Modifier | Type | Description |
| ------ | ------ | ------ | ------ |
| <a id="property-onchange-1"></a> `onChange?` | `public` | (`v`) => `void` | Callback to be invoked whenever properties change. |

#### Accessors

##### angleX

###### Get Signature

```ts
get angleX(): number;
```

Gets the angle between the vector and the positive x-axis in radians.

###### Returns

`number`

The angle in radians in the range `[0, π]`.

###### Implementation of

[`Vec3Like`](#vec3like).[`angleX`](#property-anglex-1)

##### angleY

###### Get Signature

```ts
get angleY(): number;
```

Gets the angle between the vector and the positive y-axis in radians.

###### Returns

`number`

The angle in radians in the range `[0, π]`.

###### Implementation of

[`Vec3Like`](#vec3like).[`angleY`](#property-angley-1)

##### angleZ

###### Get Signature

```ts
get angleZ(): number;
```

Gets the angle between the vector and the positive z-axis in radians.

###### Returns

`number`

The angle in radians in the range `[0, π]`.

###### Implementation of

[`Vec3Like`](#vec3like).[`angleZ`](#property-anglez)

##### indexRange

###### Get Signature

```ts
get indexRange(): readonly [number, number];
```

Range of min and max component indices.

###### Returns

readonly \[`number`, `number`\]

##### magnitude

###### Get Signature

```ts
get magnitude(): number;
```

Gets the magnitude (length) of the vector.

###### Returns

`number`

The magnitude of the vector.

###### Set Signature

```ts
set magnitude(m): void;
```

Sets the magnitude (length) of the vector, maintaining its direction.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `m` | `number` | The new magnitude. |

###### Returns

`void`

###### Implementation of

[`Vec3Like`](#vec3like).[`magnitude`](#property-magnitude-1)

##### magnitudeSq

###### Get Signature

```ts
get magnitudeSq(): number;
```

Gets the squared magnitude of the vector.

###### Returns

`number`

The squared magnitude of the vector.

###### Implementation of

[`Vec3Like`](#vec3like).[`magnitudeSq`](#property-magnitudesq-1)

##### offset

###### Get Signature

```ts
get offset(): number;
```

Get the current offset in the target array.

###### Returns

`number`

###### Set Signature

```ts
set offset(offset): void;
```

Set a new offset in the current target array.

###### Throws

Error when `offset` is negative or not an integer.

###### Throws

Error when the z-component index is out of target bounds.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `offset` | `number` | The offset in the array. |

###### Returns

`void`

##### x

###### Get Signature

```ts
get x(): number;
```

Gets the x-component of the vector.

###### Returns

`number`

The x-component.

###### Set Signature

```ts
set x(x): void;
```

Sets the x-component of the vector.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `x` | `number` | The new x-component. |

###### Returns

`void`

###### Implementation of

[`Vec3Like`](#vec3like).[`x`](#property-x-4)

##### xyz

###### Get Signature

```ts
get xyz(): ArrayVector3D;
```

Gets a copy of the vector's components as a 3-element array.

###### Returns

[`ArrayVector3D`](#arrayvector3d)

A tuple `[x, y, z]`.

###### Set Signature

```ts
set xyz(xyz): void;
```

Sets all components of the vector at once.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `xyz` | [`ArrayVector3D`](#arrayvector3d) | An array containing the new x, y, and z components. |

###### Returns

`void`

###### Implementation of

[`Vec3Like`](#vec3like).[`xyz`](#property-xyz)

##### y

###### Get Signature

```ts
get y(): number;
```

Gets the y-component of the vector.

###### Returns

`number`

The y-component.

###### Set Signature

```ts
set y(y): void;
```

Sets the y-component of the vector.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `y` | `number` | The new y-component. |

###### Returns

`void`

###### Implementation of

[`Vec3Like`](#vec3like).[`y`](#property-y-4)

##### z

###### Get Signature

```ts
get z(): number;
```

Gets the z-component of the vector.

###### Returns

`number`

The z-component.

###### Set Signature

```ts
set z(z): void;
```

Sets the z-component of the vector.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `z` | `number` | The new z-component. |

###### Returns

`void`

###### Implementation of

[`Vec3Like`](#vec3like).[`z`](#property-z-2)

#### Methods

##### \[iterator\]()

```ts
[iterator](): IterableIterator<number>;
```

Iterator over this vector's components.

###### Returns

`IterableIterator`\<`number`\>

###### Yields

The x, y, and z components of the vector.

###### Implementation of

[`Vec3Like`](#vec3like).[`[iterator]`](#iterator-10)

##### \[SET\_3D\]()

```ts
[SET_3D](
   x, 
   y, 
   z
): void;
```

Atomically updates all components and triggers `onChange` once if any changed.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `x` | `number` | The new x-component. |
| `y` | `number` | The new y-component. |
| `z` | `number` | The new z-component. |

###### Returns

`void`

###### Implementation of

[`Settable3D`](#settable3d).[`[SET_3D]`](#set_3d-1)

##### apply()

```ts
apply<TArgs>(fn, ...args): this;
```

Applies a 3D vector operation in-place, passing `this` as both the input and `out` argument.

###### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-targs-1"></a> `TArgs` *extends* `unknown`[] |

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `fn` | (`v`, ...`args`) => [`Vec3DLike`](#vec3dlike) | The vector operation function to apply. |
| ...`args` | `NoInfer`\<`TArgs`\> | Additional arguments required by `fn` (excluding `out`). |

###### Returns

`this`

`this` instance for method chaining.

###### Implementation of

[`Vec3Like`](#vec3like).[`apply`](#apply-10)

##### bind()

```ts
bind(
   target, 
   offset, 
   gap
): void;
```

Set the proxy target, offset, and gap.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `target` | `T` | The target array. |
| `offset` | `number` | The offset in the array. |
| `gap` | `number` | The gap (stride) between components. |

###### Returns

`void`

###### Throws

Error when `offset` is negative or not an integer.

###### Throws

Error when `gap` is negative or not an integer.

###### Throws

Error when the z-component index is out of target array bounds.

##### toJSON()

```ts
toJSON(): XYZObject;
```

Serializes the vector to a JSON-friendly format.

###### Returns

[`XYZObject`](#xyzobject)

A plain object with `x`, `y`, and `z` properties.

###### Implementation of

[`Vec3Like`](#vec3like).[`toJSON`](#tojson-10)

##### toObject()

```ts
toObject(): XYZObject;
```

Converts the vector to a plain object.

###### Returns

[`XYZObject`](#xyzobject)

An object with `x`, `y`, and `z` properties.

###### Implementation of

[`Vec3Like`](#vec3like).[`toObject`](#toobject-10)

##### toString()

```ts
toString(): string;
```

Returns a string representation of the vector.

###### Returns

`string`

A string in the format `"ArrayProxyVec3(x, y, z)"`.

###### Implementation of

[`Vec3Like`](#vec3like).[`toString`](#tostring-10)

***

### ArrayProxyVec4

Proxying 4D vector backed by an interleaved array or TypedArray.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-2"></a> `T` *extends* [`ProxyArrayVectorTarget`](#proxyarrayvectortarget) |

#### Implements

- [`Vec4Like`](#vec4like)
- [`Settable4D`](#settable4d)

#### Constructors

##### Constructor

```ts
new ArrayProxyVec4<T>(
   target, 
   offset, 
   gap?, 
   options?
): ArrayProxyVec4<T>;
```

Creates a new `ArrayProxyVec4` instance.

###### Parameters

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `target` | `T` | `undefined` | The target array. |
| `offset` | `number` | `undefined` | The offset in the array. |
| `gap?` | `number` | `0` | Gap between components (stride). |
| `options?` | [`ArrayProxyVec4Options`](#arrayproxyvec4options)\<`T`\> | `{}` | Optional configuration (`defaultValue`, `onChange`). |

###### Returns

[`ArrayProxyVec4`](#arrayproxyvec4)\<`T`\>

###### Throws

Error when `offset` is negative or not an integer.

###### Throws

Error when `gap` is negative or not an integer.

###### Throws

Error when the w-component index is out of target array bounds.

#### Properties

| Property | Modifier | Type | Description |
| ------ | ------ | ------ | ------ |
| <a id="property-onchange-2"></a> `onChange?` | `public` | (`v`) => `void` | Callback to be invoked whenever properties change. |

#### Accessors

##### angleW

###### Get Signature

```ts
get angleW(): number;
```

Gets the angle between the vector and the positive w-axis in radians.

###### Returns

`number`

The angle in radians in the range `[0, π]`.

###### Implementation of

[`Vec4Like`](#vec4like).[`angleW`](#property-anglew)

##### angleX

###### Get Signature

```ts
get angleX(): number;
```

Gets the angle between the vector and the positive x-axis in radians.

###### Returns

`number`

The angle in radians in the range `[0, π]`.

###### Implementation of

[`Vec4Like`](#vec4like).[`angleX`](#property-anglex-2)

##### angleY

###### Get Signature

```ts
get angleY(): number;
```

Gets the angle between the vector and the positive y-axis in radians.

###### Returns

`number`

The angle in radians in the range `[0, π]`.

###### Implementation of

[`Vec4Like`](#vec4like).[`angleY`](#property-angley-2)

##### angleZ

###### Get Signature

```ts
get angleZ(): number;
```

Gets the angle between the vector and the positive z-axis in radians.

###### Returns

`number`

The angle in radians in the range `[0, π]`.

###### Implementation of

[`Vec4Like`](#vec4like).[`angleZ`](#property-anglez-1)

##### indexRange

###### Get Signature

```ts
get indexRange(): readonly [number, number];
```

Range of min and max component indices.

###### Returns

readonly \[`number`, `number`\]

##### magnitude

###### Get Signature

```ts
get magnitude(): number;
```

Gets the magnitude (length) of the vector.

###### Returns

`number`

The magnitude of the vector.

###### Set Signature

```ts
set magnitude(m): void;
```

Sets the magnitude (length) of the vector, maintaining its direction.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `m` | `number` | The new magnitude. |

###### Returns

`void`

###### Implementation of

[`Vec4Like`](#vec4like).[`magnitude`](#property-magnitude-2)

##### magnitudeSq

###### Get Signature

```ts
get magnitudeSq(): number;
```

Gets the squared magnitude of the vector.

###### Returns

`number`

The squared magnitude of the vector.

###### Implementation of

[`Vec4Like`](#vec4like).[`magnitudeSq`](#property-magnitudesq-2)

##### offset

###### Get Signature

```ts
get offset(): number;
```

Get the current offset in the target array.

###### Returns

`number`

###### Set Signature

```ts
set offset(offset): void;
```

Set a new offset in the current target array.

###### Throws

Error when `offset` is negative or not an integer.

###### Throws

Error when the w-component index is out of target bounds.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `offset` | `number` | The offset in the array. |

###### Returns

`void`

##### w

###### Get Signature

```ts
get w(): number;
```

Gets the w-component of the vector.

###### Returns

`number`

The w-component.

###### Set Signature

```ts
set w(w): void;
```

Sets the w-component of the vector.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `w` | `number` | The new w-component. |

###### Returns

`void`

###### Implementation of

[`Vec4Like`](#vec4like).[`w`](#property-w-1)

##### x

###### Get Signature

```ts
get x(): number;
```

Gets the x-component of the vector.

###### Returns

`number`

The x-component.

###### Set Signature

```ts
set x(x): void;
```

Sets the x-component of the vector.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `x` | `number` | The new x-component. |

###### Returns

`void`

###### Implementation of

[`Vec4Like`](#vec4like).[`x`](#property-x-5)

##### xyzw

###### Get Signature

```ts
get xyzw(): ArrayVector4D;
```

Gets a copy of the vector's components as a 4-element array.

###### Returns

[`ArrayVector4D`](#arrayvector4d)

A tuple `[x, y, z, w]`.

###### Set Signature

```ts
set xyzw(xyzw): void;
```

Sets all components of the vector at once.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `xyzw` | [`ArrayVector4D`](#arrayvector4d) | An array containing the new x, y, z, and w components. |

###### Returns

`void`

###### Implementation of

[`Vec4Like`](#vec4like).[`xyzw`](#property-xyzw)

##### y

###### Get Signature

```ts
get y(): number;
```

Gets the y-component of the vector.

###### Returns

`number`

The y-component.

###### Set Signature

```ts
set y(y): void;
```

Sets the y-component of the vector.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `y` | `number` | The new y-component. |

###### Returns

`void`

###### Implementation of

[`Vec4Like`](#vec4like).[`y`](#property-y-5)

##### z

###### Get Signature

```ts
get z(): number;
```

Gets the z-component of the vector.

###### Returns

`number`

The z-component.

###### Set Signature

```ts
set z(z): void;
```

Sets the z-component of the vector.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `z` | `number` | The new z-component. |

###### Returns

`void`

###### Implementation of

[`Vec4Like`](#vec4like).[`z`](#property-z-3)

#### Methods

##### \[iterator\]()

```ts
[iterator](): IterableIterator<number>;
```

Iterator over this vector's components.

###### Returns

`IterableIterator`\<`number`\>

###### Yields

The x, y, z, and w components of the vector.

###### Implementation of

[`Vec4Like`](#vec4like).[`[iterator]`](#iterator-11)

##### \[SET\_4D\]()

```ts
[SET_4D](
   x, 
   y, 
   z, 
   w
): void;
```

Atomically updates all components and triggers `onChange` once if any changed.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `x` | `number` | The new x-component. |
| `y` | `number` | The new y-component. |
| `z` | `number` | The new z-component. |
| `w` | `number` | The new w-component. |

###### Returns

`void`

###### Implementation of

[`Settable4D`](#settable4d).[`[SET_4D]`](#set_4d-1)

##### apply()

```ts
apply<TArgs>(fn, ...args): this;
```

Applies a 4D vector operation in-place, passing `this` as both the input and `out` argument.

###### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-targs-2"></a> `TArgs` *extends* `unknown`[] |

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `fn` | (`v`, ...`args`) => [`Vec4DLike`](#vec4dlike) | The vector operation function to apply. |
| ...`args` | `NoInfer`\<`TArgs`\> | Additional arguments required by `fn` (excluding `out`). |

###### Returns

`this`

`this` instance for method chaining.

###### Implementation of

[`Vec4Like`](#vec4like).[`apply`](#apply-11)

##### bind()

```ts
bind(
   target, 
   offset, 
   gap
): void;
```

Set the proxy target, offset, and gap.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `target` | `T` | The target array. |
| `offset` | `number` | The offset in the array. |
| `gap` | `number` | The gap (stride) between components. |

###### Returns

`void`

###### Throws

Error when `offset` is negative or not an integer.

###### Throws

Error when `gap` is negative or not an integer.

###### Throws

Error when the w-component index is out of target array bounds.

##### toJSON()

```ts
toJSON(): XYZWObject;
```

Serializes the vector to a JSON-friendly format.

###### Returns

[`XYZWObject`](#xyzwobject)

A plain object with `x`, `y`, `z`, and `w` properties.

###### Implementation of

[`Vec4Like`](#vec4like).[`toJSON`](#tojson-11)

##### toObject()

```ts
toObject(): XYZWObject;
```

Converts the vector to a plain object.

###### Returns

[`XYZWObject`](#xyzwobject)

An object with `x`, `y`, `z`, and `w` properties.

###### Implementation of

[`Vec4Like`](#vec4like).[`toObject`](#toobject-11)

##### toString()

```ts
toString(): string;
```

Returns a string representation of the vector.

###### Returns

`string`

A string in the format `"ArrayProxyVec4(x, y, z, w)"`.

###### Implementation of

[`Vec4Like`](#vec4like).[`toString`](#tostring-11)

***

### ProxyVec2

Proxying 2D vector backed by getter and setter callbacks.

#### Implements

- [`Vec2Like`](#vec2like)

#### Constructors

##### Constructor

```ts
new ProxyVec2(
   getX, 
   getY, 
   setX, 
   setY
): ProxyVec2;
```

Creates a new `ProxyVec2` instance.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `getX` | () => `number` | Function that returns the x-component of the vector. |
| `getY` | () => `number` | Function that returns the y-component of the vector. |
| `setX` | (`x`) => `void` | Function to set the x-component of the vector. |
| `setY` | (`y`) => `void` | Function to set the y-component of the vector. |

###### Returns

[`ProxyVec2`](#proxyvec2)

#### Accessors

##### angleX

###### Get Signature

```ts
get angleX(): number;
```

Gets the angle between the vector and the positive x-axis in radians.

###### Returns

`number`

The angle in radians, always in the range `[0, 2π)`.

###### Set Signature

```ts
set angleX(phi): void;
```

Sets the angle between the vector and the positive x-axis, maintaining the vector's magnitude.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `phi` | `number` | The new angle in radians. |

###### Returns

`void`

###### Implementation of

[`Vec2Like`](#vec2like).[`angleX`](#property-anglex)

##### angleY

###### Get Signature

```ts
get angleY(): number;
```

Gets the angle between the vector and the positive y-axis in radians.

###### Returns

`number`

The angle in radians, always in the range `[0, 2π)`.

###### Set Signature

```ts
set angleY(phi): void;
```

Sets the angle between the vector and the positive y-axis, maintaining the vector's magnitude.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `phi` | `number` | The new angle in radians. |

###### Returns

`void`

###### Implementation of

[`Vec2Like`](#vec2like).[`angleY`](#property-angley)

##### magnitude

###### Get Signature

```ts
get magnitude(): number;
```

Gets the magnitude (length) of the vector.

###### Returns

`number`

The magnitude of the vector.

###### Set Signature

```ts
set magnitude(m): void;
```

Sets the magnitude (length) of the vector, maintaining its direction.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `m` | `number` | The new magnitude. |

###### Returns

`void`

###### Implementation of

[`Vec2Like`](#vec2like).[`magnitude`](#property-magnitude)

##### magnitudeSq

###### Get Signature

```ts
get magnitudeSq(): number;
```

Gets the squared magnitude of the vector.

###### Returns

`number`

The squared magnitude of the vector.

###### Implementation of

[`Vec2Like`](#vec2like).[`magnitudeSq`](#property-magnitudesq)

##### x

###### Get Signature

```ts
get x(): number;
```

Gets the x-component of the vector.

###### Returns

`number`

The x-component.

###### Set Signature

```ts
set x(x): void;
```

Sets the x-component of the vector.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `x` | `number` | The new x-component. |

###### Returns

`void`

###### Implementation of

[`Vec2Like`](#vec2like).[`x`](#property-x-3)

##### xy

###### Get Signature

```ts
get xy(): ArrayVector2D;
```

Gets a copy of the vector's components as a 2-element array.

###### Returns

[`ArrayVector2D`](#arrayvector2d)

A tuple `[x, y]`.

###### Set Signature

```ts
set xy(xy): void;
```

Sets both components of the vector at once.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `xy` | [`ArrayVector2D`](#arrayvector2d) | An array containing the new x and y components. |

###### Returns

`void`

###### Implementation of

[`Vec2Like`](#vec2like).[`xy`](#property-xy)

##### y

###### Get Signature

```ts
get y(): number;
```

Gets the y-component of the vector.

###### Returns

`number`

The y-component.

###### Set Signature

```ts
set y(y): void;
```

Sets the y-component of the vector.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `y` | `number` | The new y-component. |

###### Returns

`void`

###### Implementation of

[`Vec2Like`](#vec2like).[`y`](#property-y-3)

#### Methods

##### \[iterator\]()

```ts
[iterator](): IterableIterator<number>;
```

Iterator over this vector's components.

###### Returns

`IterableIterator`\<`number`\>

###### Yields

The x and y components of the vector.

###### Implementation of

[`Vec2Like`](#vec2like).[`[iterator]`](#iterator-9)

##### apply()

```ts
apply<TArgs>(fn, ...args): this;
```

Applies a 2D vector operation in-place, passing `this` as both the input and `out` argument.

###### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-targs-3"></a> `TArgs` *extends* `unknown`[] |

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `fn` | (`v`, ...`args`) => [`Vec2DLike`](#vec2dlike) | The vector operation function to apply. |
| ...`args` | `NoInfer`\<`TArgs`\> | Additional arguments required by `fn` (excluding `out`). |

###### Returns

`this`

`this` instance for method chaining.

###### Implementation of

[`Vec2Like`](#vec2like).[`apply`](#apply-9)

##### toJSON()

```ts
toJSON(): XYObject;
```

Serializes the vector to a JSON-friendly format.

###### Returns

[`XYObject`](#xyobject)

A plain object with `x` and `y` properties.

###### Implementation of

[`Vec2Like`](#vec2like).[`toJSON`](#tojson-9)

##### toObject()

```ts
toObject(): XYObject;
```

Converts the vector to a plain object.

###### Returns

[`XYObject`](#xyobject)

An object with `x` and `y` properties.

###### Implementation of

[`Vec2Like`](#vec2like).[`toObject`](#toobject-9)

##### toString()

```ts
toString(): string;
```

Returns a string representation of the vector.

###### Returns

`string`

A string in the format `"ProxyVec2(x, y)"`.

###### Implementation of

[`Vec2Like`](#vec2like).[`toString`](#tostring-9)

***

### ProxyVec3

Proxying 3D vector backed by getter and setter callbacks.

#### Implements

- [`Vec3Like`](#vec3like)

#### Constructors

##### Constructor

```ts
new ProxyVec3(
   getX, 
   getY, 
   getZ, 
   setX, 
   setY, 
   setZ
): ProxyVec3;
```

Creates a new `ProxyVec3` instance.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `getX` | () => `number` | Function that returns the x-component of the vector. |
| `getY` | () => `number` | Function that returns the y-component of the vector. |
| `getZ` | () => `number` | Function that returns the z-component of the vector. |
| `setX` | (`x`) => `void` | Function to set the x-component of the vector. |
| `setY` | (`y`) => `void` | Function to set the y-component of the vector. |
| `setZ` | (`z`) => `void` | Function to set the z-component of the vector. |

###### Returns

[`ProxyVec3`](#proxyvec3)

#### Accessors

##### angleX

###### Get Signature

```ts
get angleX(): number;
```

Gets the angle between the vector and the positive x-axis in radians.

###### Returns

`number`

The angle in radians in the range `[0, π]`.

###### Implementation of

[`Vec3Like`](#vec3like).[`angleX`](#property-anglex-1)

##### angleY

###### Get Signature

```ts
get angleY(): number;
```

Gets the angle between the vector and the positive y-axis in radians.

###### Returns

`number`

The angle in radians in the range `[0, π]`.

###### Implementation of

[`Vec3Like`](#vec3like).[`angleY`](#property-angley-1)

##### angleZ

###### Get Signature

```ts
get angleZ(): number;
```

Gets the angle between the vector and the positive z-axis in radians.

###### Returns

`number`

The angle in radians in the range `[0, π]`.

###### Implementation of

[`Vec3Like`](#vec3like).[`angleZ`](#property-anglez)

##### magnitude

###### Get Signature

```ts
get magnitude(): number;
```

Gets the magnitude (length) of the vector.

###### Returns

`number`

The magnitude of the vector.

###### Set Signature

```ts
set magnitude(m): void;
```

Sets the magnitude (length) of the vector, maintaining its direction.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `m` | `number` | The new magnitude. |

###### Returns

`void`

###### Implementation of

[`Vec3Like`](#vec3like).[`magnitude`](#property-magnitude-1)

##### magnitudeSq

###### Get Signature

```ts
get magnitudeSq(): number;
```

Gets the squared magnitude of the vector.

###### Returns

`number`

The squared magnitude of the vector.

###### Implementation of

[`Vec3Like`](#vec3like).[`magnitudeSq`](#property-magnitudesq-1)

##### x

###### Get Signature

```ts
get x(): number;
```

Gets the x-component of the vector.

###### Returns

`number`

The x-component.

###### Set Signature

```ts
set x(x): void;
```

Sets the x-component of the vector.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `x` | `number` | The new x-component. |

###### Returns

`void`

###### Implementation of

[`Vec3Like`](#vec3like).[`x`](#property-x-4)

##### xyz

###### Get Signature

```ts
get xyz(): ArrayVector3D;
```

Gets a copy of the vector's components as a 3-element array.

###### Returns

[`ArrayVector3D`](#arrayvector3d)

A tuple `[x, y, z]`.

###### Set Signature

```ts
set xyz(xyz): void;
```

Sets all components of the vector at once.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `xyz` | [`ArrayVector3D`](#arrayvector3d) | An array containing the new x, y, and z components. |

###### Returns

`void`

###### Implementation of

[`Vec3Like`](#vec3like).[`xyz`](#property-xyz)

##### y

###### Get Signature

```ts
get y(): number;
```

Gets the y-component of the vector.

###### Returns

`number`

The y-component.

###### Set Signature

```ts
set y(y): void;
```

Sets the y-component of the vector.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `y` | `number` | The new y-component. |

###### Returns

`void`

###### Implementation of

[`Vec3Like`](#vec3like).[`y`](#property-y-4)

##### z

###### Get Signature

```ts
get z(): number;
```

Gets the z-component of the vector.

###### Returns

`number`

The z-component.

###### Set Signature

```ts
set z(z): void;
```

Sets the z-component of the vector.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `z` | `number` | The new z-component. |

###### Returns

`void`

###### Implementation of

[`Vec3Like`](#vec3like).[`z`](#property-z-2)

#### Methods

##### \[iterator\]()

```ts
[iterator](): IterableIterator<number>;
```

Iterator over this vector's components.

###### Returns

`IterableIterator`\<`number`\>

###### Yields

The x, y, and z components of the vector.

###### Implementation of

[`Vec3Like`](#vec3like).[`[iterator]`](#iterator-10)

##### apply()

```ts
apply<TArgs>(fn, ...args): this;
```

Applies a 3D vector operation in-place, passing `this` as both the input and `out` argument.

###### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-targs-4"></a> `TArgs` *extends* `unknown`[] |

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `fn` | (`v`, ...`args`) => [`Vec3DLike`](#vec3dlike) | The vector operation function to apply. |
| ...`args` | `NoInfer`\<`TArgs`\> | Additional arguments required by `fn` (excluding `out`). |

###### Returns

`this`

`this` instance for method chaining.

###### Implementation of

[`Vec3Like`](#vec3like).[`apply`](#apply-10)

##### toJSON()

```ts
toJSON(): XYZObject;
```

Serializes the vector to a JSON-friendly format.

###### Returns

[`XYZObject`](#xyzobject)

A plain object with `x`, `y`, and `z` properties.

###### Implementation of

[`Vec3Like`](#vec3like).[`toJSON`](#tojson-10)

##### toObject()

```ts
toObject(): XYZObject;
```

Converts the vector to a plain object.

###### Returns

[`XYZObject`](#xyzobject)

An object with `x`, `y`, and `z` properties.

###### Implementation of

[`Vec3Like`](#vec3like).[`toObject`](#toobject-10)

##### toString()

```ts
toString(): string;
```

Returns a string representation of the vector.

###### Returns

`string`

A string in the format `"ProxyVec3(x, y, z)"`.

###### Implementation of

[`Vec3Like`](#vec3like).[`toString`](#tostring-10)

***

### ProxyVec4

Proxying 4D vector backed by getter and setter callbacks.

#### Implements

- [`Vec4Like`](#vec4like)

#### Constructors

##### Constructor

```ts
new ProxyVec4(
   getX, 
   getY, 
   getZ, 
   getW, 
   setX, 
   setY, 
   setZ, 
   setW
): ProxyVec4;
```

Creates a new `ProxyVec4` instance.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `getX` | () => `number` | Function that returns the x-component of the vector. |
| `getY` | () => `number` | Function that returns the y-component of the vector. |
| `getZ` | () => `number` | Function that returns the z-component of the vector. |
| `getW` | () => `number` | Function that returns the w-component of the vector. |
| `setX` | (`x`) => `void` | Function to set the x-component of the vector. |
| `setY` | (`y`) => `void` | Function to set the y-component of the vector. |
| `setZ` | (`z`) => `void` | Function to set the z-component of the vector. |
| `setW` | (`w`) => `void` | Function to set the w-component of the vector. |

###### Returns

[`ProxyVec4`](#proxyvec4)

#### Accessors

##### angleW

###### Get Signature

```ts
get angleW(): number;
```

Gets the angle between the vector and the positive w-axis in radians.

###### Returns

`number`

The angle in radians in the range `[0, π]`.

###### Implementation of

[`Vec4Like`](#vec4like).[`angleW`](#property-anglew)

##### angleX

###### Get Signature

```ts
get angleX(): number;
```

Gets the angle between the vector and the positive x-axis in radians.

###### Returns

`number`

The angle in radians in the range `[0, π]`.

###### Implementation of

[`Vec4Like`](#vec4like).[`angleX`](#property-anglex-2)

##### angleY

###### Get Signature

```ts
get angleY(): number;
```

Gets the angle between the vector and the positive y-axis in radians.

###### Returns

`number`

The angle in radians in the range `[0, π]`.

###### Implementation of

[`Vec4Like`](#vec4like).[`angleY`](#property-angley-2)

##### angleZ

###### Get Signature

```ts
get angleZ(): number;
```

Gets the angle between the vector and the positive z-axis in radians.

###### Returns

`number`

The angle in radians in the range `[0, π]`.

###### Implementation of

[`Vec4Like`](#vec4like).[`angleZ`](#property-anglez-1)

##### magnitude

###### Get Signature

```ts
get magnitude(): number;
```

Gets the magnitude (length) of the vector.

###### Returns

`number`

The magnitude of the vector.

###### Set Signature

```ts
set magnitude(m): void;
```

Sets the magnitude (length) of the vector, maintaining its direction.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `m` | `number` | The new magnitude. |

###### Returns

`void`

###### Implementation of

[`Vec4Like`](#vec4like).[`magnitude`](#property-magnitude-2)

##### magnitudeSq

###### Get Signature

```ts
get magnitudeSq(): number;
```

Gets the squared magnitude of the vector.

###### Returns

`number`

The squared magnitude of the vector.

###### Implementation of

[`Vec4Like`](#vec4like).[`magnitudeSq`](#property-magnitudesq-2)

##### w

###### Get Signature

```ts
get w(): number;
```

Gets the w-component of the vector.

###### Returns

`number`

The w-component.

###### Set Signature

```ts
set w(w): void;
```

Sets the w-component of the vector.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `w` | `number` | The new w-component. |

###### Returns

`void`

###### Implementation of

[`Vec4Like`](#vec4like).[`w`](#property-w-1)

##### x

###### Get Signature

```ts
get x(): number;
```

Gets the x-component of the vector.

###### Returns

`number`

The x-component.

###### Set Signature

```ts
set x(x): void;
```

Sets the x-component of the vector.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `x` | `number` | The new x-component. |

###### Returns

`void`

###### Implementation of

[`Vec4Like`](#vec4like).[`x`](#property-x-5)

##### xyzw

###### Get Signature

```ts
get xyzw(): ArrayVector4D;
```

Gets a copy of the vector's components as a 4-element array.

###### Returns

[`ArrayVector4D`](#arrayvector4d)

A tuple `[x, y, z, w]`.

###### Set Signature

```ts
set xyzw(xyzw): void;
```

Sets all components of the vector at once.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `xyzw` | [`ArrayVector4D`](#arrayvector4d) | An array containing the new x, y, z, and w components. |

###### Returns

`void`

###### Implementation of

[`Vec4Like`](#vec4like).[`xyzw`](#property-xyzw)

##### y

###### Get Signature

```ts
get y(): number;
```

Gets the y-component of the vector.

###### Returns

`number`

The y-component.

###### Set Signature

```ts
set y(y): void;
```

Sets the y-component of the vector.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `y` | `number` | The new y-component. |

###### Returns

`void`

###### Implementation of

[`Vec4Like`](#vec4like).[`y`](#property-y-5)

##### z

###### Get Signature

```ts
get z(): number;
```

Gets the z-component of the vector.

###### Returns

`number`

The z-component.

###### Set Signature

```ts
set z(z): void;
```

Sets the z-component of the vector.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `z` | `number` | The new z-component. |

###### Returns

`void`

###### Implementation of

[`Vec4Like`](#vec4like).[`z`](#property-z-3)

#### Methods

##### \[iterator\]()

```ts
[iterator](): IterableIterator<number>;
```

Iterator over this vector's components.

###### Returns

`IterableIterator`\<`number`\>

###### Yields

The x, y, z, and w components of the vector.

###### Implementation of

[`Vec4Like`](#vec4like).[`[iterator]`](#iterator-11)

##### apply()

```ts
apply<TArgs>(fn, ...args): this;
```

Applies a 4D vector operation in-place, passing `this` as both the input and `out` argument.

###### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-targs-5"></a> `TArgs` *extends* `unknown`[] |

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `fn` | (`v`, ...`args`) => [`Vec4DLike`](#vec4dlike) | The vector operation function to apply. |
| ...`args` | `NoInfer`\<`TArgs`\> | Additional arguments required by `fn` (excluding `out`). |

###### Returns

`this`

`this` instance for method chaining.

###### Implementation of

[`Vec4Like`](#vec4like).[`apply`](#apply-11)

##### toJSON()

```ts
toJSON(): XYZWObject;
```

Serializes the vector to a JSON-friendly format.

###### Returns

[`XYZWObject`](#xyzwobject)

A plain object with `x`, `y`, `z`, and `w` properties.

###### Implementation of

[`Vec4Like`](#vec4like).[`toJSON`](#tojson-11)

##### toObject()

```ts
toObject(): XYZWObject;
```

Converts the vector to a plain object.

###### Returns

[`XYZWObject`](#xyzwobject)

An object with `x`, `y`, `z`, and `w` properties.

###### Implementation of

[`Vec4Like`](#vec4like).[`toObject`](#toobject-11)

##### toString()

```ts
toString(): string;
```

Returns a string representation of the vector.

###### Returns

`string`

A string in the format `"ProxyVec4(x, y, z, w)"`.

###### Implementation of

[`Vec4Like`](#vec4like).[`toString`](#tostring-11)

***

### Vec2

2D vector container.

#### Implements

- [`Vec2Like`](#vec2like)

#### Constructors

##### Constructor

```ts
new Vec2(x?, y?): Vec2;
```

Creates a new `Vec2` instance.

###### Parameters

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `x?` | `number` | `0` | The x-coordinate of the vector. |
| `y?` | `number` | `x` | The y-coordinate of the vector (defaults to `x`). |

###### Returns

[`Vec2`](#vec2)

#### Properties

| Property | Modifier | Type | Description |
| ------ | ------ | ------ | ------ |
| <a id="property-x"></a> `x` | `public` | `number` | The x-component of the vector. |
| <a id="property-y"></a> `y` | `public` | `number` | The y-component of the vector. |

#### Accessors

##### angleX

###### Get Signature

```ts
get angleX(): number;
```

Gets the angle between the vector and the positive x-axis in radians.

###### Returns

`number`

The angle in radians, always in the range `[0, 2π)`.

###### Set Signature

```ts
set angleX(phi): void;
```

Sets the angle between the vector and the positive x-axis, maintaining the vector's magnitude.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `phi` | `number` | The new angle in radians. |

###### Returns

`void`

###### Implementation of

[`Vec2Like`](#vec2like).[`angleX`](#property-anglex)

##### angleY

###### Get Signature

```ts
get angleY(): number;
```

Gets the angle between the vector and the positive y-axis in radians.

###### Returns

`number`

The angle in radians, always in the range `[0, 2π)`.

###### Set Signature

```ts
set angleY(phi): void;
```

Sets the angle between the vector and the positive y-axis, maintaining the vector's magnitude.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `phi` | `number` | The new angle in radians. |

###### Returns

`void`

###### Implementation of

[`Vec2Like`](#vec2like).[`angleY`](#property-angley)

##### magnitude

###### Get Signature

```ts
get magnitude(): number;
```

Gets the magnitude (length) of the vector.

###### Returns

`number`

The magnitude of the vector.

###### Set Signature

```ts
set magnitude(m): void;
```

Sets the magnitude (length) of the vector, maintaining its direction.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `m` | `number` | The new magnitude. |

###### Returns

`void`

###### Implementation of

[`Vec2Like`](#vec2like).[`magnitude`](#property-magnitude)

##### magnitudeSq

###### Get Signature

```ts
get magnitudeSq(): number;
```

Gets the squared magnitude (length) of the vector.

###### Returns

`number`

The squared magnitude of the vector.

###### Implementation of

[`Vec2Like`](#vec2like).[`magnitudeSq`](#property-magnitudesq)

##### xy

###### Get Signature

```ts
get xy(): ArrayVector2D;
```

Gets a copy of the vector's components as a 2-element array.

###### Returns

[`ArrayVector2D`](#arrayvector2d)

A tuple `[x, y]`.

###### Set Signature

```ts
set xy(xy): void;
```

Sets both components of the vector at once.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `xy` | [`ArrayVector2D`](#arrayvector2d) | An array containing the new x and y components. |

###### Returns

`void`

###### Implementation of

[`Vec2Like`](#vec2like).[`xy`](#property-xy)

#### Methods

##### \[iterator\]()

```ts
[iterator](): IterableIterator<number>;
```

Iterator over this vector's components.

###### Returns

`IterableIterator`\<`number`\>

###### Yields

The x and y components of the vector.

###### Implementation of

[`Vec2Like`](#vec2like).[`[iterator]`](#iterator-9)

##### apply()

```ts
apply<TArgs>(fn, ...args): this;
```

Applies a 2D vector operation in-place, passing `this` as both the input and `out` argument.

###### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-targs-6"></a> `TArgs` *extends* `unknown`[] |

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `fn` | (`v`, ...`args`) => [`Vec2DLike`](#vec2dlike) | The vector operation function to apply. |
| ...`args` | `NoInfer`\<`TArgs`\> | Additional arguments required by `fn` (excluding `out`). |

###### Returns

`this`

`this` instance for method chaining.

###### Implementation of

[`Vec2Like`](#vec2like).[`apply`](#apply-9)

##### toJSON()

```ts
toJSON(): XYObject;
```

Serializes the vector to a JSON-friendly format.

###### Returns

[`XYObject`](#xyobject)

A plain object with `x` and `y` properties.

###### Implementation of

[`Vec2Like`](#vec2like).[`toJSON`](#tojson-9)

##### toObject()

```ts
toObject(): XYObject;
```

Converts the vector to a plain object.

###### Returns

[`XYObject`](#xyobject)

An object with `x` and `y` properties.

###### Implementation of

[`Vec2Like`](#vec2like).[`toObject`](#toobject-9)

##### toString()

```ts
toString(): string;
```

Returns a string representation of the vector.

###### Returns

`string`

A string in the format `"Vec2(x, y)"`.

###### Implementation of

[`Vec2Like`](#vec2like).[`toString`](#tostring-9)

##### one()

```ts
static one(): Vec2;
```

Creates a vector with all components set to `1`.

###### Returns

[`Vec2`](#vec2)

A new `Vec2` instance representing `(1, 1)`.

##### zero()

```ts
static zero(): Vec2;
```

Creates a zero vector `(0, 0)`.

###### Returns

[`Vec2`](#vec2)

A new `Vec2` instance representing a zero vector.

***

### Vec3

3D vector container.

#### Implements

- [`Vec3Like`](#vec3like)

#### Constructors

##### Constructor

```ts
new Vec3(
   x?, 
   y?, 
   z?
): Vec3;
```

Creates a new `Vec3` instance.

###### Parameters

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `x?` | `number` | `0` | The x-coordinate of the vector (default: `0`). |
| `y?` | `number` | `0` | The y-coordinate of the vector (default: `0`). |
| `z?` | `number` | `0` | The z-coordinate of the vector (default: `0`). |

###### Returns

[`Vec3`](#vec3)

#### Properties

| Property | Modifier | Type | Description |
| ------ | ------ | ------ | ------ |
| <a id="property-x-1"></a> `x` | `public` | `number` | The x-component of the vector. |
| <a id="property-y-1"></a> `y` | `public` | `number` | The y-component of the vector. |
| <a id="property-z"></a> `z` | `public` | `number` | The z-component of the vector. |

#### Accessors

##### angleX

###### Get Signature

```ts
get angleX(): number;
```

Gets the angle between the vector and the positive x-axis in radians.

###### Returns

`number`

The angle in radians in the range `[0, π]`.

###### Implementation of

[`Vec3Like`](#vec3like).[`angleX`](#property-anglex-1)

##### angleY

###### Get Signature

```ts
get angleY(): number;
```

Gets the angle between the vector and the positive y-axis in radians.

###### Returns

`number`

The angle in radians in the range `[0, π]`.

###### Implementation of

[`Vec3Like`](#vec3like).[`angleY`](#property-angley-1)

##### angleZ

###### Get Signature

```ts
get angleZ(): number;
```

Gets the angle between the vector and the positive z-axis in radians.

###### Returns

`number`

The angle in radians in the range `[0, π]`.

###### Implementation of

[`Vec3Like`](#vec3like).[`angleZ`](#property-anglez)

##### magnitude

###### Get Signature

```ts
get magnitude(): number;
```

Gets the magnitude (length) of the vector.

###### Returns

`number`

The magnitude of the vector.

###### Set Signature

```ts
set magnitude(m): void;
```

Sets the magnitude (length) of the vector, maintaining its direction.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `m` | `number` | The new magnitude. |

###### Returns

`void`

###### Implementation of

[`Vec3Like`](#vec3like).[`magnitude`](#property-magnitude-1)

##### magnitudeSq

###### Get Signature

```ts
get magnitudeSq(): number;
```

Gets the squared magnitude (length) of the vector.

###### Returns

`number`

The squared magnitude of the vector.

###### Implementation of

[`Vec3Like`](#vec3like).[`magnitudeSq`](#property-magnitudesq-1)

##### xyz

###### Get Signature

```ts
get xyz(): ArrayVector3D;
```

Gets a copy of the vector's components as a 3-element array.

###### Returns

[`ArrayVector3D`](#arrayvector3d)

A tuple `[x, y, z]`.

###### Set Signature

```ts
set xyz(xyz): void;
```

Sets all components of the vector at once.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `xyz` | [`ArrayVector3D`](#arrayvector3d) | An array containing the new x, y, and z components. |

###### Returns

`void`

###### Implementation of

[`Vec3Like`](#vec3like).[`xyz`](#property-xyz)

#### Methods

##### \[iterator\]()

```ts
[iterator](): IterableIterator<number>;
```

Iterator over this vector's components.

###### Returns

`IterableIterator`\<`number`\>

###### Yields

The x, y, and z components of the vector.

###### Implementation of

[`Vec3Like`](#vec3like).[`[iterator]`](#iterator-10)

##### apply()

```ts
apply<TArgs>(fn, ...args): this;
```

Applies a 3D vector operation in-place, passing `this` as both the input and `out` argument.

###### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-targs-7"></a> `TArgs` *extends* `unknown`[] |

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `fn` | (`v`, ...`args`) => [`Vec3DLike`](#vec3dlike) | The vector operation function to apply. |
| ...`args` | `NoInfer`\<`TArgs`\> | Additional arguments required by `fn` (excluding `out`). |

###### Returns

`this`

`this` instance for method chaining.

###### Implementation of

[`Vec3Like`](#vec3like).[`apply`](#apply-10)

##### toJSON()

```ts
toJSON(): XYZObject;
```

Serializes the vector to a JSON-friendly format.

###### Returns

[`XYZObject`](#xyzobject)

A plain object with `x`, `y`, and `z` properties.

###### Implementation of

[`Vec3Like`](#vec3like).[`toJSON`](#tojson-10)

##### toObject()

```ts
toObject(): XYZObject;
```

Converts the vector to a plain object.

###### Returns

[`XYZObject`](#xyzobject)

An object with `x`, `y`, and `z` properties.

###### Implementation of

[`Vec3Like`](#vec3like).[`toObject`](#toobject-10)

##### toString()

```ts
toString(): string;
```

Returns a string representation of the vector.

###### Returns

`string`

A string in the format `"Vec3(x, y, z)"`.

###### Implementation of

[`Vec3Like`](#vec3like).[`toString`](#tostring-10)

##### one()

```ts
static one(): Vec3;
```

Creates a vector with all components set to `1`.

###### Returns

[`Vec3`](#vec3)

A new `Vec3` instance representing `(1, 1, 1)`.

##### zero()

```ts
static zero(): Vec3;
```

Creates a zero vector `(0, 0, 0)`.

###### Returns

[`Vec3`](#vec3)

A new `Vec3` instance representing a zero vector.

***

### Vec4

4D vector container.

#### Implements

- [`Vec4Like`](#vec4like)

#### Constructors

##### Constructor

```ts
new Vec4(
   x?, 
   y?, 
   z?, 
   w?
): Vec4;
```

Creates a new `Vec4` instance.

###### Parameters

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `x?` | `number` | `0` | The x-coordinate of the vector (default: `0`). |
| `y?` | `number` | `0` | The y-coordinate of the vector (default: `0`). |
| `z?` | `number` | `0` | The z-coordinate of the vector (default: `0`). |
| `w?` | `number` | `0` | The w-coordinate of the vector (default: `0`). |

###### Returns

[`Vec4`](#vec4)

#### Properties

| Property | Modifier | Type | Description |
| ------ | ------ | ------ | ------ |
| <a id="property-w"></a> `w` | `public` | `number` | The w-component of the vector. |
| <a id="property-x-2"></a> `x` | `public` | `number` | The x-component of the vector. |
| <a id="property-y-2"></a> `y` | `public` | `number` | The y-component of the vector. |
| <a id="property-z-1"></a> `z` | `public` | `number` | The z-component of the vector. |

#### Accessors

##### angleW

###### Get Signature

```ts
get angleW(): number;
```

Gets the angle between the vector and the positive w-axis in radians.

###### Returns

`number`

The angle in radians in the range `[0, π]`.

###### Implementation of

[`Vec4Like`](#vec4like).[`angleW`](#property-anglew)

##### angleX

###### Get Signature

```ts
get angleX(): number;
```

Gets the angle between the vector and the positive x-axis in radians.

###### Returns

`number`

The angle in radians in the range `[0, π]`.

###### Implementation of

[`Vec4Like`](#vec4like).[`angleX`](#property-anglex-2)

##### angleY

###### Get Signature

```ts
get angleY(): number;
```

Gets the angle between the vector and the positive y-axis in radians.

###### Returns

`number`

The angle in radians in the range `[0, π]`.

###### Implementation of

[`Vec4Like`](#vec4like).[`angleY`](#property-angley-2)

##### angleZ

###### Get Signature

```ts
get angleZ(): number;
```

Gets the angle between the vector and the positive z-axis in radians.

###### Returns

`number`

The angle in radians in the range `[0, π]`.

###### Implementation of

[`Vec4Like`](#vec4like).[`angleZ`](#property-anglez-1)

##### magnitude

###### Get Signature

```ts
get magnitude(): number;
```

Gets the magnitude (length) of the vector.

###### Returns

`number`

The magnitude of the vector.

###### Set Signature

```ts
set magnitude(m): void;
```

Sets the magnitude (length) of the vector, maintaining its direction.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `m` | `number` | The new magnitude. |

###### Returns

`void`

###### Implementation of

[`Vec4Like`](#vec4like).[`magnitude`](#property-magnitude-2)

##### magnitudeSq

###### Get Signature

```ts
get magnitudeSq(): number;
```

Gets the squared magnitude (length) of the vector.

###### Returns

`number`

The squared magnitude of the vector.

###### Implementation of

[`Vec4Like`](#vec4like).[`magnitudeSq`](#property-magnitudesq-2)

##### xyzw

###### Get Signature

```ts
get xyzw(): ArrayVector4D;
```

Gets a copy of the vector's components as a 4-element array.

###### Returns

[`ArrayVector4D`](#arrayvector4d)

A tuple `[x, y, z, w]`.

###### Set Signature

```ts
set xyzw(xyzw): void;
```

Sets all components of the vector at once.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `xyzw` | [`ArrayVector4D`](#arrayvector4d) | An array containing the new x, y, z, and w components. |

###### Returns

`void`

###### Implementation of

[`Vec4Like`](#vec4like).[`xyzw`](#property-xyzw)

#### Methods

##### \[iterator\]()

```ts
[iterator](): IterableIterator<number>;
```

Iterator over this vector's components.

###### Returns

`IterableIterator`\<`number`\>

###### Yields

The x, y, z, and w components of the vector.

###### Implementation of

[`Vec4Like`](#vec4like).[`[iterator]`](#iterator-11)

##### apply()

```ts
apply<TArgs>(fn, ...args): this;
```

Applies a 4D vector operation in-place, passing `this` as both the input and `out` argument.

###### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-targs-8"></a> `TArgs` *extends* `unknown`[] |

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `fn` | (`v`, ...`args`) => [`Vec4DLike`](#vec4dlike) | The vector operation function to apply. |
| ...`args` | `NoInfer`\<`TArgs`\> | Additional arguments required by `fn` (excluding `out`). |

###### Returns

`this`

`this` instance for method chaining.

###### Implementation of

[`Vec4Like`](#vec4like).[`apply`](#apply-11)

##### toJSON()

```ts
toJSON(): XYZWObject;
```

Serializes the vector to a JSON-friendly format.

###### Returns

[`XYZWObject`](#xyzwobject)

A plain object with `x`, `y`, `z`, and `w` properties.

###### Implementation of

[`Vec4Like`](#vec4like).[`toJSON`](#tojson-11)

##### toObject()

```ts
toObject(): XYZWObject;
```

Converts the vector to a plain object.

###### Returns

[`XYZWObject`](#xyzwobject)

An object with `x`, `y`, `z`, and `w` properties.

###### Implementation of

[`Vec4Like`](#vec4like).[`toObject`](#toobject-11)

##### toString()

```ts
toString(): string;
```

Returns a string representation of the vector.

###### Returns

`string`

A string in the format `"Vec4(x, y, z, w)"`.

###### Implementation of

[`Vec4Like`](#vec4like).[`toString`](#tostring-11)

##### one()

```ts
static one(): Vec4;
```

Creates a vector with all components set to `1`.

###### Returns

[`Vec4`](#vec4)

A new `Vec4` instance representing `(1, 1, 1, 1)`.

##### zero()

```ts
static zero(): Vec4;
```

Creates a zero vector `(0, 0, 0, 0)`.

###### Returns

[`Vec4`](#vec4)

A new `Vec4` instance representing a zero vector.

## Interfaces

### ArrayProxyVec2Options

Configuration options for `ArrayProxyVec2`.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-3"></a> `T` *extends* [`ProxyArrayVectorTarget`](#proxyarrayvectortarget) |

#### Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="property-defaultvalue"></a> `defaultValue?` | [`Vec2DLike`](#vec2dlike) | Initial values written into the target array upon construction. |
| <a id="property-onchange-3"></a> `onChange?` | (`v`) => `void` | Callback invoked whenever the vector's components or binding change. |

***

### ArrayProxyVec3Options

Configuration options for `ArrayProxyVec3`.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-4"></a> `T` *extends* [`ProxyArrayVectorTarget`](#proxyarrayvectortarget) |

#### Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="property-defaultvalue-1"></a> `defaultValue?` | [`Vec3DLike`](#vec3dlike) | Initial values written into the target array upon construction. |
| <a id="property-onchange-4"></a> `onChange?` | (`v`) => `void` | Callback invoked whenever the vector's components or binding change. |

***

### ArrayProxyVec4Options

Configuration options for `ArrayProxyVec4`.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-5"></a> `T` *extends* [`ProxyArrayVectorTarget`](#proxyarrayvectortarget) |

#### Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="property-defaultvalue-2"></a> `defaultValue?` | [`Vec4DLike`](#vec4dlike) | Initial values written into the target array upon construction. |
| <a id="property-onchange-5"></a> `onChange?` | (`v`) => `void` | Callback invoked whenever the vector's components or binding change. |

***

### Settable2D

Internal interface for containers supporting atomic 2D component assignment.

#### Methods

##### \[SET\_2D\]()

```ts
[SET_2D](x, y): void;
```

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `x` | `number` |
| `y` | `number` |

###### Returns

`void`

***

### Settable3D

Internal interface for containers supporting atomic 3D component assignment.

#### Methods

##### \[SET\_3D\]()

```ts
[SET_3D](
   x, 
   y, 
   z
): void;
```

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `x` | `number` |
| `y` | `number` |
| `z` | `number` |

###### Returns

`void`

***

### Settable4D

Internal interface for containers supporting atomic 4D component assignment.

#### Methods

##### \[SET\_4D\]()

```ts
[SET_4D](
   x, 
   y, 
   z, 
   w
): void;
```

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `x` | `number` |
| `y` | `number` |
| `z` | `number` |
| `w` | `number` |

###### Returns

`void`

***

### Vec2Like

Common interface for 2D vector container classes.

#### Extends

- [`XYObject`](#xyobject)

#### Properties

| Property | Modifier | Type | Inherited from |
| ------ | ------ | ------ | ------ |
| <a id="property-anglex"></a> `angleX` | `public` | `number` | - |
| <a id="property-angley"></a> `angleY` | `public` | `number` | - |
| <a id="property-magnitude"></a> `magnitude` | `public` | `number` | - |
| <a id="property-magnitudesq"></a> `magnitudeSq` | `readonly` | `number` | - |
| <a id="property-x-3"></a> `x` | `public` | `number` | [`XYObject`](#xyobject).[`x`](#property-x-6) |
| <a id="property-xy"></a> `xy` | `public` | [`ArrayVector2D`](#arrayvector2d) | - |
| <a id="property-y-3"></a> `y` | `public` | `number` | [`XYObject`](#xyobject).[`y`](#property-y-6) |

#### Methods

##### \[iterator\]()

```ts
[iterator](): IterableIterator<number>;
```

###### Returns

`IterableIterator`\<`number`\>

##### apply()

```ts
apply<TArgs>(fn, ...args): this;
```

###### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-targs-9"></a> `TArgs` *extends* `unknown`[] |

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `fn` | (`v`, ...`args`) => [`Vec2DLike`](#vec2dlike) |
| ...`args` | `NoInfer`\<`TArgs`\> |

###### Returns

`this`

##### toJSON()

```ts
toJSON(): XYObject;
```

###### Returns

[`XYObject`](#xyobject)

##### toObject()

```ts
toObject(): XYObject;
```

###### Returns

[`XYObject`](#xyobject)

##### toString()

```ts
toString(): string;
```

Returns a string representation of an object.

###### Returns

`string`

***

### Vec3Like

Common interface for 3D vector container classes.

#### Extends

- [`XYZObject`](#xyzobject)

#### Properties

| Property | Modifier | Type | Inherited from |
| ------ | ------ | ------ | ------ |
| <a id="property-anglex-1"></a> `angleX` | `readonly` | `number` | - |
| <a id="property-angley-1"></a> `angleY` | `readonly` | `number` | - |
| <a id="property-anglez"></a> `angleZ` | `readonly` | `number` | - |
| <a id="property-magnitude-1"></a> `magnitude` | `public` | `number` | - |
| <a id="property-magnitudesq-1"></a> `magnitudeSq` | `readonly` | `number` | - |
| <a id="property-x-4"></a> `x` | `public` | `number` | [`XYZObject`](#xyzobject).[`x`](#property-x-7) |
| <a id="property-xyz"></a> `xyz` | `public` | [`ArrayVector3D`](#arrayvector3d) | - |
| <a id="property-y-4"></a> `y` | `public` | `number` | [`XYZObject`](#xyzobject).[`y`](#property-y-7) |
| <a id="property-z-2"></a> `z` | `public` | `number` | [`XYZObject`](#xyzobject).[`z`](#property-z-4) |

#### Methods

##### \[iterator\]()

```ts
[iterator](): IterableIterator<number>;
```

###### Returns

`IterableIterator`\<`number`\>

##### apply()

```ts
apply<TArgs>(fn, ...args): this;
```

###### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-targs-10"></a> `TArgs` *extends* `unknown`[] |

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `fn` | (`v`, ...`args`) => [`Vec3DLike`](#vec3dlike) |
| ...`args` | `NoInfer`\<`TArgs`\> |

###### Returns

`this`

##### toJSON()

```ts
toJSON(): XYZObject;
```

###### Returns

[`XYZObject`](#xyzobject)

##### toObject()

```ts
toObject(): XYZObject;
```

###### Returns

[`XYZObject`](#xyzobject)

##### toString()

```ts
toString(): string;
```

Returns a string representation of an object.

###### Returns

`string`

***

### Vec4Like

Common interface for 4D vector container classes.

#### Extends

- [`XYZWObject`](#xyzwobject)

#### Properties

| Property | Modifier | Type | Inherited from |
| ------ | ------ | ------ | ------ |
| <a id="property-anglew"></a> `angleW` | `readonly` | `number` | - |
| <a id="property-anglex-2"></a> `angleX` | `readonly` | `number` | - |
| <a id="property-angley-2"></a> `angleY` | `readonly` | `number` | - |
| <a id="property-anglez-1"></a> `angleZ` | `readonly` | `number` | - |
| <a id="property-magnitude-2"></a> `magnitude` | `public` | `number` | - |
| <a id="property-magnitudesq-2"></a> `magnitudeSq` | `readonly` | `number` | - |
| <a id="property-w-1"></a> `w` | `public` | `number` | [`XYZWObject`](#xyzwobject).[`w`](#property-w-2) |
| <a id="property-x-5"></a> `x` | `public` | `number` | [`XYZWObject`](#xyzwobject).[`x`](#property-x-8) |
| <a id="property-xyzw"></a> `xyzw` | `public` | [`ArrayVector4D`](#arrayvector4d) | - |
| <a id="property-y-5"></a> `y` | `public` | `number` | [`XYZWObject`](#xyzwobject).[`y`](#property-y-8) |
| <a id="property-z-3"></a> `z` | `public` | `number` | [`XYZWObject`](#xyzwobject).[`z`](#property-z-5) |

#### Methods

##### \[iterator\]()

```ts
[iterator](): IterableIterator<number>;
```

###### Returns

`IterableIterator`\<`number`\>

##### apply()

```ts
apply<TArgs>(fn, ...args): this;
```

###### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-targs-11"></a> `TArgs` *extends* `unknown`[] |

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `fn` | (`v`, ...`args`) => [`Vec4DLike`](#vec4dlike) |
| ...`args` | `NoInfer`\<`TArgs`\> |

###### Returns

`this`

##### toJSON()

```ts
toJSON(): XYZWObject;
```

###### Returns

[`XYZWObject`](#xyzwobject)

##### toObject()

```ts
toObject(): XYZWObject;
```

###### Returns

[`XYZWObject`](#xyzwobject)

##### toString()

```ts
toString(): string;
```

Returns a string representation of an object.

###### Returns

`string`

***

### XYObject

#### Extended by

- [`Vec2Like`](#vec2like)

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-x-6"></a> `x` | `number` |
| <a id="property-y-6"></a> `y` | `number` |

***

### XYZObject

#### Extended by

- [`Vec3Like`](#vec3like)

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-x-7"></a> `x` | `number` |
| <a id="property-y-7"></a> `y` | `number` |
| <a id="property-z-4"></a> `z` | `number` |

***

### XYZWObject

#### Extended by

- [`Vec4Like`](#vec4like)

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-w-2"></a> `w` | `number` |
| <a id="property-x-8"></a> `x` | `number` |
| <a id="property-y-8"></a> `y` | `number` |
| <a id="property-z-5"></a> `z` | `number` |

## Type Aliases

### ArrayVector2D

```ts
type ArrayVector2D = [number, number];
```

2D vector as a 2-element tuple.

***

### ArrayVector3D

```ts
type ArrayVector3D = [number, number, number];
```

3D vector as a 3-element tuple.

***

### ArrayVector4D

```ts
type ArrayVector4D = [number, number, number, number];
```

4D vector as a 4-element tuple.

***

### ProxyArrayVectorTarget

```ts
type ProxyArrayVectorTarget = number[] | Float32Array | Float64Array;
```

Valid target for a ProxyVectorArray.

***

### TypedArray2D

```ts
type TypedArray2D = Float32Array | Float64Array;
```

2D vector backed by a floating-point TypedArray.

***

### TypedArray3D

```ts
type TypedArray3D = Float32Array | Float64Array;
```

3D vector backed by a floating-point TypedArray.

***

### TypedArray4D

```ts
type TypedArray4D = Float32Array | Float64Array;
```

4D vector backed by a floating-point TypedArray.

***

### Vec2DLike

```ts
type Vec2DLike = 
  | XYObject
  | ArrayVector2D
  | TypedArray2D;
```

Any 2D vector-like representation accepted by 2D vector operations.

***

### Vec2Operation

```ts
type Vec2Operation<TSelf, TArgs> = (v, ...args) => Vec2DLike;
```

Function signature for a 2D vector operation compatible with `.apply()`.

#### Type Parameters

| Type Parameter | Default type |
| ------ | ------ |
| <a id="type-parameter-tself"></a> `TSelf` *extends* [`Vec2DLike`](#vec2dlike) | - |
| <a id="type-parameter-targs-12"></a> `TArgs` *extends* `unknown`[] | `any`[] |

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `v` | `TSelf` |
| ...`args` | \[`...TArgs`, `out`: `TSelf`\] |

#### Returns

[`Vec2DLike`](#vec2dlike)

***

### Vec3DLike

```ts
type Vec3DLike = 
  | XYZObject
  | ArrayVector3D
  | TypedArray3D;
```

Any 3D vector-like representation accepted by 3D vector operations.

***

### Vec3Operation

```ts
type Vec3Operation<TSelf, TArgs> = (v, ...args) => Vec3DLike;
```

Function signature for a 3D vector operation compatible with `.apply()`.

#### Type Parameters

| Type Parameter | Default type |
| ------ | ------ |
| <a id="type-parameter-tself-1"></a> `TSelf` *extends* [`Vec3DLike`](#vec3dlike) | - |
| <a id="type-parameter-targs-13"></a> `TArgs` *extends* `unknown`[] | `any`[] |

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `v` | `TSelf` |
| ...`args` | \[`...TArgs`, `out`: `TSelf`\] |

#### Returns

[`Vec3DLike`](#vec3dlike)

***

### Vec4DLike

```ts
type Vec4DLike = 
  | XYZWObject
  | ArrayVector4D
  | TypedArray4D;
```

Any 4D vector-like representation accepted by 4D vector operations.

***

### Vec4Operation

```ts
type Vec4Operation<TSelf, TArgs> = (v, ...args) => Vec4DLike;
```

Function signature for a 4D vector operation compatible with `.apply()`.

#### Type Parameters

| Type Parameter | Default type |
| ------ | ------ |
| <a id="type-parameter-tself-2"></a> `TSelf` *extends* [`Vec4DLike`](#vec4dlike) | - |
| <a id="type-parameter-targs-14"></a> `TArgs` *extends* `unknown`[] | `any`[] |

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `v` | `TSelf` |
| ...`args` | \[`...TArgs`, `out`: `TSelf`\] |

#### Returns

[`Vec4DLike`](#vec4dlike)

## Functions

### add2D()

#### Call Signature

```ts
function add2D(a, b): Vec2;
```

Adds two 2D vectors (`a + b`).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec2DLike`](#vec2dlike) | First vector. |
| `b` | [`Vec2DLike`](#vec2dlike) | Second vector. |

##### Returns

[`Vec2`](#vec2)

A new `Vec2` containing the sum.

#### Call Signature

```ts
function add2D<TOut>(
   a, 
   b, 
   out
): TOut;
```

Adds two 2D vectors (`a + b`) and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout"></a> `TOut` *extends* [`Vec2DLike`](#vec2dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec2DLike`](#vec2dlike) | First vector. |
| `b` | [`Vec2DLike`](#vec2dlike) | Second vector. |
| `out` | `TOut` | Target vector to receive the sum. |

##### Returns

`TOut`

The `out` vector.

***

### add3D()

#### Call Signature

```ts
function add3D(a, b): Vec3;
```

Adds two 3D vectors (`a + b`).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec3DLike`](#vec3dlike) | First vector. |
| `b` | [`Vec3DLike`](#vec3dlike) | Second vector. |

##### Returns

[`Vec3`](#vec3)

A new `Vec3` containing the sum.

#### Call Signature

```ts
function add3D<TOut>(
   a, 
   b, 
   out
): TOut;
```

Adds two 3D vectors (`a + b`) and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-1"></a> `TOut` *extends* [`Vec3DLike`](#vec3dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec3DLike`](#vec3dlike) | First vector. |
| `b` | [`Vec3DLike`](#vec3dlike) | Second vector. |
| `out` | `TOut` | Target vector to receive the sum. |

##### Returns

`TOut`

The `out` vector.

***

### add4D()

#### Call Signature

```ts
function add4D(a, b): Vec4;
```

Adds two 4D vectors (`a + b`).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec4DLike`](#vec4dlike) | First vector. |
| `b` | [`Vec4DLike`](#vec4dlike) | Second vector. |

##### Returns

[`Vec4`](#vec4)

A new `Vec4` containing the sum.

#### Call Signature

```ts
function add4D<TOut>(
   a, 
   b, 
   out
): TOut;
```

Adds two 4D vectors (`a + b`) and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-2"></a> `TOut` *extends* [`Vec4DLike`](#vec4dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec4DLike`](#vec4dlike) | First vector. |
| `b` | [`Vec4DLike`](#vec4dlike) | Second vector. |
| `out` | `TOut` | Target vector to receive the sum. |

##### Returns

`TOut`

The `out` vector.

***

### angleBetween2D()

```ts
function angleBetween2D(a, b): number;
```

Calculates the signed angle between two 2D vectors in radians.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec2DLike`](#vec2dlike) | First vector. |
| `b` | [`Vec2DLike`](#vec2dlike) | Second vector. |

#### Returns

`number`

Angle between the vectors in radians.

***

### angleBetween3D()

```ts
function angleBetween3D(a, b): number;
```

Calculates the angle between two 3D vectors in radians.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec3DLike`](#vec3dlike) | First vector. |
| `b` | [`Vec3DLike`](#vec3dlike) | Second vector. |

#### Returns

`number`

Angle between the vectors in radians in the range `[0, π]`.

***

### angleBetween4D()

```ts
function angleBetween4D(a, b): number;
```

Calculates the angle between two 4D vectors in radians.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec4DLike`](#vec4dlike) | First vector. |
| `b` | [`Vec4DLike`](#vec4dlike) | Second vector. |

#### Returns

`number`

Angle between the vectors in radians in the range `[0, π]`.

***

### angleW4D()

```ts
function angleW4D(v): number;
```

Gets the angle between a 4D vector and the positive w-axis in radians.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Input vector. |

#### Returns

`number`

Angle in radians in the range `[0, π]`.

***

### angleX2D()

```ts
function angleX2D(v): number;
```

Gets the angle between a 2D vector and the positive x-axis in radians.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |

#### Returns

`number`

Angle in radians, always in the range `[0, 2π)`.

***

### angleX3D()

```ts
function angleX3D(v): number;
```

Gets the angle between a 3D vector and the positive x-axis in radians.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |

#### Returns

`number`

Angle in radians in the range `[0, π]`.

***

### angleX4D()

```ts
function angleX4D(v): number;
```

Gets the angle between a 4D vector and the positive x-axis in radians.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Input vector. |

#### Returns

`number`

Angle in radians in the range `[0, π]`.

***

### angleY2D()

```ts
function angleY2D(v): number;
```

Gets the angle between a 2D vector and the positive y-axis in radians.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |

#### Returns

`number`

Angle in radians, always in the range `[0, 2π)`.

***

### angleY3D()

```ts
function angleY3D(v): number;
```

Gets the angle between a 3D vector and the positive y-axis in radians.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |

#### Returns

`number`

Angle in radians in the range `[0, π]`.

***

### angleY4D()

```ts
function angleY4D(v): number;
```

Gets the angle between a 4D vector and the positive y-axis in radians.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Input vector. |

#### Returns

`number`

Angle in radians in the range `[0, π]`.

***

### angleZ3D()

```ts
function angleZ3D(v): number;
```

Gets the angle between a 3D vector and the positive z-axis in radians.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |

#### Returns

`number`

Angle in radians in the range `[0, π]`.

***

### angleZ4D()

```ts
function angleZ4D(v): number;
```

Gets the angle between a 4D vector and the positive z-axis in radians.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Input vector. |

#### Returns

`number`

Angle in radians in the range `[0, π]`.

***

### clamp2D()

#### Call Signature

```ts
function clamp2D(
   v, 
   min, 
   max
): Vec2;
```

Clamps the magnitude of a 2D vector between `min` and `max`.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |
| `min` | `number` | Minimum magnitude. |
| `max` | `number` | Maximum magnitude. |

##### Returns

[`Vec2`](#vec2)

A new `Vec2` containing the clamped vector.

#### Call Signature

```ts
function clamp2D<TOut>(
   v, 
   min, 
   max, 
   out
): TOut;
```

Clamps the magnitude of a 2D vector between `min` and `max` and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-3"></a> `TOut` *extends* [`Vec2DLike`](#vec2dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |
| `min` | `number` | Minimum magnitude. |
| `max` | `number` | Maximum magnitude. |
| `out` | `TOut` | Target vector to receive the clamped vector. |

##### Returns

`TOut`

The `out` vector.

***

### clamp3D()

#### Call Signature

```ts
function clamp3D(
   v, 
   min, 
   max
): Vec3;
```

Clamps the magnitude of a 3D vector between `min` and `max`.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |
| `min` | `number` | Minimum magnitude. |
| `max` | `number` | Maximum magnitude. |

##### Returns

[`Vec3`](#vec3)

A new `Vec3` containing the clamped vector.

#### Call Signature

```ts
function clamp3D<TOut>(
   v, 
   min, 
   max, 
   out
): TOut;
```

Clamps the magnitude of a 3D vector between `min` and `max` and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-4"></a> `TOut` *extends* [`Vec3DLike`](#vec3dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |
| `min` | `number` | Minimum magnitude. |
| `max` | `number` | Maximum magnitude. |
| `out` | `TOut` | Target vector to receive the clamped vector. |

##### Returns

`TOut`

The `out` vector.

***

### clamp4D()

#### Call Signature

```ts
function clamp4D(
   v, 
   min, 
   max
): Vec4;
```

Clamps the magnitude of a 4D vector between `min` and `max`.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Input vector. |
| `min` | `number` | Minimum magnitude. |
| `max` | `number` | Maximum magnitude. |

##### Returns

[`Vec4`](#vec4)

A new `Vec4` containing the clamped vector.

#### Call Signature

```ts
function clamp4D<TOut>(
   v, 
   min, 
   max, 
   out
): TOut;
```

Clamps the magnitude of a 4D vector between `min` and `max` and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-5"></a> `TOut` *extends* [`Vec4DLike`](#vec4dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Input vector. |
| `min` | `number` | Minimum magnitude. |
| `max` | `number` | Maximum magnitude. |
| `out` | `TOut` | Target vector to receive the clamped vector. |

##### Returns

`TOut`

The `out` vector.

***

### clone2D()

#### Call Signature

```ts
function clone2D(v): Vec2;
```

Clones a 2D vector into a new `Vec2` instance.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Vector to clone. |

##### Returns

[`Vec2`](#vec2)

A new `Vec2` with the same components.

#### Call Signature

```ts
function clone2D<TOut>(v, out): TOut;
```

Copies the components of `v` into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-6"></a> `TOut` *extends* [`Vec2DLike`](#vec2dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Vector to clone. |
| `out` | `TOut` | Target vector to receive the cloned components. |

##### Returns

`TOut`

The `out` vector.

***

### clone3D()

#### Call Signature

```ts
function clone3D(v): Vec3;
```

Clones a 3D vector into a new `Vec3` instance.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Vector to clone. |

##### Returns

[`Vec3`](#vec3)

A new `Vec3` with the same components.

#### Call Signature

```ts
function clone3D<TOut>(v, out): TOut;
```

Copies the components of `v` into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-7"></a> `TOut` *extends* [`Vec3DLike`](#vec3dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Vector to clone. |
| `out` | `TOut` | Target vector to receive the cloned components. |

##### Returns

`TOut`

The `out` vector.

***

### clone4D()

#### Call Signature

```ts
function clone4D(v): Vec4;
```

Clones a 4D vector into a new `Vec4` instance.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Vector to clone. |

##### Returns

[`Vec4`](#vec4)

A new `Vec4` with the same components.

#### Call Signature

```ts
function clone4D<TOut>(v, out): TOut;
```

Copies the components of `v` into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-8"></a> `TOut` *extends* [`Vec4DLike`](#vec4dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Vector to clone. |
| `out` | `TOut` | Target vector to receive the cloned components. |

##### Returns

`TOut`

The `out` vector.

***

### copy2D()

```ts
function copy2D<TOut>(target, source): TOut;
```

Copies the components of `source` into `target`.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-9"></a> `TOut` *extends* [`Vec2DLike`](#vec2dlike) |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `target` | `TOut` | Destination vector to mutate. |
| `source` | [`Vec2DLike`](#vec2dlike) | Source vector to copy from. |

#### Returns

`TOut`

The `target` vector.

***

### copy3D()

```ts
function copy3D<TOut>(target, source): TOut;
```

Copies the components of `source` into `target`.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-10"></a> `TOut` *extends* [`Vec3DLike`](#vec3dlike) |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `target` | `TOut` | Destination vector to mutate. |
| `source` | [`Vec3DLike`](#vec3dlike) | Source vector to copy from. |

#### Returns

`TOut`

The `target` vector.

***

### copy4D()

```ts
function copy4D<TOut>(target, source): TOut;
```

Copies the components of `source` into `target`.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-11"></a> `TOut` *extends* [`Vec4DLike`](#vec4dlike) |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `target` | `TOut` | Destination vector to mutate. |
| `source` | [`Vec4DLike`](#vec4dlike) | Source vector to copy from. |

#### Returns

`TOut`

The `target` vector.

***

### cross2D()

```ts
function cross2D(a, b): number;
```

Calculates the 2D cross product (scalar z-component) of two 2D vectors.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec2DLike`](#vec2dlike) | First vector. |
| `b` | [`Vec2DLike`](#vec2dlike) | Second vector. |

#### Returns

`number`

Cross product (`ax * by - ay * bx`).

***

### cross3D()

#### Call Signature

```ts
function cross3D(a, b): Vec3;
```

Calculates the cross product of two 3D vectors (`a × b`).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec3DLike`](#vec3dlike) | First vector. |
| `b` | [`Vec3DLike`](#vec3dlike) | Second vector. |

##### Returns

[`Vec3`](#vec3)

A new `Vec3` containing the cross product.

#### Call Signature

```ts
function cross3D<TOut>(
   a, 
   b, 
   out
): TOut;
```

Calculates the cross product of two 3D vectors (`a × b`) and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-12"></a> `TOut` *extends* [`Vec3DLike`](#vec3dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec3DLike`](#vec3dlike) | First vector. |
| `b` | [`Vec3DLike`](#vec3dlike) | Second vector. |
| `out` | `TOut` | Target vector to receive the cross product. |

##### Returns

`TOut`

The `out` vector.

***

### distance2D()

```ts
function distance2D(a, b): number;
```

Calculates the Euclidean distance between two 2D vectors.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec2DLike`](#vec2dlike) | First vector. |
| `b` | [`Vec2DLike`](#vec2dlike) | Second vector. |

#### Returns

`number`

Euclidean distance.

***

### distance3D()

```ts
function distance3D(a, b): number;
```

Calculates the Euclidean distance between two 3D vectors.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec3DLike`](#vec3dlike) | First vector. |
| `b` | [`Vec3DLike`](#vec3dlike) | Second vector. |

#### Returns

`number`

Euclidean distance.

***

### distance4D()

```ts
function distance4D(a, b): number;
```

Calculates the Euclidean distance between two 4D vectors.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec4DLike`](#vec4dlike) | First vector. |
| `b` | [`Vec4DLike`](#vec4dlike) | Second vector. |

#### Returns

`number`

Euclidean distance.

***

### distanceChebyshev2D()

```ts
function distanceChebyshev2D(a, b): number;
```

Calculates the Chebyshev distance between two 2D vectors.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec2DLike`](#vec2dlike) | First vector. |
| `b` | [`Vec2DLike`](#vec2dlike) | Second vector. |

#### Returns

`number`

Chebyshev distance.

***

### distanceChebyshev3D()

```ts
function distanceChebyshev3D(a, b): number;
```

Calculates the Chebyshev distance between two 3D vectors.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec3DLike`](#vec3dlike) | First vector. |
| `b` | [`Vec3DLike`](#vec3dlike) | Second vector. |

#### Returns

`number`

Chebyshev distance.

***

### distanceChebyshev4D()

```ts
function distanceChebyshev4D(a, b): number;
```

Calculates the Chebyshev distance between two 4D vectors.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec4DLike`](#vec4dlike) | First vector. |
| `b` | [`Vec4DLike`](#vec4dlike) | Second vector. |

#### Returns

`number`

Chebyshev distance.

***

### distanceManhattan2D()

```ts
function distanceManhattan2D(a, b): number;
```

Calculates the Manhattan distance between two 2D vectors.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec2DLike`](#vec2dlike) | First vector. |
| `b` | [`Vec2DLike`](#vec2dlike) | Second vector. |

#### Returns

`number`

Manhattan distance.

***

### distanceManhattan3D()

```ts
function distanceManhattan3D(a, b): number;
```

Calculates the Manhattan distance between two 3D vectors.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec3DLike`](#vec3dlike) | First vector. |
| `b` | [`Vec3DLike`](#vec3dlike) | Second vector. |

#### Returns

`number`

Manhattan distance.

***

### distanceManhattan4D()

```ts
function distanceManhattan4D(a, b): number;
```

Calculates the Manhattan distance between two 4D vectors.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec4DLike`](#vec4dlike) | First vector. |
| `b` | [`Vec4DLike`](#vec4dlike) | Second vector. |

#### Returns

`number`

Manhattan distance.

***

### distanceMinkowski2D()

```ts
function distanceMinkowski2D(
   a, 
   b, 
   p
): number;
```

Calculates the Minkowski distance of order `p` between two 2D vectors.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec2DLike`](#vec2dlike) | First vector. |
| `b` | [`Vec2DLike`](#vec2dlike) | Second vector. |
| `p` | `number` | Order of the Minkowski distance. |

#### Returns

`number`

Minkowski distance.

***

### distanceMinkowski3D()

```ts
function distanceMinkowski3D(
   a, 
   b, 
   p
): number;
```

Calculates the Minkowski distance of order `p` between two 3D vectors.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec3DLike`](#vec3dlike) | First vector. |
| `b` | [`Vec3DLike`](#vec3dlike) | Second vector. |
| `p` | `number` | Order of the Minkowski distance. |

#### Returns

`number`

Minkowski distance.

***

### distanceMinkowski4D()

```ts
function distanceMinkowski4D(
   a, 
   b, 
   p
): number;
```

Calculates the Minkowski distance of order `p` between two 4D vectors.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec4DLike`](#vec4dlike) | First vector. |
| `b` | [`Vec4DLike`](#vec4dlike) | Second vector. |
| `p` | `number` | Order of the Minkowski distance. |

#### Returns

`number`

Minkowski distance.

***

### distanceSq2D()

```ts
function distanceSq2D(a, b): number;
```

Calculates the squared Euclidean distance between two 2D vectors.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec2DLike`](#vec2dlike) | First vector. |
| `b` | [`Vec2DLike`](#vec2dlike) | Second vector. |

#### Returns

`number`

Squared Euclidean distance.

***

### distanceSq3D()

```ts
function distanceSq3D(a, b): number;
```

Calculates the squared Euclidean distance between two 3D vectors.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec3DLike`](#vec3dlike) | First vector. |
| `b` | [`Vec3DLike`](#vec3dlike) | Second vector. |

#### Returns

`number`

Squared Euclidean distance.

***

### distanceSq4D()

```ts
function distanceSq4D(a, b): number;
```

Calculates the squared Euclidean distance between two 4D vectors.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec4DLike`](#vec4dlike) | First vector. |
| `b` | [`Vec4DLike`](#vec4dlike) | Second vector. |

#### Returns

`number`

Squared Euclidean distance.

***

### divide2D()

#### Call Signature

```ts
function divide2D(a, b): Vec2;
```

Divides vector `a` by vector `b` component-wise (`a / b`).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec2DLike`](#vec2dlike) | Dividend vector. |
| `b` | [`Vec2DLike`](#vec2dlike) | Divisor vector. |

##### Returns

[`Vec2`](#vec2)

A new `Vec2` containing the component-wise quotient.

#### Call Signature

```ts
function divide2D<TOut>(
   a, 
   b, 
   out
): TOut;
```

Divides vector `a` by vector `b` component-wise (`a / b`) and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-13"></a> `TOut` *extends* [`Vec2DLike`](#vec2dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec2DLike`](#vec2dlike) | Dividend vector. |
| `b` | [`Vec2DLike`](#vec2dlike) | Divisor vector. |
| `out` | `TOut` | Target vector to receive the quotient. |

##### Returns

`TOut`

The `out` vector.

***

### divide3D()

#### Call Signature

```ts
function divide3D(a, b): Vec3;
```

Divides vector `a` by vector `b` component-wise (`a / b`).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec3DLike`](#vec3dlike) | Dividend vector. |
| `b` | [`Vec3DLike`](#vec3dlike) | Divisor vector. |

##### Returns

[`Vec3`](#vec3)

A new `Vec3` containing the component-wise quotient.

#### Call Signature

```ts
function divide3D<TOut>(
   a, 
   b, 
   out
): TOut;
```

Divides vector `a` by vector `b` component-wise (`a / b`) and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-14"></a> `TOut` *extends* [`Vec3DLike`](#vec3dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec3DLike`](#vec3dlike) | Dividend vector. |
| `b` | [`Vec3DLike`](#vec3dlike) | Divisor vector. |
| `out` | `TOut` | Target vector to receive the quotient. |

##### Returns

`TOut`

The `out` vector.

***

### divide4D()

#### Call Signature

```ts
function divide4D(a, b): Vec4;
```

Divides vector `a` by vector `b` component-wise (`a / b`).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec4DLike`](#vec4dlike) | Dividend vector. |
| `b` | [`Vec4DLike`](#vec4dlike) | Divisor vector. |

##### Returns

[`Vec4`](#vec4)

A new `Vec4` containing the component-wise quotient.

#### Call Signature

```ts
function divide4D<TOut>(
   a, 
   b, 
   out
): TOut;
```

Divides vector `a` by vector `b` component-wise (`a / b`) and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-15"></a> `TOut` *extends* [`Vec4DLike`](#vec4dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec4DLike`](#vec4dlike) | Dividend vector. |
| `b` | [`Vec4DLike`](#vec4dlike) | Divisor vector. |
| `out` | `TOut` | Target vector to receive the quotient. |

##### Returns

`TOut`

The `out` vector.

***

### dot2D()

```ts
function dot2D(a, b): number;
```

Calculates the dot product of two 2D vectors.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec2DLike`](#vec2dlike) | First vector. |
| `b` | [`Vec2DLike`](#vec2dlike) | Second vector. |

#### Returns

`number`

Dot product.

***

### dot3D()

```ts
function dot3D(a, b): number;
```

Calculates the dot product of two 3D vectors.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec3DLike`](#vec3dlike) | First vector. |
| `b` | [`Vec3DLike`](#vec3dlike) | Second vector. |

#### Returns

`number`

Dot product.

***

### dot4D()

```ts
function dot4D(a, b): number;
```

Calculates the dot product of two 4D vectors.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec4DLike`](#vec4dlike) | First vector. |
| `b` | [`Vec4DLike`](#vec4dlike) | Second vector. |

#### Returns

`number`

Dot product.

***

### fromAngleX2D()

#### Call Signature

```ts
function fromAngleX2D(phi, magnitude?): Vec2;
```

Creates a 2D vector from an angle relative to the positive x-axis.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `phi` | `number` | Angle in radians. |
| `magnitude?` | `number` | Vector magnitude (default: `1`). |

##### Returns

[`Vec2`](#vec2)

A new `Vec2`.

#### Call Signature

```ts
function fromAngleX2D<TOut>(
   phi, 
   magnitude, 
   out
): TOut;
```

Writes a 2D vector computed from an x-axis angle and magnitude into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-16"></a> `TOut` *extends* [`Vec2DLike`](#vec2dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `phi` | `number` | Angle in radians. |
| `magnitude` | `number` \| `undefined` | Vector magnitude (defaults to `1` when `undefined`). |
| `out` | `TOut` | Target vector to receive the result. |

##### Returns

`TOut`

The `out` vector.

***

### fromAngleY2D()

#### Call Signature

```ts
function fromAngleY2D(phi, magnitude?): Vec2;
```

Creates a 2D vector from an angle relative to the positive y-axis.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `phi` | `number` | Angle in radians. |
| `magnitude?` | `number` | Vector magnitude (default: `1`). |

##### Returns

[`Vec2`](#vec2)

A new `Vec2`.

#### Call Signature

```ts
function fromAngleY2D<TOut>(
   phi, 
   magnitude, 
   out
): TOut;
```

Writes a 2D vector computed from a y-axis angle and magnitude into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-17"></a> `TOut` *extends* [`Vec2DLike`](#vec2dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `phi` | `number` | Angle in radians. |
| `magnitude` | `number` \| `undefined` | Vector magnitude (defaults to `1` when `undefined`). |
| `out` | `TOut` | Target vector to receive the result. |

##### Returns

`TOut`

The `out` vector.

***

### fromCylindricalCoords3D()

#### Call Signature

```ts
function fromCylindricalCoords3D(
   r, 
   phi, 
   z
): Vec3;
```

Creates a 3D vector from cylindrical coordinates `(r, phi, z)`.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `r` | `number` | Radial distance in the xy-plane. |
| `phi` | `number` | Azimuthal angle in radians. |
| `z` | `number` | Height along the z-axis. |

##### Returns

[`Vec3`](#vec3)

A new `Vec3`.

#### Call Signature

```ts
function fromCylindricalCoords3D<TOut>(
   r, 
   phi, 
   z, 
   out
): TOut;
```

Writes a 3D vector computed from cylindrical coordinates `(r, phi, z)` into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-18"></a> `TOut` *extends* [`Vec3DLike`](#vec3dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `r` | `number` | Radial distance in the xy-plane. |
| `phi` | `number` | Azimuthal angle in radians. |
| `z` | `number` | Height along the z-axis. |
| `out` | `TOut` | Target vector to receive the result. |

##### Returns

`TOut`

The `out` vector.

***

### fromPolarCoords2D()

#### Call Signature

```ts
function fromPolarCoords2D(phi, magnitude?): Vec2;
```

Creates a 2D vector from polar coordinates `(phi, magnitude)`.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `phi` | `number` | Angle in radians. |
| `magnitude?` | `number` | Radius / magnitude (default: `1`). |

##### Returns

[`Vec2`](#vec2)

A new `Vec2`.

#### Call Signature

```ts
function fromPolarCoords2D<TOut>(
   phi, 
   magnitude, 
   out
): TOut;
```

Writes a 2D vector computed from polar coordinates `(phi, magnitude)` into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-19"></a> `TOut` *extends* [`Vec2DLike`](#vec2dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `phi` | `number` | Angle in radians. |
| `magnitude` | `number` \| `undefined` | Radius / magnitude (defaults to `1` when `undefined`). |
| `out` | `TOut` | Target vector to receive the result. |

##### Returns

`TOut`

The `out` vector.

***

### fromSphericalCoords3D()

#### Call Signature

```ts
function fromSphericalCoords3D(
   theta, 
   phi, 
   magnitude?
): Vec3;
```

Creates a 3D vector from spherical coordinates `(theta, phi, magnitude)`.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `theta` | `number` | Polar angle from the positive z-axis in radians. |
| `phi` | `number` | Azimuthal angle in the xy-plane in radians. |
| `magnitude?` | `number` | Vector magnitude / radius (default: `1`). |

##### Returns

[`Vec3`](#vec3)

A new `Vec3`.

#### Call Signature

```ts
function fromSphericalCoords3D<TOut>(
   theta, 
   phi, 
   magnitude, 
   out
): TOut;
```

Writes a 3D vector computed from spherical coordinates `(theta, phi, magnitude)` into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-20"></a> `TOut` *extends* [`Vec3DLike`](#vec3dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `theta` | `number` | Polar angle from the positive z-axis in radians. |
| `phi` | `number` | Azimuthal angle in the xy-plane in radians. |
| `magnitude` | `number` \| `undefined` | Vector magnitude / radius (defaults to `1` when `undefined`). |
| `out` | `TOut` | Target vector to receive the result. |

##### Returns

`TOut`

The `out` vector.

***

### immutable2D()

```ts
function immutable2D(v): Readonly<Vec2>;
```

Creates a frozen, immutable `Vec2` from any 2D vector-like value.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |

#### Returns

`Readonly`\<[`Vec2`](#vec2)\>

A frozen `Readonly<Vec2>`.

***

### immutable3D()

```ts
function immutable3D(v): Readonly<Vec3>;
```

Creates a frozen, immutable `Vec3` from any 3D vector-like value.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |

#### Returns

`Readonly`\<[`Vec3`](#vec3)\>

A frozen `Readonly<Vec3>`.

***

### immutable4D()

```ts
function immutable4D(v): Readonly<Vec4>;
```

Creates a frozen, immutable `Vec4` from any 4D vector-like value.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Input vector. |

#### Returns

`Readonly`\<[`Vec4`](#vec4)\>

A frozen `Readonly<Vec4>`.

***

### isEqual2D()

```ts
function isEqual2D(a, b): boolean;
```

Checks if two 2D vectors have strictly equal components.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec2DLike`](#vec2dlike) | First vector. |
| `b` | [`Vec2DLike`](#vec2dlike) | Second vector. |

#### Returns

`boolean`

`true` if `a` and `b` are strictly equal, `false` otherwise.

***

### isEqual3D()

```ts
function isEqual3D(a, b): boolean;
```

Checks if two 3D vectors have strictly equal components.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec3DLike`](#vec3dlike) | First vector. |
| `b` | [`Vec3DLike`](#vec3dlike) | Second vector. |

#### Returns

`boolean`

`true` if `a` and `b` are strictly equal, `false` otherwise.

***

### isEqual4D()

```ts
function isEqual4D(a, b): boolean;
```

Checks if two 4D vectors have strictly equal components.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec4DLike`](#vec4dlike) | First vector. |
| `b` | [`Vec4DLike`](#vec4dlike) | Second vector. |

#### Returns

`boolean`

`true` if `a` and `b` are strictly equal, `false` otherwise.

***

### isEqualApprox2D()

```ts
function isEqualApprox2D(
   a, 
   b, 
   epsilon?
): boolean;
```

Compares two 2D vectors within an epsilon tolerance per component.

#### Parameters

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `a` | [`Vec2DLike`](#vec2dlike) | `undefined` | First vector. |
| `b` | [`Vec2DLike`](#vec2dlike) | `undefined` | Second vector. |
| `epsilon?` | `number` | `Number.EPSILON` | Maximum component-wise difference allowed (default: `Number.EPSILON`). |

#### Returns

`boolean`

`true` if the vectors are approximately equal, `false` otherwise.

***

### isEqualApprox3D()

```ts
function isEqualApprox3D(
   a, 
   b, 
   epsilon?
): boolean;
```

Compares two 3D vectors within an epsilon tolerance per component.

#### Parameters

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `a` | [`Vec3DLike`](#vec3dlike) | `undefined` | First vector. |
| `b` | [`Vec3DLike`](#vec3dlike) | `undefined` | Second vector. |
| `epsilon?` | `number` | `Number.EPSILON` | Maximum component-wise difference allowed (default: `Number.EPSILON`). |

#### Returns

`boolean`

`true` if the vectors are approximately equal, `false` otherwise.

***

### isEqualApprox4D()

```ts
function isEqualApprox4D(
   a, 
   b, 
   epsilon?
): boolean;
```

Compares two 4D vectors within an epsilon tolerance per component.

#### Parameters

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `a` | [`Vec4DLike`](#vec4dlike) | `undefined` | First vector. |
| `b` | [`Vec4DLike`](#vec4dlike) | `undefined` | Second vector. |
| `epsilon?` | `number` | `Number.EPSILON` | Maximum component-wise difference allowed (default: `Number.EPSILON`). |

#### Returns

`boolean`

`true` if the vectors are approximately equal, `false` otherwise.

***

### isInfinite2D()

```ts
function isInfinite2D(v): boolean;
```

Checks if a 2D vector has any infinite (`±Infinity`) component.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |

#### Returns

`boolean`

`true` if either component is infinite, `false` otherwise.

***

### isInfinite3D()

```ts
function isInfinite3D(v): boolean;
```

Checks if a 3D vector has any infinite (`±Infinity`) component.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |

#### Returns

`boolean`

`true` if any component is infinite, `false` otherwise.

***

### isInfinite4D()

```ts
function isInfinite4D(v): boolean;
```

Checks if a 4D vector has any infinite (`±Infinity`) component.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Input vector. |

#### Returns

`boolean`

`true` if any component is infinite, `false` otherwise.

***

### isNaN2D()

```ts
function isNaN2D(v): boolean;
```

Checks if a 2D vector has any `NaN` component.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |

#### Returns

`boolean`

`true` if either component is `NaN`, `false` otherwise.

***

### isNaN3D()

```ts
function isNaN3D(v): boolean;
```

Checks if a 3D vector has any `NaN` component.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |

#### Returns

`boolean`

`true` if any component is `NaN`, `false` otherwise.

***

### isNaN4D()

```ts
function isNaN4D(v): boolean;
```

Checks if a 4D vector has any `NaN` component.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Input vector. |

#### Returns

`boolean`

`true` if any component is `NaN`, `false` otherwise.

***

### isOpposite2D()

```ts
function isOpposite2D(a, b): boolean;
```

Checks if two 2D vectors are exact opposites (`a === -b`).

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec2DLike`](#vec2dlike) | First vector. |
| `b` | [`Vec2DLike`](#vec2dlike) | Second vector. |

#### Returns

`boolean`

`true` if `a` and `b` are opposite, `false` otherwise.

***

### isOpposite3D()

```ts
function isOpposite3D(a, b): boolean;
```

Checks if two 3D vectors are exact opposites (`a === -b`).

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec3DLike`](#vec3dlike) | First vector. |
| `b` | [`Vec3DLike`](#vec3dlike) | Second vector. |

#### Returns

`boolean`

`true` if `a` and `b` are opposite, `false` otherwise.

***

### isOpposite4D()

```ts
function isOpposite4D(a, b): boolean;
```

Checks if two 4D vectors are exact opposites (`a === -b`).

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec4DLike`](#vec4dlike) | First vector. |
| `b` | [`Vec4DLike`](#vec4dlike) | Second vector. |

#### Returns

`boolean`

`true` if `a` and `b` are opposite, `false` otherwise.

***

### isVec2Like()

```ts
function isVec2Like(obj): obj is Vec2Like;
```

Checks if an object is a [Vec2Like](#vec2like).

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `obj` | `unknown` | The object to check. |

#### Returns

`obj is Vec2Like`

`true` if the object is a [Vec2Like](#vec2like), `false` otherwise.

***

### isVec3Like()

```ts
function isVec3Like(obj): obj is Vec3Like;
```

Checks if an object is a [Vec3Like](#vec3like).

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `obj` | `unknown` | The object to check. |

#### Returns

`obj is Vec3Like`

`true` if the object is a [Vec3Like](#vec3like), `false` otherwise.

***

### isVec4Like()

```ts
function isVec4Like(obj): obj is Vec4Like;
```

Checks if an object is a [Vec4Like](#vec4like).

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `obj` | `unknown` | The object to check. |

#### Returns

`obj is Vec4Like`

`true` if the object is a [Vec4Like](#vec4like), `false` otherwise.

***

### isZero2D()

```ts
function isZero2D(v): boolean;
```

Checks if a 2D vector is strictly zero `(0, 0)`.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |

#### Returns

`boolean`

`true` if both components are `0`, `false` otherwise.

***

### isZero3D()

```ts
function isZero3D(v): boolean;
```

Checks if a 3D vector is strictly zero `(0, 0, 0)`.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |

#### Returns

`boolean`

`true` if all components are `0`, `false` otherwise.

***

### isZero4D()

```ts
function isZero4D(v): boolean;
```

Checks if a 4D vector is strictly zero `(0, 0, 0, 0)`.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Input vector. |

#### Returns

`boolean`

`true` if all components are `0`, `false` otherwise.

***

### lerp2D()

#### Call Signature

```ts
function lerp2D(
   a, 
   b, 
   t
): Vec2;
```

Performs unclamped linear interpolation between two 2D vectors.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec2DLike`](#vec2dlike) | Start vector (`t = 0`). |
| `b` | [`Vec2DLike`](#vec2dlike) | End vector (`t = 1`). |
| `t` | `number` | Interpolation parameter. |

##### Returns

[`Vec2`](#vec2)

A new `Vec2` containing the interpolated vector.

#### Call Signature

```ts
function lerp2D<TOut>(
   a, 
   b, 
   t, 
   out
): TOut;
```

Performs unclamped linear interpolation between two 2D vectors and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-21"></a> `TOut` *extends* [`Vec2DLike`](#vec2dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec2DLike`](#vec2dlike) | Start vector (`t = 0`). |
| `b` | [`Vec2DLike`](#vec2dlike) | End vector (`t = 1`). |
| `t` | `number` | Interpolation parameter. |
| `out` | `TOut` | Target vector to receive the interpolated vector. |

##### Returns

`TOut`

The `out` vector.

***

### lerp3D()

#### Call Signature

```ts
function lerp3D(
   a, 
   b, 
   t
): Vec3;
```

Performs unclamped linear interpolation between two 3D vectors.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec3DLike`](#vec3dlike) | Start vector (`t = 0`). |
| `b` | [`Vec3DLike`](#vec3dlike) | End vector (`t = 1`). |
| `t` | `number` | Interpolation parameter. |

##### Returns

[`Vec3`](#vec3)

A new `Vec3` containing the interpolated vector.

#### Call Signature

```ts
function lerp3D<TOut>(
   a, 
   b, 
   t, 
   out
): TOut;
```

Performs unclamped linear interpolation between two 3D vectors and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-22"></a> `TOut` *extends* [`Vec3DLike`](#vec3dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec3DLike`](#vec3dlike) | Start vector (`t = 0`). |
| `b` | [`Vec3DLike`](#vec3dlike) | End vector (`t = 1`). |
| `t` | `number` | Interpolation parameter. |
| `out` | `TOut` | Target vector to receive the interpolated vector. |

##### Returns

`TOut`

The `out` vector.

***

### lerp4D()

#### Call Signature

```ts
function lerp4D(
   a, 
   b, 
   t
): Vec4;
```

Performs unclamped linear interpolation between two 4D vectors.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec4DLike`](#vec4dlike) | Start vector (`t = 0`). |
| `b` | [`Vec4DLike`](#vec4dlike) | End vector (`t = 1`). |
| `t` | `number` | Interpolation parameter. |

##### Returns

[`Vec4`](#vec4)

A new `Vec4` containing the interpolated vector.

#### Call Signature

```ts
function lerp4D<TOut>(
   a, 
   b, 
   t, 
   out
): TOut;
```

Performs unclamped linear interpolation between two 4D vectors and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-23"></a> `TOut` *extends* [`Vec4DLike`](#vec4dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec4DLike`](#vec4dlike) | Start vector (`t = 0`). |
| `b` | [`Vec4DLike`](#vec4dlike) | End vector (`t = 1`). |
| `t` | `number` | Interpolation parameter. |
| `out` | `TOut` | Target vector to receive the interpolated vector. |

##### Returns

`TOut`

The `out` vector.

***

### limitMax2D()

#### Call Signature

```ts
function limitMax2D(v, max): Vec2;
```

Limits the maximum magnitude of a 2D vector.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |
| `max` | `number` | Maximum allowed magnitude. |

##### Returns

[`Vec2`](#vec2)

A new `Vec2` containing the limited vector.

#### Call Signature

```ts
function limitMax2D<TOut>(
   v, 
   max, 
   out
): TOut;
```

Limits the maximum magnitude of a 2D vector and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-24"></a> `TOut` *extends* [`Vec2DLike`](#vec2dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |
| `max` | `number` | Maximum allowed magnitude. |
| `out` | `TOut` | Target vector to receive the limited vector. |

##### Returns

`TOut`

The `out` vector.

***

### limitMax3D()

#### Call Signature

```ts
function limitMax3D(v, max): Vec3;
```

Limits the maximum magnitude of a 3D vector.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |
| `max` | `number` | Maximum allowed magnitude. |

##### Returns

[`Vec3`](#vec3)

A new `Vec3` containing the limited vector.

#### Call Signature

```ts
function limitMax3D<TOut>(
   v, 
   max, 
   out
): TOut;
```

Limits the maximum magnitude of a 3D vector and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-25"></a> `TOut` *extends* [`Vec3DLike`](#vec3dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |
| `max` | `number` | Maximum allowed magnitude. |
| `out` | `TOut` | Target vector to receive the limited vector. |

##### Returns

`TOut`

The `out` vector.

***

### limitMax4D()

#### Call Signature

```ts
function limitMax4D(v, max): Vec4;
```

Limits the maximum magnitude of a 4D vector.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Input vector. |
| `max` | `number` | Maximum allowed magnitude. |

##### Returns

[`Vec4`](#vec4)

A new `Vec4` containing the limited vector.

#### Call Signature

```ts
function limitMax4D<TOut>(
   v, 
   max, 
   out
): TOut;
```

Limits the maximum magnitude of a 4D vector and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-26"></a> `TOut` *extends* [`Vec4DLike`](#vec4dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Input vector. |
| `max` | `number` | Maximum allowed magnitude. |
| `out` | `TOut` | Target vector to receive the limited vector. |

##### Returns

`TOut`

The `out` vector.

***

### limitMin2D()

#### Call Signature

```ts
function limitMin2D(v, min): Vec2;
```

Limits the minimum magnitude of a 2D vector.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |
| `min` | `number` | Minimum allowed magnitude. |

##### Returns

[`Vec2`](#vec2)

A new `Vec2` containing the limited vector.

#### Call Signature

```ts
function limitMin2D<TOut>(
   v, 
   min, 
   out
): TOut;
```

Limits the minimum magnitude of a 2D vector and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-27"></a> `TOut` *extends* [`Vec2DLike`](#vec2dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |
| `min` | `number` | Minimum allowed magnitude. |
| `out` | `TOut` | Target vector to receive the limited vector. |

##### Returns

`TOut`

The `out` vector.

***

### limitMin3D()

#### Call Signature

```ts
function limitMin3D(v, min): Vec3;
```

Limits the minimum magnitude of a 3D vector.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |
| `min` | `number` | Minimum allowed magnitude. |

##### Returns

[`Vec3`](#vec3)

A new `Vec3` containing the limited vector.

#### Call Signature

```ts
function limitMin3D<TOut>(
   v, 
   min, 
   out
): TOut;
```

Limits the minimum magnitude of a 3D vector and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-28"></a> `TOut` *extends* [`Vec3DLike`](#vec3dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |
| `min` | `number` | Minimum allowed magnitude. |
| `out` | `TOut` | Target vector to receive the limited vector. |

##### Returns

`TOut`

The `out` vector.

***

### limitMin4D()

#### Call Signature

```ts
function limitMin4D(v, min): Vec4;
```

Limits the minimum magnitude of a 4D vector.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Input vector. |
| `min` | `number` | Minimum allowed magnitude. |

##### Returns

[`Vec4`](#vec4)

A new `Vec4` containing the limited vector.

#### Call Signature

```ts
function limitMin4D<TOut>(
   v, 
   min, 
   out
): TOut;
```

Limits the minimum magnitude of a 4D vector and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-29"></a> `TOut` *extends* [`Vec4DLike`](#vec4dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Input vector. |
| `min` | `number` | Minimum allowed magnitude. |
| `out` | `TOut` | Target vector to receive the limited vector. |

##### Returns

`TOut`

The `out` vector.

***

### lookAt2D()

#### Call Signature

```ts
function lookAt2D(v, target): Vec2;
```

Reorients vector `v` to point in the direction of `target` while preserving `v`'s magnitude.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |
| `target` | [`Vec2DLike`](#vec2dlike) | Target direction vector. |

##### Returns

[`Vec2`](#vec2)

A new `Vec2` pointing towards `target` with the magnitude of `v`.

#### Call Signature

```ts
function lookAt2D<TOut>(
   v, 
   target, 
   out
): TOut;
```

Reorients vector `v` to point in the direction of `target` while preserving `v`'s magnitude, writing into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-30"></a> `TOut` *extends* [`Vec2DLike`](#vec2dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |
| `target` | [`Vec2DLike`](#vec2dlike) | Target direction vector. |
| `out` | `TOut` | Target vector to receive the result. |

##### Returns

`TOut`

The `out` vector.

***

### lookAt3D()

#### Call Signature

```ts
function lookAt3D(v, target): Vec3;
```

Reorients vector `v` to point in the direction of `target` while preserving `v`'s magnitude.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |
| `target` | [`Vec3DLike`](#vec3dlike) | Target direction vector. |

##### Returns

[`Vec3`](#vec3)

A new `Vec3` pointing towards `target` with the magnitude of `v`.

#### Call Signature

```ts
function lookAt3D<TOut>(
   v, 
   target, 
   out
): TOut;
```

Reorients vector `v` to point in the direction of `target` while preserving `v`'s magnitude, writing into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-31"></a> `TOut` *extends* [`Vec3DLike`](#vec3dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |
| `target` | [`Vec3DLike`](#vec3dlike) | Target direction vector. |
| `out` | `TOut` | Target vector to receive the result. |

##### Returns

`TOut`

The `out` vector.

***

### lookAt4D()

#### Call Signature

```ts
function lookAt4D(v, target): Vec4;
```

Reorients vector `v` to point in the direction of `target` while preserving `v`'s magnitude.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Input vector. |
| `target` | [`Vec4DLike`](#vec4dlike) | Target direction vector. |

##### Returns

[`Vec4`](#vec4)

A new `Vec4` pointing towards `target` with the magnitude of `v`.

#### Call Signature

```ts
function lookAt4D<TOut>(
   v, 
   target, 
   out
): TOut;
```

Reorients vector `v` to point in the direction of `target` while preserving `v`'s magnitude, writing into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-32"></a> `TOut` *extends* [`Vec4DLike`](#vec4dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Input vector. |
| `target` | [`Vec4DLike`](#vec4dlike) | Target direction vector. |
| `out` | `TOut` | Target vector to receive the result. |

##### Returns

`TOut`

The `out` vector.

***

### magnitude2D()

```ts
function magnitude2D(v): number;
```

Calculates the magnitude (length) of a 2D vector.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |

#### Returns

`number`

Magnitude of the vector.

***

### magnitude3D()

```ts
function magnitude3D(v): number;
```

Calculates the magnitude (length) of a 3D vector.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |

#### Returns

`number`

Magnitude of the vector.

***

### magnitude4D()

```ts
function magnitude4D(v): number;
```

Calculates the magnitude (length) of a 4D vector.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Input vector. |

#### Returns

`number`

Magnitude of the vector.

***

### magnitudeSq2D()

```ts
function magnitudeSq2D(v): number;
```

Calculates the squared magnitude of a 2D vector.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |

#### Returns

`number`

Squared magnitude of the vector.

***

### magnitudeSq3D()

```ts
function magnitudeSq3D(v): number;
```

Calculates the squared magnitude of a 3D vector.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |

#### Returns

`number`

Squared magnitude of the vector.

***

### magnitudeSq4D()

```ts
function magnitudeSq4D(v): number;
```

Calculates the squared magnitude of a 4D vector.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Input vector. |

#### Returns

`number`

Squared magnitude of the vector.

***

### multiply2D()

#### Call Signature

```ts
function multiply2D(a, b): Vec2;
```

Multiplies two 2D vectors component-wise (`a * b`).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec2DLike`](#vec2dlike) | First vector. |
| `b` | [`Vec2DLike`](#vec2dlike) | Second vector. |

##### Returns

[`Vec2`](#vec2)

A new `Vec2` containing the component-wise product.

#### Call Signature

```ts
function multiply2D<TOut>(
   a, 
   b, 
   out
): TOut;
```

Multiplies two 2D vectors component-wise (`a * b`) and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-33"></a> `TOut` *extends* [`Vec2DLike`](#vec2dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec2DLike`](#vec2dlike) | First vector. |
| `b` | [`Vec2DLike`](#vec2dlike) | Second vector. |
| `out` | `TOut` | Target vector to receive the product. |

##### Returns

`TOut`

The `out` vector.

***

### multiply3D()

#### Call Signature

```ts
function multiply3D(a, b): Vec3;
```

Multiplies two 3D vectors component-wise (`a * b`).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec3DLike`](#vec3dlike) | First vector. |
| `b` | [`Vec3DLike`](#vec3dlike) | Second vector. |

##### Returns

[`Vec3`](#vec3)

A new `Vec3` containing the component-wise product.

#### Call Signature

```ts
function multiply3D<TOut>(
   a, 
   b, 
   out
): TOut;
```

Multiplies two 3D vectors component-wise (`a * b`) and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-34"></a> `TOut` *extends* [`Vec3DLike`](#vec3dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec3DLike`](#vec3dlike) | First vector. |
| `b` | [`Vec3DLike`](#vec3dlike) | Second vector. |
| `out` | `TOut` | Target vector to receive the product. |

##### Returns

`TOut`

The `out` vector.

***

### multiply4D()

#### Call Signature

```ts
function multiply4D(a, b): Vec4;
```

Multiplies two 4D vectors component-wise (`a * b`).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec4DLike`](#vec4dlike) | First vector. |
| `b` | [`Vec4DLike`](#vec4dlike) | Second vector. |

##### Returns

[`Vec4`](#vec4)

A new `Vec4` containing the component-wise product.

#### Call Signature

```ts
function multiply4D<TOut>(
   a, 
   b, 
   out
): TOut;
```

Multiplies two 4D vectors component-wise (`a * b`) and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-35"></a> `TOut` *extends* [`Vec4DLike`](#vec4dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec4DLike`](#vec4dlike) | First vector. |
| `b` | [`Vec4DLike`](#vec4dlike) | Second vector. |
| `out` | `TOut` | Target vector to receive the product. |

##### Returns

`TOut`

The `out` vector.

***

### negate2D()

#### Call Signature

```ts
function negate2D(v): Vec2;
```

Negates a 2D vector (`-v`).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |

##### Returns

[`Vec2`](#vec2)

A new `Vec2` containing the negated vector.

#### Call Signature

```ts
function negate2D<TOut>(v, out): TOut;
```

Negates a 2D vector (`-v`) and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-36"></a> `TOut` *extends* [`Vec2DLike`](#vec2dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |
| `out` | `TOut` | Target vector to receive the negated vector. |

##### Returns

`TOut`

The `out` vector.

***

### negate3D()

#### Call Signature

```ts
function negate3D(v): Vec3;
```

Negates a 3D vector (`-v`).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |

##### Returns

[`Vec3`](#vec3)

A new `Vec3` containing the negated vector.

#### Call Signature

```ts
function negate3D<TOut>(v, out): TOut;
```

Negates a 3D vector (`-v`) and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-37"></a> `TOut` *extends* [`Vec3DLike`](#vec3dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |
| `out` | `TOut` | Target vector to receive the negated vector. |

##### Returns

`TOut`

The `out` vector.

***

### negate4D()

#### Call Signature

```ts
function negate4D(v): Vec4;
```

Negates a 4D vector (`-v`).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Input vector. |

##### Returns

[`Vec4`](#vec4)

A new `Vec4` containing the negated vector.

#### Call Signature

```ts
function negate4D<TOut>(v, out): TOut;
```

Negates a 4D vector (`-v`) and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-38"></a> `TOut` *extends* [`Vec4DLike`](#vec4dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Input vector. |
| `out` | `TOut` | Target vector to receive the negated vector. |

##### Returns

`TOut`

The `out` vector.

***

### normalize2D()

#### Call Signature

```ts
function normalize2D(v): Vec2;
```

Normalizes a 2D vector to unit length (returns `(0, 0)` for a zero vector).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |

##### Returns

[`Vec2`](#vec2)

A new `Vec2` containing the normalized vector.

#### Call Signature

```ts
function normalize2D<TOut>(v, out): TOut;
```

Normalizes a 2D vector to unit length and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-39"></a> `TOut` *extends* [`Vec2DLike`](#vec2dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |
| `out` | `TOut` | Target vector to receive the normalized vector. |

##### Returns

`TOut`

The `out` vector.

***

### normalize3D()

#### Call Signature

```ts
function normalize3D(v): Vec3;
```

Normalizes a 3D vector to unit length (returns `(0, 0, 0)` for a zero vector).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |

##### Returns

[`Vec3`](#vec3)

A new `Vec3` containing the normalized vector.

#### Call Signature

```ts
function normalize3D<TOut>(v, out): TOut;
```

Normalizes a 3D vector to unit length and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-40"></a> `TOut` *extends* [`Vec3DLike`](#vec3dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |
| `out` | `TOut` | Target vector to receive the normalized vector. |

##### Returns

`TOut`

The `out` vector.

***

### normalize4D()

#### Call Signature

```ts
function normalize4D(v): Vec4;
```

Normalizes a 4D vector to unit length (returns `(0, 0, 0, 0)` for a zero vector).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Input vector. |

##### Returns

[`Vec4`](#vec4)

A new `Vec4` containing the normalized vector.

#### Call Signature

```ts
function normalize4D<TOut>(v, out): TOut;
```

Normalizes a 4D vector to unit length and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-41"></a> `TOut` *extends* [`Vec4DLike`](#vec4dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Input vector. |
| `out` | `TOut` | Target vector to receive the normalized vector. |

##### Returns

`TOut`

The `out` vector.

***

### one2D()

#### Call Signature

```ts
function one2D(): Vec2;
```

Creates a 2D vector with all components set to `1`.

##### Returns

[`Vec2`](#vec2)

A new `Vec2` initialized to `(1, 1)`.

#### Call Signature

```ts
function one2D<TOut>(out): TOut;
```

Sets all components of `out` to `1`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-42"></a> `TOut` *extends* [`Vec2DLike`](#vec2dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `out` | `TOut` | Target vector to fill with `1`. |

##### Returns

`TOut`

The `out` vector.

***

### one3D()

#### Call Signature

```ts
function one3D(): Vec3;
```

Creates a 3D vector with all components set to `1`.

##### Returns

[`Vec3`](#vec3)

A new `Vec3` initialized to `(1, 1, 1)`.

#### Call Signature

```ts
function one3D<TOut>(out): TOut;
```

Sets all components of `out` to `1`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-43"></a> `TOut` *extends* [`Vec3DLike`](#vec3dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `out` | `TOut` | Target vector to fill with `1`. |

##### Returns

`TOut`

The `out` vector.

***

### one4D()

#### Call Signature

```ts
function one4D(): Vec4;
```

Creates a 4D vector with all components set to `1`.

##### Returns

[`Vec4`](#vec4)

A new `Vec4` initialized to `(1, 1, 1, 1)`.

#### Call Signature

```ts
function one4D<TOut>(out): TOut;
```

Sets all components of `out` to `1`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-44"></a> `TOut` *extends* [`Vec4DLike`](#vec4dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `out` | `TOut` | Target vector to fill with `1`. |

##### Returns

`TOut`

The `out` vector.

***

### project2D()

#### Call Signature

```ts
function project2D(a, b): Vec2;
```

Projects vector `a` onto vector `b`.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec2DLike`](#vec2dlike) | Vector to project. |
| `b` | [`Vec2DLike`](#vec2dlike) | Vector to project onto. |

##### Returns

[`Vec2`](#vec2)

A new `Vec2` containing the projected vector.

#### Call Signature

```ts
function project2D<TOut>(
   a, 
   b, 
   out
): TOut;
```

Projects vector `a` onto vector `b` and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-45"></a> `TOut` *extends* [`Vec2DLike`](#vec2dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec2DLike`](#vec2dlike) | Vector to project. |
| `b` | [`Vec2DLike`](#vec2dlike) | Vector to project onto. |
| `out` | `TOut` | Target vector to receive the projected vector. |

##### Returns

`TOut`

The `out` vector.

***

### project3D()

#### Call Signature

```ts
function project3D(a, b): Vec3;
```

Projects vector `a` onto vector `b`.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec3DLike`](#vec3dlike) | Vector to project. |
| `b` | [`Vec3DLike`](#vec3dlike) | Vector to project onto. |

##### Returns

[`Vec3`](#vec3)

A new `Vec3` containing the projected vector.

#### Call Signature

```ts
function project3D<TOut>(
   a, 
   b, 
   out
): TOut;
```

Projects vector `a` onto vector `b` and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-46"></a> `TOut` *extends* [`Vec3DLike`](#vec3dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec3DLike`](#vec3dlike) | Vector to project. |
| `b` | [`Vec3DLike`](#vec3dlike) | Vector to project onto. |
| `out` | `TOut` | Target vector to receive the projected vector. |

##### Returns

`TOut`

The `out` vector.

***

### project4D()

#### Call Signature

```ts
function project4D(a, b): Vec4;
```

Projects vector `a` onto vector `b`.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec4DLike`](#vec4dlike) | Vector to project. |
| `b` | [`Vec4DLike`](#vec4dlike) | Vector to project onto. |

##### Returns

[`Vec4`](#vec4)

A new `Vec4` containing the projected vector.

#### Call Signature

```ts
function project4D<TOut>(
   a, 
   b, 
   out
): TOut;
```

Projects vector `a` onto vector `b` and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-47"></a> `TOut` *extends* [`Vec4DLike`](#vec4dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec4DLike`](#vec4dlike) | Vector to project. |
| `b` | [`Vec4DLike`](#vec4dlike) | Vector to project onto. |
| `out` | `TOut` | Target vector to receive the projected vector. |

##### Returns

`TOut`

The `out` vector.

***

### random2D()

#### Call Signature

```ts
function random2D(random?): Vec2;
```

Creates a random unit 2D vector.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `random?` | () => `number` | Random number generator returning values in `[0, 1)` (default: `Math.random`). |

##### Returns

[`Vec2`](#vec2)

A new unit `Vec2`.

#### Call Signature

```ts
function random2D<TOut>(random, out): TOut;
```

Writes a random unit 2D vector into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-48"></a> `TOut` *extends* [`Vec2DLike`](#vec2dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `random` | (() => `number`) \| `undefined` | Random number generator returning values in `[0, 1)` (defaults to `Math.random` when `undefined`). |
| `out` | `TOut` | Target vector to receive the random unit vector. |

##### Returns

`TOut`

The `out` vector.

***

### random3D()

#### Call Signature

```ts
function random3D(random?): Vec3;
```

Creates a random unit 3D vector uniformly distributed on the unit sphere.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `random?` | () => `number` | Random number generator returning values in `[0, 1)` (default: `Math.random`). |

##### Returns

[`Vec3`](#vec3)

A new unit `Vec3`.

#### Call Signature

```ts
function random3D<TOut>(random, out): TOut;
```

Writes a random unit 3D vector into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-49"></a> `TOut` *extends* [`Vec3DLike`](#vec3dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `random` | (() => `number`) \| `undefined` | Random number generator returning values in `[0, 1)` (defaults to `Math.random` when `undefined`). |
| `out` | `TOut` | Target vector to receive the random unit vector. |

##### Returns

`TOut`

The `out` vector.

***

### random4D()

#### Call Signature

```ts
function random4D(random?): Vec4;
```

Creates a random unit 4D vector uniformly distributed on the 3-sphere.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `random?` | () => `number` | Random number generator returning values in `(0, 1)` (default: `Math.random`). |

##### Returns

[`Vec4`](#vec4)

A new unit `Vec4`.

#### Call Signature

```ts
function random4D<TOut>(random, out): TOut;
```

Writes a random unit 4D vector into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-50"></a> `TOut` *extends* [`Vec4DLike`](#vec4dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `random` | (() => `number`) \| `undefined` | Random number generator returning values in `(0, 1)` (defaults to `Math.random` when `undefined`). |
| `out` | `TOut` | Target vector to receive the random unit vector. |

##### Returns

`TOut`

The `out` vector.

***

### reflect2D()

#### Call Signature

```ts
function reflect2D(v, normal): Vec2;
```

Reflects a 2D vector across a normalized `normal` vector.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Vector to reflect. |
| `normal` | [`Vec2DLike`](#vec2dlike) | Normalized normal vector to reflect across. |

##### Returns

[`Vec2`](#vec2)

A new `Vec2` containing the reflected vector.

#### Call Signature

```ts
function reflect2D<TOut>(
   v, 
   normal, 
   out
): TOut;
```

Reflects a 2D vector across a normalized `normal` vector and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-51"></a> `TOut` *extends* [`Vec2DLike`](#vec2dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Vector to reflect. |
| `normal` | [`Vec2DLike`](#vec2dlike) | Normalized normal vector to reflect across. |
| `out` | `TOut` | Target vector to receive the reflected vector. |

##### Returns

`TOut`

The `out` vector.

***

### reflect3D()

#### Call Signature

```ts
function reflect3D(v, normal): Vec3;
```

Reflects a 3D vector across a normalized `normal` vector.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Vector to reflect. |
| `normal` | [`Vec3DLike`](#vec3dlike) | Normalized normal vector to reflect across. |

##### Returns

[`Vec3`](#vec3)

A new `Vec3` containing the reflected vector.

#### Call Signature

```ts
function reflect3D<TOut>(
   v, 
   normal, 
   out
): TOut;
```

Reflects a 3D vector across a normalized `normal` vector and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-52"></a> `TOut` *extends* [`Vec3DLike`](#vec3dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Vector to reflect. |
| `normal` | [`Vec3DLike`](#vec3dlike) | Normalized normal vector to reflect across. |
| `out` | `TOut` | Target vector to receive the reflected vector. |

##### Returns

`TOut`

The `out` vector.

***

### reflect4D()

#### Call Signature

```ts
function reflect4D(v, normal): Vec4;
```

Reflects a 4D vector across a normalized `normal` vector.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Vector to reflect. |
| `normal` | [`Vec4DLike`](#vec4dlike) | Normalized normal vector to reflect across. |

##### Returns

[`Vec4`](#vec4)

A new `Vec4` containing the reflected vector.

#### Call Signature

```ts
function reflect4D<TOut>(
   v, 
   normal, 
   out
): TOut;
```

Reflects a 4D vector across a normalized `normal` vector and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-53"></a> `TOut` *extends* [`Vec4DLike`](#vec4dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Vector to reflect. |
| `normal` | [`Vec4DLike`](#vec4dlike) | Normalized normal vector to reflect across. |
| `out` | `TOut` | Target vector to receive the reflected vector. |

##### Returns

`TOut`

The `out` vector.

***

### rotate2D()

#### Call Signature

```ts
function rotate2D(v, phi): Vec2;
```

Rotates a 2D vector counter-clockwise around the origin by `phi` radians.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |
| `phi` | `number` | Rotation angle in radians. |

##### Returns

[`Vec2`](#vec2)

A new `Vec2` containing the rotated vector.

#### Call Signature

```ts
function rotate2D<TOut>(
   v, 
   phi, 
   out
): TOut;
```

Rotates a 2D vector counter-clockwise around the origin by `phi` radians and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-54"></a> `TOut` *extends* [`Vec2DLike`](#vec2dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |
| `phi` | `number` | Rotation angle in radians. |
| `out` | `TOut` | Target vector to receive the rotated vector. |

##### Returns

`TOut`

The `out` vector.

***

### rotateAround2D()

#### Call Signature

```ts
function rotateAround2D(
   v, 
   phi, 
   axis
): Vec2;
```

Rotates a 2D point counter-clockwise around an arbitrary `axis` point by `phi` radians.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Point to rotate. |
| `phi` | `number` | Rotation angle in radians. |
| `axis` | [`Vec2DLike`](#vec2dlike) | Pivot point to rotate around. |

##### Returns

[`Vec2`](#vec2)

A new `Vec2` containing the rotated point.

#### Call Signature

```ts
function rotateAround2D<TOut>(
   v, 
   phi, 
   axis, 
   out
): TOut;
```

Rotates a 2D point counter-clockwise around an arbitrary `axis` point by `phi` radians, writing into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-55"></a> `TOut` *extends* [`Vec2DLike`](#vec2dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Point to rotate. |
| `phi` | `number` | Rotation angle in radians. |
| `axis` | [`Vec2DLike`](#vec2dlike) | Pivot point to rotate around. |
| `out` | `TOut` | Target vector to receive the rotated point. |

##### Returns

`TOut`

The `out` vector.

***

### rotateX3D()

#### Call Signature

```ts
function rotateX3D(v, phi): Vec3;
```

Rotates a 3D vector around the x-axis by `phi` radians.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |
| `phi` | `number` | Rotation angle in radians. |

##### Returns

[`Vec3`](#vec3)

A new `Vec3` containing the rotated vector.

#### Call Signature

```ts
function rotateX3D<TOut>(
   v, 
   phi, 
   out
): TOut;
```

Rotates a 3D vector around the x-axis by `phi` radians and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-56"></a> `TOut` *extends* [`Vec3DLike`](#vec3dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |
| `phi` | `number` | Rotation angle in radians. |
| `out` | `TOut` | Target vector to receive the rotated vector. |

##### Returns

`TOut`

The `out` vector.

***

### rotateXAround3D()

#### Call Signature

```ts
function rotateXAround3D(
   v, 
   phi, 
   axis
): Vec3;
```

Rotates a 3D point around an axis parallel to the x-axis passing through `axis` by `phi` radians.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Point to rotate. |
| `phi` | `number` | Rotation angle in radians. |
| `axis` | [`Vec3DLike`](#vec3dlike) | Pivot point to rotate around. |

##### Returns

[`Vec3`](#vec3)

A new `Vec3` containing the rotated point.

#### Call Signature

```ts
function rotateXAround3D<TOut>(
   v, 
   phi, 
   axis, 
   out
): TOut;
```

Rotates a 3D point around an axis parallel to the x-axis passing through `axis` by `phi` radians, writing into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-57"></a> `TOut` *extends* [`Vec3DLike`](#vec3dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Point to rotate. |
| `phi` | `number` | Rotation angle in radians. |
| `axis` | [`Vec3DLike`](#vec3dlike) | Pivot point to rotate around. |
| `out` | `TOut` | Target vector to receive the rotated point. |

##### Returns

`TOut`

The `out` vector.

***

### rotateY3D()

#### Call Signature

```ts
function rotateY3D(v, phi): Vec3;
```

Rotates a 3D vector around the y-axis by `phi` radians.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |
| `phi` | `number` | Rotation angle in radians. |

##### Returns

[`Vec3`](#vec3)

A new `Vec3` containing the rotated vector.

#### Call Signature

```ts
function rotateY3D<TOut>(
   v, 
   phi, 
   out
): TOut;
```

Rotates a 3D vector around the y-axis by `phi` radians and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-58"></a> `TOut` *extends* [`Vec3DLike`](#vec3dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |
| `phi` | `number` | Rotation angle in radians. |
| `out` | `TOut` | Target vector to receive the rotated vector. |

##### Returns

`TOut`

The `out` vector.

***

### rotateYAround3D()

#### Call Signature

```ts
function rotateYAround3D(
   v, 
   phi, 
   axis
): Vec3;
```

Rotates a 3D point around an axis parallel to the y-axis passing through `axis` by `phi` radians.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Point to rotate. |
| `phi` | `number` | Rotation angle in radians. |
| `axis` | [`Vec3DLike`](#vec3dlike) | Pivot point to rotate around. |

##### Returns

[`Vec3`](#vec3)

A new `Vec3` containing the rotated point.

#### Call Signature

```ts
function rotateYAround3D<TOut>(
   v, 
   phi, 
   axis, 
   out
): TOut;
```

Rotates a 3D point around an axis parallel to the y-axis passing through `axis` by `phi` radians, writing into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-59"></a> `TOut` *extends* [`Vec3DLike`](#vec3dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Point to rotate. |
| `phi` | `number` | Rotation angle in radians. |
| `axis` | [`Vec3DLike`](#vec3dlike) | Pivot point to rotate around. |
| `out` | `TOut` | Target vector to receive the rotated point. |

##### Returns

`TOut`

The `out` vector.

***

### rotateZ3D()

#### Call Signature

```ts
function rotateZ3D(v, phi): Vec3;
```

Rotates a 3D vector around the z-axis by `phi` radians.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |
| `phi` | `number` | Rotation angle in radians. |

##### Returns

[`Vec3`](#vec3)

A new `Vec3` containing the rotated vector.

#### Call Signature

```ts
function rotateZ3D<TOut>(
   v, 
   phi, 
   out
): TOut;
```

Rotates a 3D vector around the z-axis by `phi` radians and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-60"></a> `TOut` *extends* [`Vec3DLike`](#vec3dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |
| `phi` | `number` | Rotation angle in radians. |
| `out` | `TOut` | Target vector to receive the rotated vector. |

##### Returns

`TOut`

The `out` vector.

***

### rotateZAround3D()

#### Call Signature

```ts
function rotateZAround3D(
   v, 
   phi, 
   axis
): Vec3;
```

Rotates a 3D point around an axis parallel to the z-axis passing through `axis` by `phi` radians.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Point to rotate. |
| `phi` | `number` | Rotation angle in radians. |
| `axis` | [`Vec3DLike`](#vec3dlike) | Pivot point to rotate around. |

##### Returns

[`Vec3`](#vec3)

A new `Vec3` containing the rotated point.

#### Call Signature

```ts
function rotateZAround3D<TOut>(
   v, 
   phi, 
   axis, 
   out
): TOut;
```

Rotates a 3D point around an axis parallel to the z-axis passing through `axis` by `phi` radians, writing into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-61"></a> `TOut` *extends* [`Vec3DLike`](#vec3dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Point to rotate. |
| `phi` | `number` | Rotation angle in radians. |
| `axis` | [`Vec3DLike`](#vec3dlike) | Pivot point to rotate around. |
| `out` | `TOut` | Target vector to receive the rotated point. |

##### Returns

`TOut`

The `out` vector.

***

### scale2D()

#### Call Signature

```ts
function scale2D(v, scalar): Vec2;
```

Scales a 2D vector by a scalar value.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |
| `scalar` | `number` | Scalar multiplier. |

##### Returns

[`Vec2`](#vec2)

A new `Vec2` containing the scaled vector.

#### Call Signature

```ts
function scale2D<TOut>(
   v, 
   scalar, 
   out
): TOut;
```

Scales a 2D vector by a scalar value and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-62"></a> `TOut` *extends* [`Vec2DLike`](#vec2dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |
| `scalar` | `number` | Scalar multiplier. |
| `out` | `TOut` | Target vector to receive the scaled vector. |

##### Returns

`TOut`

The `out` vector.

***

### scale3D()

#### Call Signature

```ts
function scale3D(v, scalar): Vec3;
```

Scales a 3D vector by a scalar value.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |
| `scalar` | `number` | Scalar multiplier. |

##### Returns

[`Vec3`](#vec3)

A new `Vec3` containing the scaled vector.

#### Call Signature

```ts
function scale3D<TOut>(
   v, 
   scalar, 
   out
): TOut;
```

Scales a 3D vector by a scalar value and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-63"></a> `TOut` *extends* [`Vec3DLike`](#vec3dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |
| `scalar` | `number` | Scalar multiplier. |
| `out` | `TOut` | Target vector to receive the scaled vector. |

##### Returns

`TOut`

The `out` vector.

***

### scale4D()

#### Call Signature

```ts
function scale4D(v, scalar): Vec4;
```

Scales a 4D vector by a scalar value.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Input vector. |
| `scalar` | `number` | Scalar multiplier. |

##### Returns

[`Vec4`](#vec4)

A new `Vec4` containing the scaled vector.

#### Call Signature

```ts
function scale4D<TOut>(
   v, 
   scalar, 
   out
): TOut;
```

Scales a 4D vector by a scalar value and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-64"></a> `TOut` *extends* [`Vec4DLike`](#vec4dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Input vector. |
| `scalar` | `number` | Scalar multiplier. |
| `out` | `TOut` | Target vector to receive the scaled vector. |

##### Returns

`TOut`

The `out` vector.

***

### setMagnitude2D()

#### Call Signature

```ts
function setMagnitude2D(v, newMag): Vec2;
```

Sets the magnitude (length) of a 2D vector while maintaining its direction.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |
| `newMag` | `number` | Target magnitude. |

##### Returns

[`Vec2`](#vec2)

A new `Vec2` with the adjusted magnitude.

#### Call Signature

```ts
function setMagnitude2D<TOut>(
   v, 
   newMag, 
   out
): TOut;
```

Sets the magnitude (length) of a 2D vector while maintaining its direction, writing into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-65"></a> `TOut` *extends* [`Vec2DLike`](#vec2dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |
| `newMag` | `number` | Target magnitude. |
| `out` | `TOut` | Target vector to receive the result. |

##### Returns

`TOut`

The `out` vector.

***

### setMagnitude3D()

#### Call Signature

```ts
function setMagnitude3D(v, newMag): Vec3;
```

Sets the magnitude (length) of a 3D vector while maintaining its direction.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |
| `newMag` | `number` | Target magnitude. |

##### Returns

[`Vec3`](#vec3)

A new `Vec3` with the adjusted magnitude.

#### Call Signature

```ts
function setMagnitude3D<TOut>(
   v, 
   newMag, 
   out
): TOut;
```

Sets the magnitude (length) of a 3D vector while maintaining its direction, writing into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-66"></a> `TOut` *extends* [`Vec3DLike`](#vec3dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |
| `newMag` | `number` | Target magnitude. |
| `out` | `TOut` | Target vector to receive the result. |

##### Returns

`TOut`

The `out` vector.

***

### setMagnitude4D()

#### Call Signature

```ts
function setMagnitude4D(v, newMag): Vec4;
```

Sets the magnitude (length) of a 4D vector while maintaining its direction.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Input vector. |
| `newMag` | `number` | Target magnitude. |

##### Returns

[`Vec4`](#vec4)

A new `Vec4` with the adjusted magnitude.

#### Call Signature

```ts
function setMagnitude4D<TOut>(
   v, 
   newMag, 
   out
): TOut;
```

Sets the magnitude (length) of a 4D vector while maintaining its direction, writing into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-67"></a> `TOut` *extends* [`Vec4DLike`](#vec4dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Input vector. |
| `newMag` | `number` | Target magnitude. |
| `out` | `TOut` | Target vector to receive the result. |

##### Returns

`TOut`

The `out` vector.

***

### subtract2D()

#### Call Signature

```ts
function subtract2D(a, b): Vec2;
```

Subtracts vector `b` from vector `a` (`a - b`).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec2DLike`](#vec2dlike) | First vector. |
| `b` | [`Vec2DLike`](#vec2dlike) | Second vector. |

##### Returns

[`Vec2`](#vec2)

A new `Vec2` containing the difference.

#### Call Signature

```ts
function subtract2D<TOut>(
   a, 
   b, 
   out
): TOut;
```

Subtracts vector `b` from vector `a` (`a - b`) and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-68"></a> `TOut` *extends* [`Vec2DLike`](#vec2dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec2DLike`](#vec2dlike) | First vector. |
| `b` | [`Vec2DLike`](#vec2dlike) | Second vector. |
| `out` | `TOut` | Target vector to receive the difference. |

##### Returns

`TOut`

The `out` vector.

***

### subtract3D()

#### Call Signature

```ts
function subtract3D(a, b): Vec3;
```

Subtracts vector `b` from vector `a` (`a - b`).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec3DLike`](#vec3dlike) | First vector. |
| `b` | [`Vec3DLike`](#vec3dlike) | Second vector. |

##### Returns

[`Vec3`](#vec3)

A new `Vec3` containing the difference.

#### Call Signature

```ts
function subtract3D<TOut>(
   a, 
   b, 
   out
): TOut;
```

Subtracts vector `b` from vector `a` (`a - b`) and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-69"></a> `TOut` *extends* [`Vec3DLike`](#vec3dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec3DLike`](#vec3dlike) | First vector. |
| `b` | [`Vec3DLike`](#vec3dlike) | Second vector. |
| `out` | `TOut` | Target vector to receive the difference. |

##### Returns

`TOut`

The `out` vector.

***

### subtract4D()

#### Call Signature

```ts
function subtract4D(a, b): Vec4;
```

Subtracts vector `b` from vector `a` (`a - b`).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec4DLike`](#vec4dlike) | First vector. |
| `b` | [`Vec4DLike`](#vec4dlike) | Second vector. |

##### Returns

[`Vec4`](#vec4)

A new `Vec4` containing the difference.

#### Call Signature

```ts
function subtract4D<TOut>(
   a, 
   b, 
   out
): TOut;
```

Subtracts vector `b` from vector `a` (`a - b`) and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-70"></a> `TOut` *extends* [`Vec4DLike`](#vec4dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec4DLike`](#vec4dlike) | First vector. |
| `b` | [`Vec4DLike`](#vec4dlike) | Second vector. |
| `out` | `TOut` | Target vector to receive the difference. |

##### Returns

`TOut`

The `out` vector.

***

### turnLeft2D()

#### Call Signature

```ts
function turnLeft2D(v): Vec2;
```

Rotates a 2D vector 90 degrees counter-clockwise (`(-y, x)`).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |

##### Returns

[`Vec2`](#vec2)

A new `Vec2` rotated 90 degrees to the left.

#### Call Signature

```ts
function turnLeft2D<TOut>(v, out): TOut;
```

Rotates a 2D vector 90 degrees counter-clockwise (`(-y, x)`) and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-71"></a> `TOut` *extends* [`Vec2DLike`](#vec2dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |
| `out` | `TOut` | Target vector to receive the rotated vector. |

##### Returns

`TOut`

The `out` vector.

***

### turnRight2D()

#### Call Signature

```ts
function turnRight2D(v): Vec2;
```

Rotates a 2D vector 90 degrees clockwise (`(y, -x)`).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |

##### Returns

[`Vec2`](#vec2)

A new `Vec2` rotated 90 degrees to the right.

#### Call Signature

```ts
function turnRight2D<TOut>(v, out): TOut;
```

Rotates a 2D vector 90 degrees clockwise (`(y, -x)`) and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-72"></a> `TOut` *extends* [`Vec2DLike`](#vec2dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |
| `out` | `TOut` | Target vector to receive the rotated vector. |

##### Returns

`TOut`

The `out` vector.

***

### zero2D()

#### Call Signature

```ts
function zero2D(): Vec2;
```

Creates a zero 2D vector `(0, 0)`.

##### Returns

[`Vec2`](#vec2)

A new `Vec2` initialized to `(0, 0)`.

#### Call Signature

```ts
function zero2D<TOut>(out): TOut;
```

Sets `out` to the zero vector `(0, 0)`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-73"></a> `TOut` *extends* [`Vec2DLike`](#vec2dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `out` | `TOut` | Target vector to zero out. |

##### Returns

`TOut`

The `out` vector.

***

### zero3D()

#### Call Signature

```ts
function zero3D(): Vec3;
```

Creates a zero 3D vector `(0, 0, 0)`.

##### Returns

[`Vec3`](#vec3)

A new `Vec3` initialized to `(0, 0, 0)`.

#### Call Signature

```ts
function zero3D<TOut>(out): TOut;
```

Sets `out` to the zero vector `(0, 0, 0)`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-74"></a> `TOut` *extends* [`Vec3DLike`](#vec3dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `out` | `TOut` | Target vector to zero out. |

##### Returns

`TOut`

The `out` vector.

***

### zero4D()

#### Call Signature

```ts
function zero4D(): Vec4;
```

Creates a zero 4D vector `(0, 0, 0, 0)`.

##### Returns

[`Vec4`](#vec4)

A new `Vec4` initialized to `(0, 0, 0, 0)`.

#### Call Signature

```ts
function zero4D<TOut>(out): TOut;
```

Sets `out` to the zero vector `(0, 0, 0, 0)`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-75"></a> `TOut` *extends* [`Vec4DLike`](#vec4dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `out` | `TOut` | Target vector to zero out. |

##### Returns

`TOut`

The `out` vector.
