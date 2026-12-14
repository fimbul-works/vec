# @fimbul-works/vec

## Classes

### ArrayProxyVec2

Proxying 2D vector backed by an interleaved array or TypedArray.

#### Extended by

- [`GLArrayProxyVec2`](#glarrayproxyvec2)

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` *extends* `ProxyArrayVectorTarget` |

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

| Property | Modifier | Type | Default value | Description |
| ------ | ------ | ------ | ------ | ------ |
| <a id="property-gap"></a> `gap` | `protected` | `number` | `undefined` | Gap between components (stride). |
| <a id="property-ix"></a> `ix` | `protected` | `number` | `0` | Index for the x-component. |
| <a id="property-iy"></a> `iy` | `protected` | `number` | `1` | Index for the y-component. |
| <a id="property-onchange"></a> `onChange?` | `public` | (`v`) => `void` | `undefined` | Callback to be invoked whenever properties change. |
| <a id="property-start"></a> `start` | `protected` | `number` | `undefined` | Starting offset in target array. |
| <a id="property-target"></a> `target` | `protected` | `T` | `undefined` | Target array. |

#### Accessors

##### indexRange

###### Get Signature

```ts
get indexRange(): readonly [number, number];
```

Range of min and max component indices.

###### Returns

readonly \[`number`, `number`\]

The inclusive first and last component indices in the backing array.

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

[`Vec2Like`](#vec2like).[`magnitude`](#property-magnitude-3)

##### offset

###### Get Signature

```ts
get offset(): number;
```

Get the current offset in the target array.

###### Returns

`number`

The index of the first component in the backing array.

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

[`Vec2Like`](#vec2like).[`x`](#property-x-9)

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

[`Vec2Like`](#vec2like).[`xy`](#property-xy-1)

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

[`Vec2Like`](#vec2like).[`y`](#property-y-9)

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

[`Vec2Like`](#vec2like).[`[iterator]`](#iterator-21)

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

[`Settable2D`](#settable2d).[`[SET_2D]`](#set_2d-2)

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

[`Vec2Like`](#vec2like).[`apply`](#apply-21)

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

[`Vec2Like`](#vec2like).[`toJSON`](#tojson-21)

##### toObject()

```ts
toObject(): XYObject;
```

Converts the vector to a plain object.

###### Returns

[`XYObject`](#xyobject)

An object with `x` and `y` properties.

###### Implementation of

[`Vec2Like`](#vec2like).[`toObject`](#toobject-21)

##### toString()

```ts
toString(): string;
```

Returns a string representation of the vector.

###### Returns

`string`

A string in the format `"ArrayProxyVec2(x, y)"`.

###### Implementation of

[`Vec2Like`](#vec2like).[`toString`](#tostring-21)

***

### ArrayProxyVec3

Proxying 3D vector backed by an interleaved array or TypedArray.

#### Extended by

- [`GLArrayProxyVec3`](#glarrayproxyvec3)

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-1"></a> `T` *extends* `ProxyArrayVectorTarget` |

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

| Property | Modifier | Type | Default value | Description |
| ------ | ------ | ------ | ------ | ------ |
| <a id="property-gap-1"></a> `gap` | `protected` | `number` | `undefined` | Gap between components (stride). |
| <a id="property-ix-1"></a> `ix` | `protected` | `number` | `0` | Index for the x-component. |
| <a id="property-iy-1"></a> `iy` | `protected` | `number` | `1` | Index for the y-component. |
| <a id="property-iz"></a> `iz` | `protected` | `number` | `2` | Index for the z-component. |
| <a id="property-onchange-1"></a> `onChange?` | `public` | (`v`) => `void` | `undefined` | Callback to be invoked whenever properties change. |
| <a id="property-start-1"></a> `start` | `protected` | `number` | `undefined` | Starting offset in target array. |
| <a id="property-target-1"></a> `target` | `protected` | `T` | `undefined` | Target array. |

#### Accessors

##### indexRange

###### Get Signature

```ts
get indexRange(): readonly [number, number];
```

Range of min and max component indices.

###### Returns

readonly \[`number`, `number`\]

The inclusive first and last component indices in the backing array.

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

[`Vec3Like`](#vec3like).[`magnitude`](#property-magnitude-4)

##### offset

###### Get Signature

```ts
get offset(): number;
```

Get the current offset in the target array.

###### Returns

`number`

The index of the first component in the backing array.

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

[`Vec3Like`](#vec3like).[`x`](#property-x-10)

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

[`Vec3Like`](#vec3like).[`xyz`](#property-xyz-1)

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

[`Vec3Like`](#vec3like).[`y`](#property-y-10)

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

[`Vec3Like`](#vec3like).[`z`](#property-z-6)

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

[`Vec3Like`](#vec3like).[`[iterator]`](#iterator-22)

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

[`Settable3D`](#settable3d).[`[SET_3D]`](#set_3d-2)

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

[`Vec3Like`](#vec3like).[`apply`](#apply-22)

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

[`Vec3Like`](#vec3like).[`toJSON`](#tojson-22)

##### toObject()

```ts
toObject(): XYZObject;
```

Converts the vector to a plain object.

###### Returns

[`XYZObject`](#xyzobject)

An object with `x`, `y`, and `z` properties.

###### Implementation of

[`Vec3Like`](#vec3like).[`toObject`](#toobject-22)

##### toString()

```ts
toString(): string;
```

Returns a string representation of the vector.

###### Returns

`string`

A string in the format `"ArrayProxyVec3(x, y, z)"`.

###### Implementation of

[`Vec3Like`](#vec3like).[`toString`](#tostring-22)

***

### ArrayProxyVec4

Proxying 4D vector backed by an interleaved array or TypedArray.

#### Extended by

- [`GLArrayProxyVec4`](#glarrayproxyvec4)

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-2"></a> `T` *extends* `ProxyArrayVectorTarget` |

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

| Property | Modifier | Type | Default value | Description |
| ------ | ------ | ------ | ------ | ------ |
| <a id="property-gap-2"></a> `gap` | `protected` | `number` | `undefined` | Gap between components (stride). |
| <a id="property-iw"></a> `iw` | `protected` | `number` | `3` | Index for the w-component. |
| <a id="property-ix-2"></a> `ix` | `protected` | `number` | `0` | Index for the x-component. |
| <a id="property-iy-2"></a> `iy` | `protected` | `number` | `1` | Index for the y-component. |
| <a id="property-iz-1"></a> `iz` | `protected` | `number` | `2` | Index for the z-component. |
| <a id="property-onchange-2"></a> `onChange?` | `public` | (`v`) => `void` | `undefined` | Callback to be invoked whenever properties change. |
| <a id="property-start-2"></a> `start` | `protected` | `number` | `undefined` | Starting offset in target array. |
| <a id="property-target-2"></a> `target` | `protected` | `T` | `undefined` | Target array. |

#### Accessors

##### indexRange

###### Get Signature

```ts
get indexRange(): readonly [number, number];
```

Range of min and max component indices.

###### Returns

readonly \[`number`, `number`\]

The inclusive first and last component indices in the backing array.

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

[`Vec4Like`](#vec4like).[`magnitude`](#property-magnitude-5)

##### offset

###### Get Signature

```ts
get offset(): number;
```

Get the current offset in the target array.

###### Returns

`number`

The index of the first component in the backing array.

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

[`Vec4Like`](#vec4like).[`w`](#property-w-3)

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

[`Vec4Like`](#vec4like).[`x`](#property-x-11)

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

[`Vec4Like`](#vec4like).[`xyzw`](#property-xyzw-1)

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

[`Vec4Like`](#vec4like).[`y`](#property-y-11)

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

[`Vec4Like`](#vec4like).[`z`](#property-z-7)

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

[`Vec4Like`](#vec4like).[`[iterator]`](#iterator-23)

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

[`Settable4D`](#settable4d).[`[SET_4D]`](#set_4d-2)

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

[`Vec4Like`](#vec4like).[`apply`](#apply-23)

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

[`Vec4Like`](#vec4like).[`toJSON`](#tojson-23)

##### toObject()

```ts
toObject(): XYZWObject;
```

Converts the vector to a plain object.

###### Returns

[`XYZWObject`](#xyzwobject)

An object with `x`, `y`, `z`, and `w` properties.

###### Implementation of

[`Vec4Like`](#vec4like).[`toObject`](#toobject-23)

##### toString()

```ts
toString(): string;
```

Returns a string representation of the vector.

###### Returns

`string`

A string in the format `"ArrayProxyVec4(x, y, z, w)"`.

###### Implementation of

[`Vec4Like`](#vec4like).[`toString`](#tostring-23)

***

### GLArrayProxyVec2

GLSL-style proxying 2D vector with RG and ST component aliases,
backed by an interleaved array or TypedArray.

#### Extends

- [`ArrayProxyVec2`](#arrayproxyvec2)\<`T`\>

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-3"></a> `T` *extends* `ProxyArrayVectorTarget` |

#### Implements

- [`GLVec2Like`](#glvec2like)
- [`Settable2D`](#settable2d)

#### Constructors

##### Constructor

```ts
new GLArrayProxyVec2<T>(
   target, 
   offset, 
   gap?, 
   options?
): GLArrayProxyVec2<T>;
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

[`GLArrayProxyVec2`](#glarrayproxyvec2)\<`T`\>

###### Throws

Error when `offset` is negative or not an integer.

###### Throws

Error when `gap` is negative or not an integer.

###### Throws

Error when the y-component index is out of target array bounds.

###### Inherited from

[`ArrayProxyVec2`](#arrayproxyvec2).[`constructor`](#constructor)

#### Properties

| Property | Modifier | Type | Default value | Description | Inherited from |
| ------ | ------ | ------ | ------ | ------ | ------ |
| <a id="property-gap-3"></a> `gap` | `protected` | `number` | `undefined` | Gap between components (stride). | [`ArrayProxyVec2`](#arrayproxyvec2).[`gap`](#property-gap) |
| <a id="property-ix-3"></a> `ix` | `protected` | `number` | `0` | Index for the x-component. | [`ArrayProxyVec2`](#arrayproxyvec2).[`ix`](#property-ix) |
| <a id="property-iy-3"></a> `iy` | `protected` | `number` | `1` | Index for the y-component. | [`ArrayProxyVec2`](#arrayproxyvec2).[`iy`](#property-iy) |
| <a id="property-onchange-3"></a> `onChange?` | `public` | (`v`) => `void` | `undefined` | Callback to be invoked whenever properties change. | [`ArrayProxyVec2`](#arrayproxyvec2).[`onChange`](#property-onchange) |
| <a id="property-start-3"></a> `start` | `protected` | `number` | `undefined` | Starting offset in target array. | [`ArrayProxyVec2`](#arrayproxyvec2).[`start`](#property-start) |
| <a id="property-target-3"></a> `target` | `protected` | `T` | `undefined` | Target array. | [`ArrayProxyVec2`](#arrayproxyvec2).[`target`](#property-target) |

#### Accessors

##### g

###### Get Signature

```ts
get g(): number;
```

Gets the green color channel alias for `y`.

###### Returns

`number`

The green color channel value.

###### Set Signature

```ts
set g(g): void;
```

Sets the green color channel alias for `y`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `g` | `number` | New green color channel value. |

###### Returns

`void`

###### Implementation of

[`GLVec2Like`](#glvec2like).[`g`](#property-g)

##### indexRange

###### Get Signature

```ts
get indexRange(): readonly [number, number];
```

Range of min and max component indices.

###### Returns

readonly \[`number`, `number`\]

The inclusive first and last component indices in the backing array.

###### Inherited from

[`ArrayProxyVec2`](#arrayproxyvec2).[`indexRange`](#indexrange)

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

[`GLVec2Like`](#glvec2like).[`magnitude`](#property-magnitude)

###### Inherited from

[`ArrayProxyVec2`](#arrayproxyvec2).[`magnitude`](#magnitude)

##### offset

###### Get Signature

```ts
get offset(): number;
```

Get the current offset in the target array.

###### Returns

`number`

The index of the first component in the backing array.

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

###### Inherited from

[`ArrayProxyVec2`](#arrayproxyvec2).[`offset`](#offset)

##### r

###### Get Signature

```ts
get r(): number;
```

Gets the red color channel alias for `x`.

###### Returns

`number`

The red color channel value.

###### Set Signature

```ts
set r(r): void;
```

Sets the red color channel alias for `x`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `r` | `number` | New red color channel value. |

###### Returns

`void`

###### Implementation of

[`GLVec2Like`](#glvec2like).[`r`](#property-r)

##### rg

###### Get Signature

```ts
get rg(): ArrayVector2D;
```

Gets a copy of the components in `rg` order.

###### Returns

[`ArrayVector2D`](#arrayvector2d)

A tuple containing the components in `rg` order.

###### Set Signature

```ts
set rg(rg): void;
```

Sets all components in `rg` order.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `rg` | [`ArrayVector2D`](#arrayvector2d) | Values for the components in `rg` order. |

###### Returns

`void`

###### Implementation of

[`GLVec2Like`](#glvec2like).[`rg`](#property-rg)

##### s

###### Get Signature

```ts
get s(): number;
```

Gets the `s` texture coordinate alias for `x`.

###### Returns

`number`

The s texture coordinate value.

###### Set Signature

```ts
set s(s): void;
```

Sets the `s` texture coordinate alias for `x`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `s` | `number` | New s texture coordinate value. |

###### Returns

`void`

###### Implementation of

[`GLVec2Like`](#glvec2like).[`s`](#property-s)

##### st

###### Get Signature

```ts
get st(): ArrayVector2D;
```

Gets a copy of the components in `st` order.

###### Returns

[`ArrayVector2D`](#arrayvector2d)

A tuple containing the components in `st` order.

###### Set Signature

```ts
set st(st): void;
```

Sets all components in `st` order.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `st` | [`ArrayVector2D`](#arrayvector2d) | Values for the components in `st` order. |

###### Returns

`void`

###### Implementation of

[`GLVec2Like`](#glvec2like).[`st`](#property-st)

##### t

###### Get Signature

```ts
get t(): number;
```

Gets the `t` texture coordinate alias for `y`.

###### Returns

`number`

The t texture coordinate value.

###### Set Signature

```ts
set t(t): void;
```

Sets the `t` texture coordinate alias for `y`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `t` | `number` | New t texture coordinate value. |

###### Returns

`void`

###### Implementation of

[`GLVec2Like`](#glvec2like).[`t`](#property-t)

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

[`GLVec2Like`](#glvec2like).[`x`](#property-x-6)

###### Inherited from

[`ArrayProxyVec2`](#arrayproxyvec2).[`x`](#x)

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

[`GLVec2Like`](#glvec2like).[`xy`](#property-xy)

###### Inherited from

[`ArrayProxyVec2`](#arrayproxyvec2).[`xy`](#xy)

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

[`GLVec2Like`](#glvec2like).[`y`](#property-y-6)

###### Inherited from

[`ArrayProxyVec2`](#arrayproxyvec2).[`y`](#y)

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

[`GLVec2Like`](#glvec2like).[`[iterator]`](#iterator-18)

###### Inherited from

[`ArrayProxyVec2`](#arrayproxyvec2).[`[iterator]`](#iterator)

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

[`Settable2D`](#settable2d).[`[SET_2D]`](#set_2d-2)

###### Inherited from

[`ArrayProxyVec2`](#arrayproxyvec2).[`[SET_2D]`](#set_2d)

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

[`GLVec2Like`](#glvec2like).[`apply`](#apply-18)

###### Inherited from

[`ArrayProxyVec2`](#arrayproxyvec2).[`apply`](#apply)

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

###### Inherited from

[`ArrayProxyVec2`](#arrayproxyvec2).[`bind`](#bind)

##### toJSON()

```ts
toJSON(): XYObject;
```

Serializes the vector to a JSON-friendly format.

###### Returns

[`XYObject`](#xyobject)

A plain object with `x` and `y` properties.

###### Implementation of

[`GLVec2Like`](#glvec2like).[`toJSON`](#tojson-18)

###### Inherited from

[`ArrayProxyVec2`](#arrayproxyvec2).[`toJSON`](#tojson)

##### toObject()

```ts
toObject(): XYObject;
```

Converts the vector to a plain object.

###### Returns

[`XYObject`](#xyobject)

An object with `x` and `y` properties.

###### Implementation of

[`GLVec2Like`](#glvec2like).[`toObject`](#toobject-18)

###### Inherited from

[`ArrayProxyVec2`](#arrayproxyvec2).[`toObject`](#toobject)

##### toString()

```ts
toString(): string;
```

Returns a string representation of the vector.

###### Returns

`string`

A string in the format `"GLArrayProxyVec2(x, y)"`.

###### Implementation of

[`GLVec2Like`](#glvec2like).[`toString`](#tostring-18)

###### Overrides

[`ArrayProxyVec2`](#arrayproxyvec2).[`toString`](#tostring)

***

### GLArrayProxyVec3

GLSL-style proxying 3D vector with RGB and STP component aliases,
backed by an interleaved array or TypedArray.

#### Extends

- [`ArrayProxyVec3`](#arrayproxyvec3)\<`T`\>

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-4"></a> `T` *extends* `ProxyArrayVectorTarget` |

#### Implements

- [`GLVec3Like`](#glvec3like)
- [`Settable3D`](#settable3d)

#### Constructors

##### Constructor

```ts
new GLArrayProxyVec3<T>(
   target, 
   offset, 
   gap?, 
   options?
): GLArrayProxyVec3<T>;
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

[`GLArrayProxyVec3`](#glarrayproxyvec3)\<`T`\>

###### Throws

Error when `offset` is negative or not an integer.

###### Throws

Error when `gap` is negative or not an integer.

###### Throws

Error when the z-component index is out of target array bounds.

###### Inherited from

[`ArrayProxyVec3`](#arrayproxyvec3).[`constructor`](#constructor-1)

#### Properties

| Property | Modifier | Type | Default value | Description | Inherited from |
| ------ | ------ | ------ | ------ | ------ | ------ |
| <a id="property-gap-4"></a> `gap` | `protected` | `number` | `undefined` | Gap between components (stride). | [`ArrayProxyVec3`](#arrayproxyvec3).[`gap`](#property-gap-1) |
| <a id="property-ix-4"></a> `ix` | `protected` | `number` | `0` | Index for the x-component. | [`ArrayProxyVec3`](#arrayproxyvec3).[`ix`](#property-ix-1) |
| <a id="property-iy-4"></a> `iy` | `protected` | `number` | `1` | Index for the y-component. | [`ArrayProxyVec3`](#arrayproxyvec3).[`iy`](#property-iy-1) |
| <a id="property-iz-2"></a> `iz` | `protected` | `number` | `2` | Index for the z-component. | [`ArrayProxyVec3`](#arrayproxyvec3).[`iz`](#property-iz) |
| <a id="property-onchange-4"></a> `onChange?` | `public` | (`v`) => `void` | `undefined` | Callback to be invoked whenever properties change. | [`ArrayProxyVec3`](#arrayproxyvec3).[`onChange`](#property-onchange-1) |
| <a id="property-start-4"></a> `start` | `protected` | `number` | `undefined` | Starting offset in target array. | [`ArrayProxyVec3`](#arrayproxyvec3).[`start`](#property-start-1) |
| <a id="property-target-4"></a> `target` | `protected` | `T` | `undefined` | Target array. | [`ArrayProxyVec3`](#arrayproxyvec3).[`target`](#property-target-1) |

#### Accessors

##### b

###### Get Signature

```ts
get b(): number;
```

Gets the blue color channel alias for `z`.

###### Returns

`number`

The blue color channel value.

###### Set Signature

```ts
set b(b): void;
```

Sets the blue color channel alias for `z`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `b` | `number` | New blue color channel value. |

###### Returns

`void`

###### Implementation of

[`GLVec3Like`](#glvec3like).[`b`](#property-b)

##### g

###### Get Signature

```ts
get g(): number;
```

Gets the green color channel alias for `y`.

###### Returns

`number`

The green color channel value.

###### Set Signature

```ts
set g(g): void;
```

Sets the green color channel alias for `y`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `g` | `number` | New green color channel value. |

###### Returns

`void`

###### Implementation of

[`GLVec3Like`](#glvec3like).[`g`](#property-g-1)

##### indexRange

###### Get Signature

```ts
get indexRange(): readonly [number, number];
```

Range of min and max component indices.

###### Returns

readonly \[`number`, `number`\]

The inclusive first and last component indices in the backing array.

###### Inherited from

[`ArrayProxyVec3`](#arrayproxyvec3).[`indexRange`](#indexrange-1)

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

[`GLVec3Like`](#glvec3like).[`magnitude`](#property-magnitude-1)

###### Inherited from

[`ArrayProxyVec3`](#arrayproxyvec3).[`magnitude`](#magnitude-1)

##### offset

###### Get Signature

```ts
get offset(): number;
```

Get the current offset in the target array.

###### Returns

`number`

The index of the first component in the backing array.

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

###### Inherited from

[`ArrayProxyVec3`](#arrayproxyvec3).[`offset`](#offset-1)

##### p

###### Get Signature

```ts
get p(): number;
```

Gets the `p` texture coordinate alias for `z`.

###### Returns

`number`

The p texture coordinate value.

###### Set Signature

```ts
set p(p): void;
```

Sets the `p` texture coordinate alias for `z`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `p` | `number` | New p texture coordinate value. |

###### Returns

`void`

###### Implementation of

[`GLVec3Like`](#glvec3like).[`p`](#property-p)

##### r

###### Get Signature

```ts
get r(): number;
```

Gets the red color channel alias for `x`.

###### Returns

`number`

The red color channel value.

###### Set Signature

```ts
set r(r): void;
```

Sets the red color channel alias for `x`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `r` | `number` | New red color channel value. |

###### Returns

`void`

###### Implementation of

[`GLVec3Like`](#glvec3like).[`r`](#property-r-1)

##### rgb

###### Get Signature

```ts
get rgb(): ArrayVector3D;
```

Gets a copy of the components in `rgb` order.

###### Returns

[`ArrayVector3D`](#arrayvector3d)

A tuple containing the components in `rgb` order.

###### Set Signature

```ts
set rgb(rgb): void;
```

Sets all components in `rgb` order.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `rgb` | [`ArrayVector3D`](#arrayvector3d) | Values for the components in `rgb` order. |

###### Returns

`void`

###### Implementation of

[`GLVec3Like`](#glvec3like).[`rgb`](#property-rgb)

##### s

###### Get Signature

```ts
get s(): number;
```

Gets the `s` texture coordinate alias for `x`.

###### Returns

`number`

The s texture coordinate value.

###### Set Signature

```ts
set s(s): void;
```

Sets the `s` texture coordinate alias for `x`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `s` | `number` | New s texture coordinate value. |

###### Returns

`void`

###### Implementation of

[`GLVec3Like`](#glvec3like).[`s`](#property-s-1)

##### stp

###### Get Signature

```ts
get stp(): ArrayVector3D;
```

Gets a copy of the components in `stp` order.

###### Returns

[`ArrayVector3D`](#arrayvector3d)

A tuple containing the components in `stp` order.

###### Set Signature

```ts
set stp(stp): void;
```

Sets all components in `stp` order.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `stp` | [`ArrayVector3D`](#arrayvector3d) | Values for the components in `stp` order. |

###### Returns

`void`

###### Implementation of

[`GLVec3Like`](#glvec3like).[`stp`](#property-stp)

##### t

###### Get Signature

```ts
get t(): number;
```

Gets the `t` texture coordinate alias for `y`.

###### Returns

`number`

The t texture coordinate value.

###### Set Signature

```ts
set t(t): void;
```

Sets the `t` texture coordinate alias for `y`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `t` | `number` | New t texture coordinate value. |

###### Returns

`void`

###### Implementation of

[`GLVec3Like`](#glvec3like).[`t`](#property-t-1)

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

[`GLVec3Like`](#glvec3like).[`x`](#property-x-7)

###### Inherited from

[`ArrayProxyVec3`](#arrayproxyvec3).[`x`](#x-1)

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

[`GLVec3Like`](#glvec3like).[`xyz`](#property-xyz)

###### Inherited from

[`ArrayProxyVec3`](#arrayproxyvec3).[`xyz`](#xyz)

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

[`GLVec3Like`](#glvec3like).[`y`](#property-y-7)

###### Inherited from

[`ArrayProxyVec3`](#arrayproxyvec3).[`y`](#y-1)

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

[`GLVec3Like`](#glvec3like).[`z`](#property-z-4)

###### Inherited from

[`ArrayProxyVec3`](#arrayproxyvec3).[`z`](#z)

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

[`GLVec3Like`](#glvec3like).[`[iterator]`](#iterator-19)

###### Inherited from

[`ArrayProxyVec3`](#arrayproxyvec3).[`[iterator]`](#iterator-1)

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

[`Settable3D`](#settable3d).[`[SET_3D]`](#set_3d-2)

###### Inherited from

[`ArrayProxyVec3`](#arrayproxyvec3).[`[SET_3D]`](#set_3d)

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

[`GLVec3Like`](#glvec3like).[`apply`](#apply-19)

###### Inherited from

[`ArrayProxyVec3`](#arrayproxyvec3).[`apply`](#apply-1)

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

###### Inherited from

[`ArrayProxyVec3`](#arrayproxyvec3).[`bind`](#bind-1)

##### toJSON()

```ts
toJSON(): XYZObject;
```

Serializes the vector to a JSON-friendly format.

###### Returns

[`XYZObject`](#xyzobject)

A plain object with `x`, `y`, and `z` properties.

###### Implementation of

[`GLVec3Like`](#glvec3like).[`toJSON`](#tojson-19)

###### Inherited from

[`ArrayProxyVec3`](#arrayproxyvec3).[`toJSON`](#tojson-1)

##### toObject()

```ts
toObject(): XYZObject;
```

Converts the vector to a plain object.

###### Returns

[`XYZObject`](#xyzobject)

An object with `x`, `y`, and `z` properties.

###### Implementation of

[`GLVec3Like`](#glvec3like).[`toObject`](#toobject-19)

###### Inherited from

[`ArrayProxyVec3`](#arrayproxyvec3).[`toObject`](#toobject-1)

##### toString()

```ts
toString(): string;
```

Returns a string representation of the vector.

###### Returns

`string`

A string in the format `"GLArrayProxyVec3(x, y, z)"`.

###### Implementation of

[`GLVec3Like`](#glvec3like).[`toString`](#tostring-19)

###### Overrides

[`ArrayProxyVec3`](#arrayproxyvec3).[`toString`](#tostring-1)

***

### GLArrayProxyVec4

GLSL-style proxying 4D vector with RGBA and STPQ component aliases,
backed by an interleaved array or TypedArray.

#### Extends

- [`ArrayProxyVec4`](#arrayproxyvec4)\<`T`\>

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-5"></a> `T` *extends* `ProxyArrayVectorTarget` |

#### Implements

- [`GLVec4Like`](#glvec4like)
- [`Settable4D`](#settable4d)

#### Constructors

##### Constructor

```ts
new GLArrayProxyVec4<T>(
   target, 
   offset, 
   gap?, 
   options?
): GLArrayProxyVec4<T>;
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

[`GLArrayProxyVec4`](#glarrayproxyvec4)\<`T`\>

###### Throws

Error when `offset` is negative or not an integer.

###### Throws

Error when `gap` is negative or not an integer.

###### Throws

Error when the w-component index is out of target array bounds.

###### Inherited from

[`ArrayProxyVec4`](#arrayproxyvec4).[`constructor`](#constructor-2)

#### Properties

| Property | Modifier | Type | Default value | Description | Inherited from |
| ------ | ------ | ------ | ------ | ------ | ------ |
| <a id="property-gap-5"></a> `gap` | `protected` | `number` | `undefined` | Gap between components (stride). | [`ArrayProxyVec4`](#arrayproxyvec4).[`gap`](#property-gap-2) |
| <a id="property-iw-1"></a> `iw` | `protected` | `number` | `3` | Index for the w-component. | [`ArrayProxyVec4`](#arrayproxyvec4).[`iw`](#property-iw) |
| <a id="property-ix-5"></a> `ix` | `protected` | `number` | `0` | Index for the x-component. | [`ArrayProxyVec4`](#arrayproxyvec4).[`ix`](#property-ix-2) |
| <a id="property-iy-5"></a> `iy` | `protected` | `number` | `1` | Index for the y-component. | [`ArrayProxyVec4`](#arrayproxyvec4).[`iy`](#property-iy-2) |
| <a id="property-iz-3"></a> `iz` | `protected` | `number` | `2` | Index for the z-component. | [`ArrayProxyVec4`](#arrayproxyvec4).[`iz`](#property-iz-1) |
| <a id="property-onchange-5"></a> `onChange?` | `public` | (`v`) => `void` | `undefined` | Callback to be invoked whenever properties change. | [`ArrayProxyVec4`](#arrayproxyvec4).[`onChange`](#property-onchange-2) |
| <a id="property-start-5"></a> `start` | `protected` | `number` | `undefined` | Starting offset in target array. | [`ArrayProxyVec4`](#arrayproxyvec4).[`start`](#property-start-2) |
| <a id="property-target-5"></a> `target` | `protected` | `T` | `undefined` | Target array. | [`ArrayProxyVec4`](#arrayproxyvec4).[`target`](#property-target-2) |

#### Accessors

##### a

###### Get Signature

```ts
get a(): number;
```

Gets the alpha color channel alias for `w`.

###### Returns

`number`

The alpha color channel value.

###### Set Signature

```ts
set a(a): void;
```

Sets the alpha color channel alias for `w`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | `number` | New alpha color channel value. |

###### Returns

`void`

###### Implementation of

[`GLVec4Like`](#glvec4like).[`a`](#property-a)

##### b

###### Get Signature

```ts
get b(): number;
```

Gets the blue color channel alias for `z`.

###### Returns

`number`

The blue color channel value.

###### Set Signature

```ts
set b(b): void;
```

Sets the blue color channel alias for `z`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `b` | `number` | New blue color channel value. |

###### Returns

`void`

###### Implementation of

[`GLVec4Like`](#glvec4like).[`b`](#property-b-1)

##### g

###### Get Signature

```ts
get g(): number;
```

Gets the green color channel alias for `y`.

###### Returns

`number`

The green color channel value.

###### Set Signature

```ts
set g(g): void;
```

Sets the green color channel alias for `y`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `g` | `number` | New green color channel value. |

###### Returns

`void`

###### Implementation of

[`GLVec4Like`](#glvec4like).[`g`](#property-g-2)

##### indexRange

###### Get Signature

```ts
get indexRange(): readonly [number, number];
```

Range of min and max component indices.

###### Returns

readonly \[`number`, `number`\]

The inclusive first and last component indices in the backing array.

###### Inherited from

[`ArrayProxyVec4`](#arrayproxyvec4).[`indexRange`](#indexrange-2)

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

[`GLVec4Like`](#glvec4like).[`magnitude`](#property-magnitude-2)

###### Inherited from

[`ArrayProxyVec4`](#arrayproxyvec4).[`magnitude`](#magnitude-2)

##### offset

###### Get Signature

```ts
get offset(): number;
```

Get the current offset in the target array.

###### Returns

`number`

The index of the first component in the backing array.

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

###### Inherited from

[`ArrayProxyVec4`](#arrayproxyvec4).[`offset`](#offset-2)

##### p

###### Get Signature

```ts
get p(): number;
```

Gets the `p` texture coordinate alias for `z`.

###### Returns

`number`

The p texture coordinate value.

###### Set Signature

```ts
set p(p): void;
```

Sets the `p` texture coordinate alias for `z`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `p` | `number` | New p texture coordinate value. |

###### Returns

`void`

###### Implementation of

[`GLVec4Like`](#glvec4like).[`p`](#property-p-1)

##### q

###### Get Signature

```ts
get q(): number;
```

Gets the `q` texture coordinate alias for `w`.

###### Returns

`number`

The q texture coordinate value.

###### Set Signature

```ts
set q(q): void;
```

Sets the `q` texture coordinate alias for `w`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `q` | `number` | New q texture coordinate value. |

###### Returns

`void`

###### Implementation of

[`GLVec4Like`](#glvec4like).[`q`](#property-q)

##### r

###### Get Signature

```ts
get r(): number;
```

Gets the red color channel alias for `x`.

###### Returns

`number`

The red color channel value.

###### Set Signature

```ts
set r(r): void;
```

Sets the red color channel alias for `x`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `r` | `number` | New red color channel value. |

###### Returns

`void`

###### Implementation of

[`GLVec4Like`](#glvec4like).[`r`](#property-r-2)

##### rgba

###### Get Signature

```ts
get rgba(): ArrayVector4D;
```

Gets a copy of the components in `rgba` order.

###### Returns

[`ArrayVector4D`](#arrayvector4d)

A tuple containing the components in `rgba` order.

###### Set Signature

```ts
set rgba(rgba): void;
```

Sets all components in `rgba` order.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `rgba` | [`ArrayVector4D`](#arrayvector4d) | Values for the components in `rgba` order. |

###### Returns

`void`

###### Implementation of

[`GLVec4Like`](#glvec4like).[`rgba`](#property-rgba)

##### s

###### Get Signature

```ts
get s(): number;
```

Gets the `s` texture coordinate alias for `x`.

###### Returns

`number`

The s texture coordinate value.

###### Set Signature

```ts
set s(s): void;
```

Sets the `s` texture coordinate alias for `x`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `s` | `number` | New s texture coordinate value. |

###### Returns

`void`

###### Implementation of

[`GLVec4Like`](#glvec4like).[`s`](#property-s-2)

##### stpq

###### Get Signature

```ts
get stpq(): ArrayVector4D;
```

Gets a copy of the components in `stpq` order.

###### Returns

[`ArrayVector4D`](#arrayvector4d)

A tuple containing the components in `stpq` order.

###### Set Signature

```ts
set stpq(stpq): void;
```

Sets all components in `stpq` order.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `stpq` | [`ArrayVector4D`](#arrayvector4d) | Values for the components in `stpq` order. |

###### Returns

`void`

###### Implementation of

[`GLVec4Like`](#glvec4like).[`stpq`](#property-stpq)

##### t

###### Get Signature

```ts
get t(): number;
```

Gets the `t` texture coordinate alias for `y`.

###### Returns

`number`

The t texture coordinate value.

###### Set Signature

```ts
set t(t): void;
```

Sets the `t` texture coordinate alias for `y`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `t` | `number` | New t texture coordinate value. |

###### Returns

`void`

###### Implementation of

[`GLVec4Like`](#glvec4like).[`t`](#property-t-2)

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

[`GLVec4Like`](#glvec4like).[`w`](#property-w-2)

###### Inherited from

[`ArrayProxyVec4`](#arrayproxyvec4).[`w`](#w)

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

[`GLVec4Like`](#glvec4like).[`x`](#property-x-8)

###### Inherited from

[`ArrayProxyVec4`](#arrayproxyvec4).[`x`](#x-2)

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

[`GLVec4Like`](#glvec4like).[`xyzw`](#property-xyzw)

###### Inherited from

[`ArrayProxyVec4`](#arrayproxyvec4).[`xyzw`](#xyzw)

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

[`GLVec4Like`](#glvec4like).[`y`](#property-y-8)

###### Inherited from

[`ArrayProxyVec4`](#arrayproxyvec4).[`y`](#y-2)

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

[`GLVec4Like`](#glvec4like).[`z`](#property-z-5)

###### Inherited from

[`ArrayProxyVec4`](#arrayproxyvec4).[`z`](#z-1)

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

[`GLVec4Like`](#glvec4like).[`[iterator]`](#iterator-20)

###### Inherited from

[`ArrayProxyVec4`](#arrayproxyvec4).[`[iterator]`](#iterator-2)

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

[`Settable4D`](#settable4d).[`[SET_4D]`](#set_4d-2)

###### Inherited from

[`ArrayProxyVec4`](#arrayproxyvec4).[`[SET_4D]`](#set_4d)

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

[`GLVec4Like`](#glvec4like).[`apply`](#apply-20)

###### Inherited from

[`ArrayProxyVec4`](#arrayproxyvec4).[`apply`](#apply-2)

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

###### Inherited from

[`ArrayProxyVec4`](#arrayproxyvec4).[`bind`](#bind-2)

##### toJSON()

```ts
toJSON(): XYZWObject;
```

Serializes the vector to a JSON-friendly format.

###### Returns

[`XYZWObject`](#xyzwobject)

A plain object with `x`, `y`, `z`, and `w` properties.

###### Implementation of

[`GLVec4Like`](#glvec4like).[`toJSON`](#tojson-20)

###### Inherited from

[`ArrayProxyVec4`](#arrayproxyvec4).[`toJSON`](#tojson-2)

##### toObject()

```ts
toObject(): XYZWObject;
```

Converts the vector to a plain object.

###### Returns

[`XYZWObject`](#xyzwobject)

An object with `x`, `y`, `z`, and `w` properties.

###### Implementation of

[`GLVec4Like`](#glvec4like).[`toObject`](#toobject-20)

###### Inherited from

[`ArrayProxyVec4`](#arrayproxyvec4).[`toObject`](#toobject-2)

##### toString()

```ts
toString(): string;
```

Returns a string representation of the vector.

###### Returns

`string`

A string in the format `"GLArrayProxyVec4(x, y, z, w)"`.

###### Implementation of

[`GLVec4Like`](#glvec4like).[`toString`](#tostring-20)

###### Overrides

[`ArrayProxyVec4`](#arrayproxyvec4).[`toString`](#tostring-2)

***

### GLProxyVec2

GLSL-style proxying 2D vector with RG and ST component aliases,
backed by getter and setter callbacks.

#### Extends

- [`ProxyVec2`](#proxyvec2)

#### Implements

- [`GLVec2Like`](#glvec2like)

#### Constructors

##### Constructor

```ts
new GLProxyVec2(
   getX, 
   getY, 
   setX, 
   setY
): GLProxyVec2;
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

[`GLProxyVec2`](#glproxyvec2)

###### Inherited from

[`ProxyVec2`](#proxyvec2).[`constructor`](#constructor-12)

#### Properties

| Property | Modifier | Type | Description | Inherited from |
| ------ | ------ | ------ | ------ | ------ |
| <a id="property-getx"></a> `getX` | `protected` | () => `number` | Function that returns the x-component of the vector. | [`ProxyVec2`](#proxyvec2).[`getX`](#property-getx-3) |
| <a id="property-gety"></a> `getY` | `protected` | () => `number` | Function that returns the y-component of the vector. | [`ProxyVec2`](#proxyvec2).[`getY`](#property-gety-3) |
| <a id="property-setx"></a> `setX` | `protected` | (`x`) => `void` | Function to set the x-component of the vector. | [`ProxyVec2`](#proxyvec2).[`setX`](#property-setx-3) |
| <a id="property-sety"></a> `setY` | `protected` | (`y`) => `void` | Function to set the y-component of the vector. | [`ProxyVec2`](#proxyvec2).[`setY`](#property-sety-3) |

#### Accessors

##### g

###### Get Signature

```ts
get g(): number;
```

Gets the green color channel alias for `y`.

###### Returns

`number`

The green color channel value.

###### Set Signature

```ts
set g(g): void;
```

Sets the green color channel alias for `y`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `g` | `number` | New green color channel value. |

###### Returns

`void`

###### Implementation of

[`GLVec2Like`](#glvec2like).[`g`](#property-g)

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

[`GLVec2Like`](#glvec2like).[`magnitude`](#property-magnitude)

###### Inherited from

[`ProxyVec2`](#proxyvec2).[`magnitude`](#magnitude-12)

##### r

###### Get Signature

```ts
get r(): number;
```

Gets the red color channel alias for `x`.

###### Returns

`number`

The red color channel value.

###### Set Signature

```ts
set r(r): void;
```

Sets the red color channel alias for `x`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `r` | `number` | New red color channel value. |

###### Returns

`void`

###### Implementation of

[`GLVec2Like`](#glvec2like).[`r`](#property-r)

##### rg

###### Get Signature

```ts
get rg(): ArrayVector2D;
```

Gets a copy of the components in `rg` order.

###### Returns

[`ArrayVector2D`](#arrayvector2d)

A tuple containing the components in `rg` order.

###### Set Signature

```ts
set rg(rg): void;
```

Sets all components in `rg` order.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `rg` | [`ArrayVector2D`](#arrayvector2d) | Values for the components in `rg` order. |

###### Returns

`void`

###### Implementation of

[`GLVec2Like`](#glvec2like).[`rg`](#property-rg)

##### s

###### Get Signature

```ts
get s(): number;
```

Gets the `s` texture coordinate alias for `x`.

###### Returns

`number`

The s texture coordinate value.

###### Set Signature

```ts
set s(s): void;
```

Sets the `s` texture coordinate alias for `x`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `s` | `number` | New s texture coordinate value. |

###### Returns

`void`

###### Implementation of

[`GLVec2Like`](#glvec2like).[`s`](#property-s)

##### st

###### Get Signature

```ts
get st(): ArrayVector2D;
```

Gets a copy of the components in `st` order.

###### Returns

[`ArrayVector2D`](#arrayvector2d)

A tuple containing the components in `st` order.

###### Set Signature

```ts
set st(st): void;
```

Sets all components in `st` order.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `st` | [`ArrayVector2D`](#arrayvector2d) | Values for the components in `st` order. |

###### Returns

`void`

###### Implementation of

[`GLVec2Like`](#glvec2like).[`st`](#property-st)

##### t

###### Get Signature

```ts
get t(): number;
```

Gets the `t` texture coordinate alias for `y`.

###### Returns

`number`

The t texture coordinate value.

###### Set Signature

```ts
set t(t): void;
```

Sets the `t` texture coordinate alias for `y`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `t` | `number` | New t texture coordinate value. |

###### Returns

`void`

###### Implementation of

[`GLVec2Like`](#glvec2like).[`t`](#property-t)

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

[`GLVec2Like`](#glvec2like).[`x`](#property-x-6)

###### Inherited from

[`ProxyVec2`](#proxyvec2).[`x`](#x-9)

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

[`GLVec2Like`](#glvec2like).[`xy`](#property-xy)

###### Inherited from

[`ProxyVec2`](#proxyvec2).[`xy`](#xy-4)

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

[`GLVec2Like`](#glvec2like).[`y`](#property-y-6)

###### Inherited from

[`ProxyVec2`](#proxyvec2).[`y`](#y-9)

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

[`GLVec2Like`](#glvec2like).[`[iterator]`](#iterator-18)

###### Inherited from

[`ProxyVec2`](#proxyvec2).[`[iterator]`](#iterator-12)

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

[`GLVec2Like`](#glvec2like).[`apply`](#apply-18)

###### Inherited from

[`ProxyVec2`](#proxyvec2).[`apply`](#apply-12)

##### toJSON()

```ts
toJSON(): XYObject;
```

Serializes the vector to a JSON-friendly format.

###### Returns

[`XYObject`](#xyobject)

A plain object with `x` and `y` properties.

###### Implementation of

[`GLVec2Like`](#glvec2like).[`toJSON`](#tojson-18)

###### Inherited from

[`ProxyVec2`](#proxyvec2).[`toJSON`](#tojson-12)

##### toObject()

```ts
toObject(): XYObject;
```

Converts the vector to a plain object.

###### Returns

[`XYObject`](#xyobject)

An object with `x` and `y` properties.

###### Implementation of

[`GLVec2Like`](#glvec2like).[`toObject`](#toobject-18)

###### Inherited from

[`ProxyVec2`](#proxyvec2).[`toObject`](#toobject-12)

##### toString()

```ts
toString(): string;
```

Returns a string representation of the vector.

###### Returns

`string`

A string in the format `"GLProxyVec2(x, y)"`.

###### Implementation of

[`GLVec2Like`](#glvec2like).[`toString`](#tostring-18)

###### Overrides

[`ProxyVec2`](#proxyvec2).[`toString`](#tostring-12)

***

### GLProxyVec3

GLSL-style 3D vector with RGB and STP component aliases,
backed by getter and setter callbacks.

#### Extends

- [`ProxyVec3`](#proxyvec3)

#### Implements

- [`GLVec3Like`](#glvec3like)

#### Constructors

##### Constructor

```ts
new GLProxyVec3(
   getX, 
   getY, 
   getZ, 
   setX, 
   setY, 
   setZ
): GLProxyVec3;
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

[`GLProxyVec3`](#glproxyvec3)

###### Inherited from

[`ProxyVec3`](#proxyvec3).[`constructor`](#constructor-13)

#### Properties

| Property | Modifier | Type | Description | Inherited from |
| ------ | ------ | ------ | ------ | ------ |
| <a id="property-getx-1"></a> `getX` | `protected` | () => `number` | Function that returns the x-component of the vector. | [`ProxyVec3`](#proxyvec3).[`getX`](#property-getx-4) |
| <a id="property-gety-1"></a> `getY` | `protected` | () => `number` | Function that returns the y-component of the vector. | [`ProxyVec3`](#proxyvec3).[`getY`](#property-gety-4) |
| <a id="property-getz"></a> `getZ` | `protected` | () => `number` | Function that returns the z-component of the vector. | [`ProxyVec3`](#proxyvec3).[`getZ`](#property-getz-2) |
| <a id="property-setx-1"></a> `setX` | `protected` | (`x`) => `void` | Function to set the x-component of the vector. | [`ProxyVec3`](#proxyvec3).[`setX`](#property-setx-4) |
| <a id="property-sety-1"></a> `setY` | `protected` | (`y`) => `void` | Function to set the y-component of the vector. | [`ProxyVec3`](#proxyvec3).[`setY`](#property-sety-4) |
| <a id="property-setz"></a> `setZ` | `protected` | (`z`) => `void` | Function to set the z-component of the vector. | [`ProxyVec3`](#proxyvec3).[`setZ`](#property-setz-2) |

#### Accessors

##### b

###### Get Signature

```ts
get b(): number;
```

Gets the blue color channel alias for `z`.

###### Returns

`number`

The blue color channel value.

###### Set Signature

```ts
set b(b): void;
```

Sets the blue color channel alias for `z`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `b` | `number` | New blue color channel value. |

###### Returns

`void`

###### Implementation of

[`GLVec3Like`](#glvec3like).[`b`](#property-b)

##### g

###### Get Signature

```ts
get g(): number;
```

Gets the green color channel alias for `y`.

###### Returns

`number`

The green color channel value.

###### Set Signature

```ts
set g(g): void;
```

Sets the green color channel alias for `y`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `g` | `number` | New green color channel value. |

###### Returns

`void`

###### Implementation of

[`GLVec3Like`](#glvec3like).[`g`](#property-g-1)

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

[`GLVec3Like`](#glvec3like).[`magnitude`](#property-magnitude-1)

###### Inherited from

[`ProxyVec3`](#proxyvec3).[`magnitude`](#magnitude-13)

##### p

###### Get Signature

```ts
get p(): number;
```

Gets the `p` texture coordinate alias for `z`.

###### Returns

`number`

The p texture coordinate value.

###### Set Signature

```ts
set p(p): void;
```

Sets the `p` texture coordinate alias for `z`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `p` | `number` | New p texture coordinate value. |

###### Returns

`void`

###### Implementation of

[`GLVec3Like`](#glvec3like).[`p`](#property-p)

##### r

###### Get Signature

```ts
get r(): number;
```

Gets the red color channel alias for `x`.

###### Returns

`number`

The red color channel value.

###### Set Signature

```ts
set r(r): void;
```

Sets the red color channel alias for `x`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `r` | `number` | New red color channel value. |

###### Returns

`void`

###### Implementation of

[`GLVec3Like`](#glvec3like).[`r`](#property-r-1)

##### rgb

###### Get Signature

```ts
get rgb(): ArrayVector3D;
```

Gets a copy of the components in `rgb` order.

###### Returns

[`ArrayVector3D`](#arrayvector3d)

A tuple containing the components in `rgb` order.

###### Set Signature

```ts
set rgb(rgb): void;
```

Sets all components in `rgb` order.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `rgb` | [`ArrayVector3D`](#arrayvector3d) | Values for the components in `rgb` order. |

###### Returns

`void`

###### Implementation of

[`GLVec3Like`](#glvec3like).[`rgb`](#property-rgb)

##### s

###### Get Signature

```ts
get s(): number;
```

Gets the `s` texture coordinate alias for `x`.

###### Returns

`number`

The s texture coordinate value.

###### Set Signature

```ts
set s(s): void;
```

Sets the `s` texture coordinate alias for `x`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `s` | `number` | New s texture coordinate value. |

###### Returns

`void`

###### Implementation of

[`GLVec3Like`](#glvec3like).[`s`](#property-s-1)

##### stp

###### Get Signature

```ts
get stp(): ArrayVector3D;
```

Gets a copy of the components in `stp` order.

###### Returns

[`ArrayVector3D`](#arrayvector3d)

A tuple containing the components in `stp` order.

###### Set Signature

```ts
set stp(stp): void;
```

Sets all components in `stp` order.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `stp` | [`ArrayVector3D`](#arrayvector3d) | Values for the components in `stp` order. |

###### Returns

`void`

###### Implementation of

[`GLVec3Like`](#glvec3like).[`stp`](#property-stp)

##### t

###### Get Signature

```ts
get t(): number;
```

Gets the `t` texture coordinate alias for `y`.

###### Returns

`number`

The t texture coordinate value.

###### Set Signature

```ts
set t(t): void;
```

Sets the `t` texture coordinate alias for `y`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `t` | `number` | New t texture coordinate value. |

###### Returns

`void`

###### Implementation of

[`GLVec3Like`](#glvec3like).[`t`](#property-t-1)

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

[`GLVec3Like`](#glvec3like).[`x`](#property-x-7)

###### Inherited from

[`ProxyVec3`](#proxyvec3).[`x`](#x-10)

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

[`GLVec3Like`](#glvec3like).[`xyz`](#property-xyz)

###### Inherited from

[`ProxyVec3`](#proxyvec3).[`xyz`](#xyz-4)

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

[`GLVec3Like`](#glvec3like).[`y`](#property-y-7)

###### Inherited from

[`ProxyVec3`](#proxyvec3).[`y`](#y-10)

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

[`GLVec3Like`](#glvec3like).[`z`](#property-z-4)

###### Inherited from

[`ProxyVec3`](#proxyvec3).[`z`](#z-6)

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

[`GLVec3Like`](#glvec3like).[`[iterator]`](#iterator-19)

###### Inherited from

[`ProxyVec3`](#proxyvec3).[`[iterator]`](#iterator-13)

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

[`GLVec3Like`](#glvec3like).[`apply`](#apply-19)

###### Inherited from

[`ProxyVec3`](#proxyvec3).[`apply`](#apply-13)

##### toJSON()

```ts
toJSON(): XYZObject;
```

Serializes the vector to a JSON-friendly format.

###### Returns

[`XYZObject`](#xyzobject)

A plain object with `x`, `y`, and `z` properties.

###### Implementation of

[`GLVec3Like`](#glvec3like).[`toJSON`](#tojson-19)

###### Inherited from

[`ProxyVec3`](#proxyvec3).[`toJSON`](#tojson-13)

##### toObject()

```ts
toObject(): XYZObject;
```

Converts the vector to a plain object.

###### Returns

[`XYZObject`](#xyzobject)

An object with `x`, `y`, and `z` properties.

###### Implementation of

[`GLVec3Like`](#glvec3like).[`toObject`](#toobject-19)

###### Inherited from

[`ProxyVec3`](#proxyvec3).[`toObject`](#toobject-13)

##### toString()

```ts
toString(): string;
```

Returns a string representation of the vector.

###### Returns

`string`

A string in the format `"GLProxyVec3(x, y, z)"`.

###### Implementation of

[`GLVec3Like`](#glvec3like).[`toString`](#tostring-19)

###### Overrides

[`ProxyVec3`](#proxyvec3).[`toString`](#tostring-13)

***

### GLProxyVec4

GLSL-style proxying 4D vector with RGBA and STPQ component aliases,
backed by getter and setter callbacks.

#### Extends

- [`ProxyVec4`](#proxyvec4)

#### Implements

- [`GLVec4Like`](#glvec4like)

#### Constructors

##### Constructor

```ts
new GLProxyVec4(
   getX, 
   getY, 
   getZ, 
   getW, 
   setX, 
   setY, 
   setZ, 
   setW
): GLProxyVec4;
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

[`GLProxyVec4`](#glproxyvec4)

###### Inherited from

[`ProxyVec4`](#proxyvec4).[`constructor`](#constructor-14)

#### Properties

| Property | Modifier | Type | Description | Inherited from |
| ------ | ------ | ------ | ------ | ------ |
| <a id="property-getw"></a> `getW` | `protected` | () => `number` | Function that returns the w-component of the vector. | [`ProxyVec4`](#proxyvec4).[`getW`](#property-getw-1) |
| <a id="property-getx-2"></a> `getX` | `protected` | () => `number` | Function that returns the x-component of the vector. | [`ProxyVec4`](#proxyvec4).[`getX`](#property-getx-5) |
| <a id="property-gety-2"></a> `getY` | `protected` | () => `number` | Function that returns the y-component of the vector. | [`ProxyVec4`](#proxyvec4).[`getY`](#property-gety-5) |
| <a id="property-getz-1"></a> `getZ` | `protected` | () => `number` | Function that returns the z-component of the vector. | [`ProxyVec4`](#proxyvec4).[`getZ`](#property-getz-3) |
| <a id="property-setw"></a> `setW` | `protected` | (`w`) => `void` | Function to set the w-component of the vector. | [`ProxyVec4`](#proxyvec4).[`setW`](#property-setw-1) |
| <a id="property-setx-2"></a> `setX` | `protected` | (`x`) => `void` | Function to set the x-component of the vector. | [`ProxyVec4`](#proxyvec4).[`setX`](#property-setx-5) |
| <a id="property-sety-2"></a> `setY` | `protected` | (`y`) => `void` | Function to set the y-component of the vector. | [`ProxyVec4`](#proxyvec4).[`setY`](#property-sety-5) |
| <a id="property-setz-1"></a> `setZ` | `protected` | (`z`) => `void` | Function to set the z-component of the vector. | [`ProxyVec4`](#proxyvec4).[`setZ`](#property-setz-3) |

#### Accessors

##### a

###### Get Signature

```ts
get a(): number;
```

Gets the alpha color channel alias for `w`.

###### Returns

`number`

The alpha color channel value.

###### Set Signature

```ts
set a(a): void;
```

Sets the alpha color channel alias for `w`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | `number` | New alpha color channel value. |

###### Returns

`void`

###### Implementation of

[`GLVec4Like`](#glvec4like).[`a`](#property-a)

##### b

###### Get Signature

```ts
get b(): number;
```

Gets the blue color channel alias for `z`.

###### Returns

`number`

The blue color channel value.

###### Set Signature

```ts
set b(b): void;
```

Sets the blue color channel alias for `z`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `b` | `number` | New blue color channel value. |

###### Returns

`void`

###### Implementation of

[`GLVec4Like`](#glvec4like).[`b`](#property-b-1)

##### g

###### Get Signature

```ts
get g(): number;
```

Gets the green color channel alias for `y`.

###### Returns

`number`

The green color channel value.

###### Set Signature

```ts
set g(g): void;
```

Sets the green color channel alias for `y`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `g` | `number` | New green color channel value. |

###### Returns

`void`

###### Implementation of

[`GLVec4Like`](#glvec4like).[`g`](#property-g-2)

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

[`GLVec4Like`](#glvec4like).[`magnitude`](#property-magnitude-2)

###### Inherited from

[`ProxyVec4`](#proxyvec4).[`magnitude`](#magnitude-14)

##### p

###### Get Signature

```ts
get p(): number;
```

Gets the `p` texture coordinate alias for `z`.

###### Returns

`number`

The p texture coordinate value.

###### Set Signature

```ts
set p(p): void;
```

Sets the `p` texture coordinate alias for `z`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `p` | `number` | New p texture coordinate value. |

###### Returns

`void`

###### Implementation of

[`GLVec4Like`](#glvec4like).[`p`](#property-p-1)

##### q

###### Get Signature

```ts
get q(): number;
```

Gets the `q` texture coordinate alias for `w`.

###### Returns

`number`

The q texture coordinate value.

###### Set Signature

```ts
set q(q): void;
```

Sets the `q` texture coordinate alias for `w`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `q` | `number` | New q texture coordinate value. |

###### Returns

`void`

###### Implementation of

[`GLVec4Like`](#glvec4like).[`q`](#property-q)

##### r

###### Get Signature

```ts
get r(): number;
```

Gets the red color channel alias for `x`.

###### Returns

`number`

The red color channel value.

###### Set Signature

```ts
set r(r): void;
```

Sets the red color channel alias for `x`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `r` | `number` | New red color channel value. |

###### Returns

`void`

###### Implementation of

[`GLVec4Like`](#glvec4like).[`r`](#property-r-2)

##### rgba

###### Get Signature

```ts
get rgba(): ArrayVector4D;
```

Gets a copy of the components in `rgba` order.

###### Returns

[`ArrayVector4D`](#arrayvector4d)

A tuple containing the components in `rgba` order.

###### Set Signature

```ts
set rgba(rgba): void;
```

Sets all components in `rgba` order.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `rgba` | [`ArrayVector4D`](#arrayvector4d) | Values for the components in `rgba` order. |

###### Returns

`void`

###### Implementation of

[`GLVec4Like`](#glvec4like).[`rgba`](#property-rgba)

##### s

###### Get Signature

```ts
get s(): number;
```

Gets the `s` texture coordinate alias for `x`.

###### Returns

`number`

The s texture coordinate value.

###### Set Signature

```ts
set s(s): void;
```

Sets the `s` texture coordinate alias for `x`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `s` | `number` | New s texture coordinate value. |

###### Returns

`void`

###### Implementation of

[`GLVec4Like`](#glvec4like).[`s`](#property-s-2)

##### stpq

###### Get Signature

```ts
get stpq(): ArrayVector4D;
```

Gets a copy of the components in `stpq` order.

###### Returns

[`ArrayVector4D`](#arrayvector4d)

A tuple containing the components in `stpq` order.

###### Set Signature

```ts
set stpq(stpq): void;
```

Sets all components in `stpq` order.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `stpq` | [`ArrayVector4D`](#arrayvector4d) | Values for the components in `stpq` order. |

###### Returns

`void`

###### Implementation of

[`GLVec4Like`](#glvec4like).[`stpq`](#property-stpq)

##### t

###### Get Signature

```ts
get t(): number;
```

Gets the `t` texture coordinate alias for `y`.

###### Returns

`number`

The t texture coordinate value.

###### Set Signature

```ts
set t(t): void;
```

Sets the `t` texture coordinate alias for `y`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `t` | `number` | New t texture coordinate value. |

###### Returns

`void`

###### Implementation of

[`GLVec4Like`](#glvec4like).[`t`](#property-t-2)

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

[`GLVec4Like`](#glvec4like).[`w`](#property-w-2)

###### Inherited from

[`ProxyVec4`](#proxyvec4).[`w`](#w-3)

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

[`GLVec4Like`](#glvec4like).[`x`](#property-x-8)

###### Inherited from

[`ProxyVec4`](#proxyvec4).[`x`](#x-11)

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

[`GLVec4Like`](#glvec4like).[`xyzw`](#property-xyzw)

###### Inherited from

[`ProxyVec4`](#proxyvec4).[`xyzw`](#xyzw-4)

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

[`GLVec4Like`](#glvec4like).[`y`](#property-y-8)

###### Inherited from

[`ProxyVec4`](#proxyvec4).[`y`](#y-11)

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

[`GLVec4Like`](#glvec4like).[`z`](#property-z-5)

###### Inherited from

[`ProxyVec4`](#proxyvec4).[`z`](#z-7)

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

[`GLVec4Like`](#glvec4like).[`[iterator]`](#iterator-20)

###### Inherited from

[`ProxyVec4`](#proxyvec4).[`[iterator]`](#iterator-14)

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

[`GLVec4Like`](#glvec4like).[`apply`](#apply-20)

###### Inherited from

[`ProxyVec4`](#proxyvec4).[`apply`](#apply-14)

##### toJSON()

```ts
toJSON(): XYZWObject;
```

Serializes the vector to a JSON-friendly format.

###### Returns

[`XYZWObject`](#xyzwobject)

A plain object with `x`, `y`, `z`, and `w` properties.

###### Implementation of

[`GLVec4Like`](#glvec4like).[`toJSON`](#tojson-20)

###### Inherited from

[`ProxyVec4`](#proxyvec4).[`toJSON`](#tojson-14)

##### toObject()

```ts
toObject(): XYZWObject;
```

Converts the vector to a plain object.

###### Returns

[`XYZWObject`](#xyzwobject)

An object with `x`, `y`, `z`, and `w` properties.

###### Implementation of

[`GLVec4Like`](#glvec4like).[`toObject`](#toobject-20)

###### Inherited from

[`ProxyVec4`](#proxyvec4).[`toObject`](#toobject-14)

##### toString()

```ts
toString(): string;
```

Returns a string representation of the vector.

###### Returns

`string`

A string in the format `"GLProxyVec4(x, y, z, w)"`.

###### Implementation of

[`GLVec4Like`](#glvec4like).[`toString`](#tostring-20)

###### Overrides

[`ProxyVec4`](#proxyvec4).[`toString`](#tostring-14)

***

### GLVec2

GLSL-style 2D vector with RG and ST component aliases.

#### Extends

- [`Vec2`](#vec2)

#### Implements

- [`GLVec2Like`](#glvec2like)

#### Constructors

##### Constructor

```ts
new GLVec2(x?, y?): GLVec2;
```

Creates a new `Vec2` instance.

###### Parameters

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `x?` | `number` | `0` | The x-coordinate of the vector. |
| `y?` | `number` | `0` | The y-coordinate of the vector (defaults to `0`). |

###### Returns

[`GLVec2`](#glvec2)

###### Inherited from

[`Vec2`](#vec2).[`constructor`](#constructor-15)

#### Properties

| Property | Modifier | Type | Description | Inherited from |
| ------ | ------ | ------ | ------ | ------ |
| <a id="property-x"></a> `x` | `public` | `number` | The x-component of the vector. | [`GLVec2Like`](#glvec2like).[`x`](#property-x-6) [`Vec2`](#vec2).[`x`](#property-x-3) |
| <a id="property-y"></a> `y` | `public` | `number` | The y-component of the vector. | [`GLVec2Like`](#glvec2like).[`y`](#property-y-6) [`Vec2`](#vec2).[`y`](#property-y-3) |

#### Accessors

##### g

###### Get Signature

```ts
get g(): number;
```

Gets the green color channel alias for `y`.

###### Returns

`number`

The green color channel value.

###### Set Signature

```ts
set g(g): void;
```

Sets the green color channel alias for `y`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `g` | `number` | New green color channel value. |

###### Returns

`void`

###### Implementation of

[`GLVec2Like`](#glvec2like).[`g`](#property-g)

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

[`GLVec2Like`](#glvec2like).[`magnitude`](#property-magnitude)

###### Inherited from

[`Vec2`](#vec2).[`magnitude`](#magnitude-15)

##### r

###### Get Signature

```ts
get r(): number;
```

Gets the red color channel alias for `x`.

###### Returns

`number`

The red color channel value.

###### Set Signature

```ts
set r(r): void;
```

Sets the red color channel alias for `x`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `r` | `number` | New red color channel value. |

###### Returns

`void`

###### Implementation of

[`GLVec2Like`](#glvec2like).[`r`](#property-r)

##### rg

###### Get Signature

```ts
get rg(): ArrayVector2D;
```

Gets a copy of the components in `rg` order.

###### Returns

[`ArrayVector2D`](#arrayvector2d)

A tuple containing the components in `rg` order.

###### Set Signature

```ts
set rg(rg): void;
```

Sets all components in `rg` order.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `rg` | [`ArrayVector2D`](#arrayvector2d) | Values for the components in `rg` order. |

###### Returns

`void`

###### Implementation of

[`GLVec2Like`](#glvec2like).[`rg`](#property-rg)

##### s

###### Get Signature

```ts
get s(): number;
```

Gets the `s` texture coordinate alias for `x`.

###### Returns

`number`

The s texture coordinate value.

###### Set Signature

```ts
set s(s): void;
```

Sets the `s` texture coordinate alias for `x`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `s` | `number` | New s texture coordinate value. |

###### Returns

`void`

###### Implementation of

[`GLVec2Like`](#glvec2like).[`s`](#property-s)

##### st

###### Get Signature

```ts
get st(): ArrayVector2D;
```

Gets a copy of the components in `st` order.

###### Returns

[`ArrayVector2D`](#arrayvector2d)

A tuple containing the components in `st` order.

###### Set Signature

```ts
set st(st): void;
```

Sets all components in `st` order.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `st` | [`ArrayVector2D`](#arrayvector2d) | Values for the components in `st` order. |

###### Returns

`void`

###### Implementation of

[`GLVec2Like`](#glvec2like).[`st`](#property-st)

##### t

###### Get Signature

```ts
get t(): number;
```

Gets the `t` texture coordinate alias for `y`.

###### Returns

`number`

The t texture coordinate value.

###### Set Signature

```ts
set t(t): void;
```

Sets the `t` texture coordinate alias for `y`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `t` | `number` | New t texture coordinate value. |

###### Returns

`void`

###### Implementation of

[`GLVec2Like`](#glvec2like).[`t`](#property-t)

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

[`GLVec2Like`](#glvec2like).[`xy`](#property-xy)

###### Inherited from

[`Vec2`](#vec2).[`xy`](#xy-5)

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

[`GLVec2Like`](#glvec2like).[`[iterator]`](#iterator-18)

###### Inherited from

[`Vec2`](#vec2).[`[iterator]`](#iterator-15)

##### apply()

```ts
apply<TArgs>(fn, ...args): this;
```

Applies a 2D vector operation in-place, passing `this` as both the input and `out` argument.

###### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-targs-9"></a> `TArgs` *extends* `unknown`[] |

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `fn` | (`v`, ...`args`) => [`Vec2DLike`](#vec2dlike) | The vector operation function to apply. |
| ...`args` | `NoInfer`\<`TArgs`\> | Additional arguments required by `fn` (excluding `out`). |

###### Returns

`this`

`this` instance for method chaining.

###### Implementation of

[`GLVec2Like`](#glvec2like).[`apply`](#apply-18)

###### Inherited from

[`Vec2`](#vec2).[`apply`](#apply-15)

##### toJSON()

```ts
toJSON(): XYObject;
```

Serializes the vector to a JSON-friendly format.

###### Returns

[`XYObject`](#xyobject)

A plain object with `x` and `y` properties.

###### Implementation of

[`GLVec2Like`](#glvec2like).[`toJSON`](#tojson-18)

###### Inherited from

[`Vec2`](#vec2).[`toJSON`](#tojson-15)

##### toObject()

```ts
toObject(): XYObject;
```

Converts the vector to a plain object.

###### Returns

[`XYObject`](#xyobject)

An object with `x` and `y` properties.

###### Implementation of

[`GLVec2Like`](#glvec2like).[`toObject`](#toobject-18)

###### Inherited from

[`Vec2`](#vec2).[`toObject`](#toobject-15)

##### toString()

```ts
toString(): string;
```

Returns a string representation of the vector.

###### Returns

`string`

A string in the format `"GLVec2(x, y)"`.

###### Implementation of

[`GLVec2Like`](#glvec2like).[`toString`](#tostring-18)

###### Overrides

[`Vec2`](#vec2).[`toString`](#tostring-15)

##### one()

```ts
static one(): GLVec2;
```

Creates a vector with all components set to `1`.

###### Returns

[`GLVec2`](#glvec2)

A new `GLVec2` instance representing `(1, 1)`.

###### Overrides

[`Vec2`](#vec2).[`one`](#one-3)

##### zero()

```ts
static zero(): GLVec2;
```

Creates a zero vector `(0, 0)`.

###### Returns

[`GLVec2`](#glvec2)

A new `GLVec2` instance representing a zero vector.

###### Overrides

[`Vec2`](#vec2).[`zero`](#zero-3)

***

### GLVec3

GLSL-style 3D vector with RGB and STP component aliases.

#### Extends

- [`Vec3`](#vec3)

#### Implements

- [`GLVec3Like`](#glvec3like)

#### Constructors

##### Constructor

```ts
new GLVec3(
   x?, 
   y?, 
   z?
): GLVec3;
```

Creates a new `Vec3` instance.

###### Parameters

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `x?` | `number` | `0` | The x-coordinate of the vector (default: `0`). |
| `y?` | `number` | `0` | The y-coordinate of the vector (default: `0`). |
| `z?` | `number` | `0` | The z-coordinate of the vector (default: `0`). |

###### Returns

[`GLVec3`](#glvec3)

###### Inherited from

[`Vec3`](#vec3).[`constructor`](#constructor-16)

#### Properties

| Property | Modifier | Type | Description | Inherited from |
| ------ | ------ | ------ | ------ | ------ |
| <a id="property-x-1"></a> `x` | `public` | `number` | The x-component of the vector. | [`GLVec3Like`](#glvec3like).[`x`](#property-x-7) [`Vec3`](#vec3).[`x`](#property-x-4) |
| <a id="property-y-1"></a> `y` | `public` | `number` | The y-component of the vector. | [`GLVec3Like`](#glvec3like).[`y`](#property-y-7) [`Vec3`](#vec3).[`y`](#property-y-4) |
| <a id="property-z"></a> `z` | `public` | `number` | The z-component of the vector. | [`GLVec3Like`](#glvec3like).[`z`](#property-z-4) [`Vec3`](#vec3).[`z`](#property-z-2) |

#### Accessors

##### b

###### Get Signature

```ts
get b(): number;
```

Gets the blue color channel alias for `z`.

###### Returns

`number`

The blue color channel value.

###### Set Signature

```ts
set b(b): void;
```

Sets the blue color channel alias for `z`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `b` | `number` | New blue color channel value. |

###### Returns

`void`

###### Implementation of

[`GLVec3Like`](#glvec3like).[`b`](#property-b)

##### g

###### Get Signature

```ts
get g(): number;
```

Gets the green color channel alias for `y`.

###### Returns

`number`

The green color channel value.

###### Set Signature

```ts
set g(g): void;
```

Sets the green color channel alias for `y`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `g` | `number` | New green color channel value. |

###### Returns

`void`

###### Implementation of

[`GLVec3Like`](#glvec3like).[`g`](#property-g-1)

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

[`GLVec3Like`](#glvec3like).[`magnitude`](#property-magnitude-1)

###### Inherited from

[`Vec3`](#vec3).[`magnitude`](#magnitude-16)

##### p

###### Get Signature

```ts
get p(): number;
```

Gets the `p` texture coordinate alias for `z`.

###### Returns

`number`

The p texture coordinate value.

###### Set Signature

```ts
set p(p): void;
```

Sets the `p` texture coordinate alias for `z`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `p` | `number` | New p texture coordinate value. |

###### Returns

`void`

###### Implementation of

[`GLVec3Like`](#glvec3like).[`p`](#property-p)

##### r

###### Get Signature

```ts
get r(): number;
```

Gets the red color channel alias for `x`.

###### Returns

`number`

The red color channel value.

###### Set Signature

```ts
set r(r): void;
```

Sets the red color channel alias for `x`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `r` | `number` | New red color channel value. |

###### Returns

`void`

###### Implementation of

[`GLVec3Like`](#glvec3like).[`r`](#property-r-1)

##### rgb

###### Get Signature

```ts
get rgb(): ArrayVector3D;
```

Gets a copy of the components in `rgb` order.

###### Returns

[`ArrayVector3D`](#arrayvector3d)

A tuple containing the components in `rgb` order.

###### Set Signature

```ts
set rgb(rgb): void;
```

Sets all components in `rgb` order.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `rgb` | [`ArrayVector3D`](#arrayvector3d) | Values for the components in `rgb` order. |

###### Returns

`void`

###### Implementation of

[`GLVec3Like`](#glvec3like).[`rgb`](#property-rgb)

##### s

###### Get Signature

```ts
get s(): number;
```

Gets the `s` texture coordinate alias for `x`.

###### Returns

`number`

The s texture coordinate value.

###### Set Signature

```ts
set s(s): void;
```

Sets the `s` texture coordinate alias for `x`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `s` | `number` | New s texture coordinate value. |

###### Returns

`void`

###### Implementation of

[`GLVec3Like`](#glvec3like).[`s`](#property-s-1)

##### stp

###### Get Signature

```ts
get stp(): ArrayVector3D;
```

Gets a copy of the components in `stp` order.

###### Returns

[`ArrayVector3D`](#arrayvector3d)

A tuple containing the components in `stp` order.

###### Set Signature

```ts
set stp(stp): void;
```

Sets all components in `stp` order.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `stp` | [`ArrayVector3D`](#arrayvector3d) | Values for the components in `stp` order. |

###### Returns

`void`

###### Implementation of

[`GLVec3Like`](#glvec3like).[`stp`](#property-stp)

##### t

###### Get Signature

```ts
get t(): number;
```

Gets the `t` texture coordinate alias for `y`.

###### Returns

`number`

The t texture coordinate value.

###### Set Signature

```ts
set t(t): void;
```

Sets the `t` texture coordinate alias for `y`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `t` | `number` | New t texture coordinate value. |

###### Returns

`void`

###### Implementation of

[`GLVec3Like`](#glvec3like).[`t`](#property-t-1)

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

[`GLVec3Like`](#glvec3like).[`xyz`](#property-xyz)

###### Inherited from

[`Vec3`](#vec3).[`xyz`](#xyz-5)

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

[`GLVec3Like`](#glvec3like).[`[iterator]`](#iterator-19)

###### Inherited from

[`Vec3`](#vec3).[`[iterator]`](#iterator-16)

##### apply()

```ts
apply<TArgs>(fn, ...args): this;
```

Applies a 3D vector operation in-place, passing `this` as both the input and `out` argument.

###### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-targs-10"></a> `TArgs` *extends* `unknown`[] |

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `fn` | (`v`, ...`args`) => [`Vec3DLike`](#vec3dlike) | The vector operation function to apply. |
| ...`args` | `NoInfer`\<`TArgs`\> | Additional arguments required by `fn` (excluding `out`). |

###### Returns

`this`

`this` instance for method chaining.

###### Implementation of

[`GLVec3Like`](#glvec3like).[`apply`](#apply-19)

###### Inherited from

[`Vec3`](#vec3).[`apply`](#apply-16)

##### toJSON()

```ts
toJSON(): XYZObject;
```

Serializes the vector to a JSON-friendly format.

###### Returns

[`XYZObject`](#xyzobject)

A plain object with `x`, `y`, and `z` properties.

###### Implementation of

[`GLVec3Like`](#glvec3like).[`toJSON`](#tojson-19)

###### Inherited from

[`Vec3`](#vec3).[`toJSON`](#tojson-16)

##### toObject()

```ts
toObject(): XYZObject;
```

Converts the vector to a plain object.

###### Returns

[`XYZObject`](#xyzobject)

An object with `x`, `y`, and `z` properties.

###### Implementation of

[`GLVec3Like`](#glvec3like).[`toObject`](#toobject-19)

###### Inherited from

[`Vec3`](#vec3).[`toObject`](#toobject-16)

##### toString()

```ts
toString(): string;
```

Returns a string representation of the vector.

###### Returns

`string`

A string in the format `"GLVec3(x, y, z)"`.

###### Implementation of

[`GLVec3Like`](#glvec3like).[`toString`](#tostring-19)

###### Overrides

[`Vec3`](#vec3).[`toString`](#tostring-16)

##### one()

```ts
static one(): GLVec3;
```

Creates a vector with all components set to `1`.

###### Returns

[`GLVec3`](#glvec3)

A new `GLVec3` instance representing `(1, 1, 1)`.

###### Overrides

[`Vec3`](#vec3).[`one`](#one-4)

##### zero()

```ts
static zero(): GLVec3;
```

Creates a zero vector `(0, 0, 0)`.

###### Returns

[`GLVec3`](#glvec3)

A new `GLVec3` instance representing a zero vector.

###### Overrides

[`Vec3`](#vec3).[`zero`](#zero-4)

***

### GLVec4

GLSL-style 4D vector container with RGBA and STPQ component aliases,

#### Extends

- [`Vec4`](#vec4)

#### Implements

- [`GLVec4Like`](#glvec4like)

#### Constructors

##### Constructor

```ts
new GLVec4(
   x?, 
   y?, 
   z?, 
   w?
): GLVec4;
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

[`GLVec4`](#glvec4)

###### Inherited from

[`Vec4`](#vec4).[`constructor`](#constructor-17)

#### Properties

| Property | Modifier | Type | Description | Inherited from |
| ------ | ------ | ------ | ------ | ------ |
| <a id="property-w"></a> `w` | `public` | `number` | The w-component of the vector. | [`GLVec4Like`](#glvec4like).[`w`](#property-w-2) [`Vec4`](#vec4).[`w`](#property-w-1) |
| <a id="property-x-2"></a> `x` | `public` | `number` | The x-component of the vector. | [`GLVec4Like`](#glvec4like).[`x`](#property-x-8) [`Vec4`](#vec4).[`x`](#property-x-5) |
| <a id="property-y-2"></a> `y` | `public` | `number` | The y-component of the vector. | [`GLVec4Like`](#glvec4like).[`y`](#property-y-8) [`Vec4`](#vec4).[`y`](#property-y-5) |
| <a id="property-z-1"></a> `z` | `public` | `number` | The z-component of the vector. | [`GLVec4Like`](#glvec4like).[`z`](#property-z-5) [`Vec4`](#vec4).[`z`](#property-z-3) |

#### Accessors

##### a

###### Get Signature

```ts
get a(): number;
```

Gets the alpha color channel alias for `w`.

###### Returns

`number`

The alpha color channel value.

###### Set Signature

```ts
set a(a): void;
```

Sets the alpha color channel alias for `w`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | `number` | New alpha color channel value. |

###### Returns

`void`

###### Implementation of

[`GLVec4Like`](#glvec4like).[`a`](#property-a)

##### b

###### Get Signature

```ts
get b(): number;
```

Gets the blue color channel alias for `z`.

###### Returns

`number`

The blue color channel value.

###### Set Signature

```ts
set b(b): void;
```

Sets the blue color channel alias for `z`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `b` | `number` | New blue color channel value. |

###### Returns

`void`

###### Implementation of

[`GLVec4Like`](#glvec4like).[`b`](#property-b-1)

##### g

###### Get Signature

```ts
get g(): number;
```

Gets the green color channel alias for `y`.

###### Returns

`number`

The green color channel value.

###### Set Signature

```ts
set g(g): void;
```

Sets the green color channel alias for `y`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `g` | `number` | New green color channel value. |

###### Returns

`void`

###### Implementation of

[`GLVec4Like`](#glvec4like).[`g`](#property-g-2)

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

[`GLVec4Like`](#glvec4like).[`magnitude`](#property-magnitude-2)

###### Inherited from

[`Vec4`](#vec4).[`magnitude`](#magnitude-17)

##### p

###### Get Signature

```ts
get p(): number;
```

Gets the `p` texture coordinate alias for `z`.

###### Returns

`number`

The p texture coordinate value.

###### Set Signature

```ts
set p(p): void;
```

Sets the `p` texture coordinate alias for `z`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `p` | `number` | New p texture coordinate value. |

###### Returns

`void`

###### Implementation of

[`GLVec4Like`](#glvec4like).[`p`](#property-p-1)

##### q

###### Get Signature

```ts
get q(): number;
```

Gets the `q` texture coordinate alias for `w`.

###### Returns

`number`

The q texture coordinate value.

###### Set Signature

```ts
set q(q): void;
```

Sets the `q` texture coordinate alias for `w`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `q` | `number` | New q texture coordinate value. |

###### Returns

`void`

###### Implementation of

[`GLVec4Like`](#glvec4like).[`q`](#property-q)

##### r

###### Get Signature

```ts
get r(): number;
```

Gets the red color channel alias for `x`.

###### Returns

`number`

The red color channel value.

###### Set Signature

```ts
set r(r): void;
```

Sets the red color channel alias for `x`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `r` | `number` | New red color channel value. |

###### Returns

`void`

###### Implementation of

[`GLVec4Like`](#glvec4like).[`r`](#property-r-2)

##### rgba

###### Get Signature

```ts
get rgba(): ArrayVector4D;
```

Gets a copy of the components in `rgba` order.

###### Returns

[`ArrayVector4D`](#arrayvector4d)

A tuple containing the components in `rgba` order.

###### Set Signature

```ts
set rgba(rgba): void;
```

Sets all components in `rgba` order.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `rgba` | [`ArrayVector4D`](#arrayvector4d) | Values for the components in `rgba` order. |

###### Returns

`void`

###### Implementation of

[`GLVec4Like`](#glvec4like).[`rgba`](#property-rgba)

##### s

###### Get Signature

```ts
get s(): number;
```

Gets the `s` texture coordinate alias for `x`.

###### Returns

`number`

The s texture coordinate value.

###### Set Signature

```ts
set s(s): void;
```

Sets the `s` texture coordinate alias for `x`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `s` | `number` | New s texture coordinate value. |

###### Returns

`void`

###### Implementation of

[`GLVec4Like`](#glvec4like).[`s`](#property-s-2)

##### stpq

###### Get Signature

```ts
get stpq(): ArrayVector4D;
```

Gets a copy of the components in `stpq` order.

###### Returns

[`ArrayVector4D`](#arrayvector4d)

A tuple containing the components in `stpq` order.

###### Set Signature

```ts
set stpq(stpq): void;
```

Sets all components in `stpq` order.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `stpq` | [`ArrayVector4D`](#arrayvector4d) | Values for the components in `stpq` order. |

###### Returns

`void`

###### Implementation of

[`GLVec4Like`](#glvec4like).[`stpq`](#property-stpq)

##### t

###### Get Signature

```ts
get t(): number;
```

Gets the `t` texture coordinate alias for `y`.

###### Returns

`number`

The t texture coordinate value.

###### Set Signature

```ts
set t(t): void;
```

Sets the `t` texture coordinate alias for `y`.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `t` | `number` | New t texture coordinate value. |

###### Returns

`void`

###### Implementation of

[`GLVec4Like`](#glvec4like).[`t`](#property-t-2)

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

[`GLVec4Like`](#glvec4like).[`xyzw`](#property-xyzw)

###### Inherited from

[`Vec4`](#vec4).[`xyzw`](#xyzw-5)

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

[`GLVec4Like`](#glvec4like).[`[iterator]`](#iterator-20)

###### Inherited from

[`Vec4`](#vec4).[`[iterator]`](#iterator-17)

##### apply()

```ts
apply<TArgs>(fn, ...args): this;
```

Applies a 4D vector operation in-place, passing `this` as both the input and `out` argument.

###### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-targs-11"></a> `TArgs` *extends* `unknown`[] |

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `fn` | (`v`, ...`args`) => [`Vec4DLike`](#vec4dlike) | The vector operation function to apply. |
| ...`args` | `NoInfer`\<`TArgs`\> | Additional arguments required by `fn` (excluding `out`). |

###### Returns

`this`

`this` instance for method chaining.

###### Implementation of

[`GLVec4Like`](#glvec4like).[`apply`](#apply-20)

###### Inherited from

[`Vec4`](#vec4).[`apply`](#apply-17)

##### toJSON()

```ts
toJSON(): XYZWObject;
```

Serializes the vector to a JSON-friendly format.

###### Returns

[`XYZWObject`](#xyzwobject)

A plain object with `x`, `y`, `z`, and `w` properties.

###### Implementation of

[`GLVec4Like`](#glvec4like).[`toJSON`](#tojson-20)

###### Inherited from

[`Vec4`](#vec4).[`toJSON`](#tojson-17)

##### toObject()

```ts
toObject(): XYZWObject;
```

Converts the vector to a plain object.

###### Returns

[`XYZWObject`](#xyzwobject)

An object with `x`, `y`, `z`, and `w` properties.

###### Implementation of

[`GLVec4Like`](#glvec4like).[`toObject`](#toobject-20)

###### Inherited from

[`Vec4`](#vec4).[`toObject`](#toobject-17)

##### toString()

```ts
toString(): string;
```

Returns a string representation of the vector.

###### Returns

`string`

A string in the format `"GLVec4(x, y, z, w)"`.

###### Implementation of

[`GLVec4Like`](#glvec4like).[`toString`](#tostring-20)

###### Overrides

[`Vec4`](#vec4).[`toString`](#tostring-17)

##### one()

```ts
static one(): GLVec4;
```

Creates a vector with all components set to `1`.

###### Returns

[`GLVec4`](#glvec4)

A new `GLVec4` instance representing `(1, 1, 1, 1)`.

###### Overrides

[`Vec4`](#vec4).[`one`](#one-5)

##### zero()

```ts
static zero(): GLVec4;
```

Creates a zero vector `(0, 0, 0, 0)`.

###### Returns

[`GLVec4`](#glvec4)

A new `GLVec4` instance representing a zero vector.

###### Overrides

[`Vec4`](#vec4).[`zero`](#zero-5)

***

### ProxyVec2

Proxying 2D vector backed by getter and setter callbacks.

#### Extended by

- [`GLProxyVec2`](#glproxyvec2)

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

#### Properties

| Property | Modifier | Type | Description |
| ------ | ------ | ------ | ------ |
| <a id="property-getx-3"></a> `getX` | `protected` | () => `number` | Function that returns the x-component of the vector. |
| <a id="property-gety-3"></a> `getY` | `protected` | () => `number` | Function that returns the y-component of the vector. |
| <a id="property-setx-3"></a> `setX` | `protected` | (`x`) => `void` | Function to set the x-component of the vector. |
| <a id="property-sety-3"></a> `setY` | `protected` | (`y`) => `void` | Function to set the y-component of the vector. |

#### Accessors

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

[`Vec2Like`](#vec2like).[`magnitude`](#property-magnitude-3)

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

[`Vec2Like`](#vec2like).[`x`](#property-x-9)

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

[`Vec2Like`](#vec2like).[`xy`](#property-xy-1)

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

[`Vec2Like`](#vec2like).[`y`](#property-y-9)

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

[`Vec2Like`](#vec2like).[`[iterator]`](#iterator-21)

##### apply()

```ts
apply<TArgs>(fn, ...args): this;
```

Applies a 2D vector operation in-place, passing `this` as both the input and `out` argument.

###### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-targs-12"></a> `TArgs` *extends* `unknown`[] |

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `fn` | (`v`, ...`args`) => [`Vec2DLike`](#vec2dlike) | The vector operation function to apply. |
| ...`args` | `NoInfer`\<`TArgs`\> | Additional arguments required by `fn` (excluding `out`). |

###### Returns

`this`

`this` instance for method chaining.

###### Implementation of

[`Vec2Like`](#vec2like).[`apply`](#apply-21)

##### toJSON()

```ts
toJSON(): XYObject;
```

Serializes the vector to a JSON-friendly format.

###### Returns

[`XYObject`](#xyobject)

A plain object with `x` and `y` properties.

###### Implementation of

[`Vec2Like`](#vec2like).[`toJSON`](#tojson-21)

##### toObject()

```ts
toObject(): XYObject;
```

Converts the vector to a plain object.

###### Returns

[`XYObject`](#xyobject)

An object with `x` and `y` properties.

###### Implementation of

[`Vec2Like`](#vec2like).[`toObject`](#toobject-21)

##### toString()

```ts
toString(): string;
```

Returns a string representation of the vector.

###### Returns

`string`

A string in the format `"ProxyVec2(x, y)"`.

###### Implementation of

[`Vec2Like`](#vec2like).[`toString`](#tostring-21)

***

### ProxyVec3

Proxying 3D vector backed by getter and setter callbacks.

#### Extended by

- [`GLProxyVec3`](#glproxyvec3)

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

#### Properties

| Property | Modifier | Type | Description |
| ------ | ------ | ------ | ------ |
| <a id="property-getx-4"></a> `getX` | `protected` | () => `number` | Function that returns the x-component of the vector. |
| <a id="property-gety-4"></a> `getY` | `protected` | () => `number` | Function that returns the y-component of the vector. |
| <a id="property-getz-2"></a> `getZ` | `protected` | () => `number` | Function that returns the z-component of the vector. |
| <a id="property-setx-4"></a> `setX` | `protected` | (`x`) => `void` | Function to set the x-component of the vector. |
| <a id="property-sety-4"></a> `setY` | `protected` | (`y`) => `void` | Function to set the y-component of the vector. |
| <a id="property-setz-2"></a> `setZ` | `protected` | (`z`) => `void` | Function to set the z-component of the vector. |

#### Accessors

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

[`Vec3Like`](#vec3like).[`magnitude`](#property-magnitude-4)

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

[`Vec3Like`](#vec3like).[`x`](#property-x-10)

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

[`Vec3Like`](#vec3like).[`xyz`](#property-xyz-1)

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

[`Vec3Like`](#vec3like).[`y`](#property-y-10)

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

[`Vec3Like`](#vec3like).[`z`](#property-z-6)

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

[`Vec3Like`](#vec3like).[`[iterator]`](#iterator-22)

##### apply()

```ts
apply<TArgs>(fn, ...args): this;
```

Applies a 3D vector operation in-place, passing `this` as both the input and `out` argument.

###### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-targs-13"></a> `TArgs` *extends* `unknown`[] |

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `fn` | (`v`, ...`args`) => [`Vec3DLike`](#vec3dlike) | The vector operation function to apply. |
| ...`args` | `NoInfer`\<`TArgs`\> | Additional arguments required by `fn` (excluding `out`). |

###### Returns

`this`

`this` instance for method chaining.

###### Implementation of

[`Vec3Like`](#vec3like).[`apply`](#apply-22)

##### toJSON()

```ts
toJSON(): XYZObject;
```

Serializes the vector to a JSON-friendly format.

###### Returns

[`XYZObject`](#xyzobject)

A plain object with `x`, `y`, and `z` properties.

###### Implementation of

[`Vec3Like`](#vec3like).[`toJSON`](#tojson-22)

##### toObject()

```ts
toObject(): XYZObject;
```

Converts the vector to a plain object.

###### Returns

[`XYZObject`](#xyzobject)

An object with `x`, `y`, and `z` properties.

###### Implementation of

[`Vec3Like`](#vec3like).[`toObject`](#toobject-22)

##### toString()

```ts
toString(): string;
```

Returns a string representation of the vector.

###### Returns

`string`

A string in the format `"ProxyVec3(x, y, z)"`.

###### Implementation of

[`Vec3Like`](#vec3like).[`toString`](#tostring-22)

***

### ProxyVec4

Proxying 4D vector backed by getter and setter callbacks.

#### Extended by

- [`GLProxyVec4`](#glproxyvec4)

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

#### Properties

| Property | Modifier | Type | Description |
| ------ | ------ | ------ | ------ |
| <a id="property-getw-1"></a> `getW` | `protected` | () => `number` | Function that returns the w-component of the vector. |
| <a id="property-getx-5"></a> `getX` | `protected` | () => `number` | Function that returns the x-component of the vector. |
| <a id="property-gety-5"></a> `getY` | `protected` | () => `number` | Function that returns the y-component of the vector. |
| <a id="property-getz-3"></a> `getZ` | `protected` | () => `number` | Function that returns the z-component of the vector. |
| <a id="property-setw-1"></a> `setW` | `protected` | (`w`) => `void` | Function to set the w-component of the vector. |
| <a id="property-setx-5"></a> `setX` | `protected` | (`x`) => `void` | Function to set the x-component of the vector. |
| <a id="property-sety-5"></a> `setY` | `protected` | (`y`) => `void` | Function to set the y-component of the vector. |
| <a id="property-setz-3"></a> `setZ` | `protected` | (`z`) => `void` | Function to set the z-component of the vector. |

#### Accessors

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

[`Vec4Like`](#vec4like).[`magnitude`](#property-magnitude-5)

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

[`Vec4Like`](#vec4like).[`w`](#property-w-3)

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

[`Vec4Like`](#vec4like).[`x`](#property-x-11)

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

[`Vec4Like`](#vec4like).[`xyzw`](#property-xyzw-1)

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

[`Vec4Like`](#vec4like).[`y`](#property-y-11)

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

[`Vec4Like`](#vec4like).[`z`](#property-z-7)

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

[`Vec4Like`](#vec4like).[`[iterator]`](#iterator-23)

##### apply()

```ts
apply<TArgs>(fn, ...args): this;
```

Applies a 4D vector operation in-place, passing `this` as both the input and `out` argument.

###### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-targs-14"></a> `TArgs` *extends* `unknown`[] |

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `fn` | (`v`, ...`args`) => [`Vec4DLike`](#vec4dlike) | The vector operation function to apply. |
| ...`args` | `NoInfer`\<`TArgs`\> | Additional arguments required by `fn` (excluding `out`). |

###### Returns

`this`

`this` instance for method chaining.

###### Implementation of

[`Vec4Like`](#vec4like).[`apply`](#apply-23)

##### toJSON()

```ts
toJSON(): XYZWObject;
```

Serializes the vector to a JSON-friendly format.

###### Returns

[`XYZWObject`](#xyzwobject)

A plain object with `x`, `y`, `z`, and `w` properties.

###### Implementation of

[`Vec4Like`](#vec4like).[`toJSON`](#tojson-23)

##### toObject()

```ts
toObject(): XYZWObject;
```

Converts the vector to a plain object.

###### Returns

[`XYZWObject`](#xyzwobject)

An object with `x`, `y`, `z`, and `w` properties.

###### Implementation of

[`Vec4Like`](#vec4like).[`toObject`](#toobject-23)

##### toString()

```ts
toString(): string;
```

Returns a string representation of the vector.

###### Returns

`string`

A string in the format `"ProxyVec4(x, y, z, w)"`.

###### Implementation of

[`Vec4Like`](#vec4like).[`toString`](#tostring-23)

***

### Vec2

2D vector.

#### Extended by

- [`GLVec2`](#glvec2)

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
| `y?` | `number` | `0` | The y-coordinate of the vector (defaults to `0`). |

###### Returns

[`Vec2`](#vec2)

#### Properties

| Property | Modifier | Type | Description |
| ------ | ------ | ------ | ------ |
| <a id="property-x-3"></a> `x` | `public` | `number` | The x-component of the vector. |
| <a id="property-y-3"></a> `y` | `public` | `number` | The y-component of the vector. |

#### Accessors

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

[`Vec2Like`](#vec2like).[`magnitude`](#property-magnitude-3)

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

[`Vec2Like`](#vec2like).[`xy`](#property-xy-1)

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

[`Vec2Like`](#vec2like).[`[iterator]`](#iterator-21)

##### apply()

```ts
apply<TArgs>(fn, ...args): this;
```

Applies a 2D vector operation in-place, passing `this` as both the input and `out` argument.

###### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-targs-15"></a> `TArgs` *extends* `unknown`[] |

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `fn` | (`v`, ...`args`) => [`Vec2DLike`](#vec2dlike) | The vector operation function to apply. |
| ...`args` | `NoInfer`\<`TArgs`\> | Additional arguments required by `fn` (excluding `out`). |

###### Returns

`this`

`this` instance for method chaining.

###### Implementation of

[`Vec2Like`](#vec2like).[`apply`](#apply-21)

##### toJSON()

```ts
toJSON(): XYObject;
```

Serializes the vector to a JSON-friendly format.

###### Returns

[`XYObject`](#xyobject)

A plain object with `x` and `y` properties.

###### Implementation of

[`Vec2Like`](#vec2like).[`toJSON`](#tojson-21)

##### toObject()

```ts
toObject(): XYObject;
```

Converts the vector to a plain object.

###### Returns

[`XYObject`](#xyobject)

An object with `x` and `y` properties.

###### Implementation of

[`Vec2Like`](#vec2like).[`toObject`](#toobject-21)

##### toString()

```ts
toString(): string;
```

Returns a string representation of the vector.

###### Returns

`string`

A string in the format `"Vec2(x, y)"`.

###### Implementation of

[`Vec2Like`](#vec2like).[`toString`](#tostring-21)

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

3D vector.

#### Extended by

- [`GLVec3`](#glvec3)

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
| <a id="property-x-4"></a> `x` | `public` | `number` | The x-component of the vector. |
| <a id="property-y-4"></a> `y` | `public` | `number` | The y-component of the vector. |
| <a id="property-z-2"></a> `z` | `public` | `number` | The z-component of the vector. |

#### Accessors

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

[`Vec3Like`](#vec3like).[`magnitude`](#property-magnitude-4)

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

[`Vec3Like`](#vec3like).[`xyz`](#property-xyz-1)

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

[`Vec3Like`](#vec3like).[`[iterator]`](#iterator-22)

##### apply()

```ts
apply<TArgs>(fn, ...args): this;
```

Applies a 3D vector operation in-place, passing `this` as both the input and `out` argument.

###### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-targs-16"></a> `TArgs` *extends* `unknown`[] |

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `fn` | (`v`, ...`args`) => [`Vec3DLike`](#vec3dlike) | The vector operation function to apply. |
| ...`args` | `NoInfer`\<`TArgs`\> | Additional arguments required by `fn` (excluding `out`). |

###### Returns

`this`

`this` instance for method chaining.

###### Implementation of

[`Vec3Like`](#vec3like).[`apply`](#apply-22)

##### toJSON()

```ts
toJSON(): XYZObject;
```

Serializes the vector to a JSON-friendly format.

###### Returns

[`XYZObject`](#xyzobject)

A plain object with `x`, `y`, and `z` properties.

###### Implementation of

[`Vec3Like`](#vec3like).[`toJSON`](#tojson-22)

##### toObject()

```ts
toObject(): XYZObject;
```

Converts the vector to a plain object.

###### Returns

[`XYZObject`](#xyzobject)

An object with `x`, `y`, and `z` properties.

###### Implementation of

[`Vec3Like`](#vec3like).[`toObject`](#toobject-22)

##### toString()

```ts
toString(): string;
```

Returns a string representation of the vector.

###### Returns

`string`

A string in the format `"Vec3(x, y, z)"`.

###### Implementation of

[`Vec3Like`](#vec3like).[`toString`](#tostring-22)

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

#### Extended by

- [`GLVec4`](#glvec4)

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
| <a id="property-w-1"></a> `w` | `public` | `number` | The w-component of the vector. |
| <a id="property-x-5"></a> `x` | `public` | `number` | The x-component of the vector. |
| <a id="property-y-5"></a> `y` | `public` | `number` | The y-component of the vector. |
| <a id="property-z-3"></a> `z` | `public` | `number` | The z-component of the vector. |

#### Accessors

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

[`Vec4Like`](#vec4like).[`magnitude`](#property-magnitude-5)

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

[`Vec4Like`](#vec4like).[`xyzw`](#property-xyzw-1)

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

[`Vec4Like`](#vec4like).[`[iterator]`](#iterator-23)

##### apply()

```ts
apply<TArgs>(fn, ...args): this;
```

Applies a 4D vector operation in-place, passing `this` as both the input and `out` argument.

###### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-targs-17"></a> `TArgs` *extends* `unknown`[] |

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `fn` | (`v`, ...`args`) => [`Vec4DLike`](#vec4dlike) | The vector operation function to apply. |
| ...`args` | `NoInfer`\<`TArgs`\> | Additional arguments required by `fn` (excluding `out`). |

###### Returns

`this`

`this` instance for method chaining.

###### Implementation of

[`Vec4Like`](#vec4like).[`apply`](#apply-23)

##### toJSON()

```ts
toJSON(): XYZWObject;
```

Serializes the vector to a JSON-friendly format.

###### Returns

[`XYZWObject`](#xyzwobject)

A plain object with `x`, `y`, `z`, and `w` properties.

###### Implementation of

[`Vec4Like`](#vec4like).[`toJSON`](#tojson-23)

##### toObject()

```ts
toObject(): XYZWObject;
```

Converts the vector to a plain object.

###### Returns

[`XYZWObject`](#xyzwobject)

An object with `x`, `y`, `z`, and `w` properties.

###### Implementation of

[`Vec4Like`](#vec4like).[`toObject`](#toobject-23)

##### toString()

```ts
toString(): string;
```

Returns a string representation of the vector.

###### Returns

`string`

A string in the format `"Vec4(x, y, z, w)"`.

###### Implementation of

[`Vec4Like`](#vec4like).[`toString`](#tostring-23)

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
| <a id="type-parameter-t-6"></a> `T` *extends* `ProxyArrayVectorTarget` |

#### Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="property-defaultvalue"></a> `defaultValue?` | [`Vec2DLike`](#vec2dlike) | Initial values written into the target array upon construction. |
| <a id="property-onchange-6"></a> `onChange?` | (`v`) => `void` | Callback invoked whenever the vector's components or binding change. |

***

### ArrayProxyVec3Options

Configuration options for `ArrayProxyVec3`.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-7"></a> `T` *extends* `ProxyArrayVectorTarget` |

#### Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="property-defaultvalue-1"></a> `defaultValue?` | [`Vec3DLike`](#vec3dlike) | Initial values written into the target array upon construction. |
| <a id="property-onchange-7"></a> `onChange?` | (`v`) => `void` | Callback invoked whenever the vector's components or binding change. |

***

### ArrayProxyVec4Options

Configuration options for `ArrayProxyVec4`.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-8"></a> `T` *extends* `ProxyArrayVectorTarget` |

#### Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="property-defaultvalue-2"></a> `defaultValue?` | [`Vec4DLike`](#vec4dlike) | Initial values written into the target array upon construction. |
| <a id="property-onchange-8"></a> `onChange?` | (`v`) => `void` | Callback invoked whenever the vector's components or binding change. |

***

### GLVec2Like

Common interface for 2D GL-style vector container classes.

#### Extends

- [`Vec2Like`](#vec2like)

#### Properties

| Property | Type | Inherited from |
| ------ | ------ | ------ |
| <a id="property-g"></a> `g` | `number` | - |
| <a id="property-magnitude"></a> `magnitude` | `number` | [`Vec2Like`](#vec2like).[`magnitude`](#property-magnitude-3) |
| <a id="property-r"></a> `r` | `number` | - |
| <a id="property-rg"></a> `rg` | [`ArrayVector2D`](#arrayvector2d) | - |
| <a id="property-s"></a> `s` | `number` | - |
| <a id="property-st"></a> `st` | [`ArrayVector2D`](#arrayvector2d) | - |
| <a id="property-t"></a> `t` | `number` | - |
| <a id="property-x-6"></a> `x` | `number` | [`Vec2Like`](#vec2like).[`x`](#property-x-9) |
| <a id="property-xy"></a> `xy` | [`ArrayVector2D`](#arrayvector2d) | [`Vec2Like`](#vec2like).[`xy`](#property-xy-1) |
| <a id="property-y-6"></a> `y` | `number` | [`Vec2Like`](#vec2like).[`y`](#property-y-9) |

#### Methods

##### \[iterator\]()

```ts
[iterator](): IterableIterator<number>;
```

Iterates over the components in canonical order.

###### Returns

`IterableIterator`\<`number`\>

An iterator over the component values.

###### Inherited from

[`Vec2Like`](#vec2like).[`[iterator]`](#iterator-21)

##### apply()

```ts
apply<TArgs>(fn, ...args): this;
```

Applies a vector operation using this vector as both the input and destination.

###### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-targs-18"></a> `TArgs` *extends* `unknown`[] |

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `fn` | (`v`, ...`args`) => [`Vec2DLike`](#vec2dlike) | Operation to run with this vector as its first and last arguments. |
| ...`args` | `NoInfer`\<`TArgs`\> | Additional arguments passed between the input and destination. |

###### Returns

`this`

This vector for chaining.

###### Inherited from

[`Vec2Like`](#vec2like).[`apply`](#apply-21)

##### toJSON()

```ts
toJSON(): XYObject;
```

Provides a JSON-friendly snapshot of the vector.

###### Returns

[`XYObject`](#xyobject)

A plain object with the Cartesian component values.

###### Inherited from

[`Vec2Like`](#vec2like).[`toJSON`](#tojson-21)

##### toObject()

```ts
toObject(): XYObject;
```

Copies the Cartesian components into a plain object.

###### Returns

[`XYObject`](#xyobject)

A new object with the component values.

###### Inherited from

[`Vec2Like`](#vec2like).[`toObject`](#toobject-21)

##### toString()

```ts
toString(): string;
```

Formats the vector for display.

###### Returns

`string`

A string representation containing the component values.

###### Inherited from

[`Vec2Like`](#vec2like).[`toString`](#tostring-21)

***

### GLVec3Like

Interface for a GLSL-style 3D vector class.

#### Extends

- [`Vec3Like`](#vec3like)

#### Properties

| Property | Type | Overrides | Inherited from |
| ------ | ------ | ------ | ------ |
| <a id="property-b"></a> `b` | `number` | - | - |
| <a id="property-g-1"></a> `g` | `number` | - | - |
| <a id="property-magnitude-1"></a> `magnitude` | `number` | - | [`Vec3Like`](#vec3like).[`magnitude`](#property-magnitude-4) |
| <a id="property-p"></a> `p` | `number` | - | - |
| <a id="property-r-1"></a> `r` | `number` | - | - |
| <a id="property-rgb"></a> `rgb` | [`ArrayVector3D`](#arrayvector3d) | - | - |
| <a id="property-s-1"></a> `s` | `number` | - | - |
| <a id="property-stp"></a> `stp` | [`ArrayVector3D`](#arrayvector3d) | - | - |
| <a id="property-t-1"></a> `t` | `number` | - | - |
| <a id="property-x-7"></a> `x` | `number` | - | [`Vec3Like`](#vec3like).[`x`](#property-x-10) |
| <a id="property-xyz"></a> `xyz` | [`ArrayVector3D`](#arrayvector3d) | [`Vec3Like`](#vec3like).[`xyz`](#property-xyz-1) | - |
| <a id="property-y-7"></a> `y` | `number` | - | [`Vec3Like`](#vec3like).[`y`](#property-y-10) |
| <a id="property-z-4"></a> `z` | `number` | - | [`Vec3Like`](#vec3like).[`z`](#property-z-6) |

#### Methods

##### \[iterator\]()

```ts
[iterator](): IterableIterator<number>;
```

Iterates over the components in canonical order.

###### Returns

`IterableIterator`\<`number`\>

An iterator over the component values.

###### Inherited from

[`Vec3Like`](#vec3like).[`[iterator]`](#iterator-22)

##### apply()

```ts
apply<TArgs>(fn, ...args): this;
```

Applies a vector operation using this vector as both the input and destination.

###### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-targs-19"></a> `TArgs` *extends* `unknown`[] |

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `fn` | (`v`, ...`args`) => [`Vec3DLike`](#vec3dlike) | Operation to run with this vector as its first and last arguments. |
| ...`args` | `NoInfer`\<`TArgs`\> | Additional arguments passed between the input and destination. |

###### Returns

`this`

This vector for chaining.

###### Inherited from

[`Vec3Like`](#vec3like).[`apply`](#apply-22)

##### toJSON()

```ts
toJSON(): XYZObject;
```

Provides a JSON-friendly snapshot of the vector.

###### Returns

[`XYZObject`](#xyzobject)

A plain object with the Cartesian component values.

###### Inherited from

[`Vec3Like`](#vec3like).[`toJSON`](#tojson-22)

##### toObject()

```ts
toObject(): XYZObject;
```

Copies the Cartesian components into a plain object.

###### Returns

[`XYZObject`](#xyzobject)

A new object with the component values.

###### Inherited from

[`Vec3Like`](#vec3like).[`toObject`](#toobject-22)

##### toString()

```ts
toString(): string;
```

Formats the vector for display.

###### Returns

`string`

A string representation containing the component values.

###### Inherited from

[`Vec3Like`](#vec3like).[`toString`](#tostring-22)

***

### GLVec4Like

Common interface for 4D vector container classes.

#### Extends

- [`Vec4Like`](#vec4like)

#### Properties

| Property | Type | Overrides | Inherited from |
| ------ | ------ | ------ | ------ |
| <a id="property-a"></a> `a` | `number` | - | - |
| <a id="property-b-1"></a> `b` | `number` | - | - |
| <a id="property-g-2"></a> `g` | `number` | - | - |
| <a id="property-magnitude-2"></a> `magnitude` | `number` | - | [`Vec4Like`](#vec4like).[`magnitude`](#property-magnitude-5) |
| <a id="property-p-1"></a> `p` | `number` | - | - |
| <a id="property-q"></a> `q` | `number` | - | - |
| <a id="property-r-2"></a> `r` | `number` | - | - |
| <a id="property-rgba"></a> `rgba` | [`ArrayVector4D`](#arrayvector4d) | - | - |
| <a id="property-s-2"></a> `s` | `number` | - | - |
| <a id="property-stpq"></a> `stpq` | [`ArrayVector4D`](#arrayvector4d) | - | - |
| <a id="property-t-2"></a> `t` | `number` | - | - |
| <a id="property-w-2"></a> `w` | `number` | - | [`Vec4Like`](#vec4like).[`w`](#property-w-3) |
| <a id="property-x-8"></a> `x` | `number` | - | [`Vec4Like`](#vec4like).[`x`](#property-x-11) |
| <a id="property-xyzw"></a> `xyzw` | [`ArrayVector4D`](#arrayvector4d) | [`Vec4Like`](#vec4like).[`xyzw`](#property-xyzw-1) | - |
| <a id="property-y-8"></a> `y` | `number` | - | [`Vec4Like`](#vec4like).[`y`](#property-y-11) |
| <a id="property-z-5"></a> `z` | `number` | - | [`Vec4Like`](#vec4like).[`z`](#property-z-7) |

#### Methods

##### \[iterator\]()

```ts
[iterator](): IterableIterator<number>;
```

Iterates over the components in canonical order.

###### Returns

`IterableIterator`\<`number`\>

An iterator over the component values.

###### Inherited from

[`Vec4Like`](#vec4like).[`[iterator]`](#iterator-23)

##### apply()

```ts
apply<TArgs>(fn, ...args): this;
```

Applies a vector operation using this vector as both the input and destination.

###### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-targs-20"></a> `TArgs` *extends* `unknown`[] |

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `fn` | (`v`, ...`args`) => [`Vec4DLike`](#vec4dlike) | Operation to run with this vector as its first and last arguments. |
| ...`args` | `NoInfer`\<`TArgs`\> | Additional arguments passed between the input and destination. |

###### Returns

`this`

This vector for chaining.

###### Inherited from

[`Vec4Like`](#vec4like).[`apply`](#apply-23)

##### toJSON()

```ts
toJSON(): XYZWObject;
```

Provides a JSON-friendly snapshot of the vector.

###### Returns

[`XYZWObject`](#xyzwobject)

A plain object with the Cartesian component values.

###### Inherited from

[`Vec4Like`](#vec4like).[`toJSON`](#tojson-23)

##### toObject()

```ts
toObject(): XYZWObject;
```

Copies the Cartesian components into a plain object.

###### Returns

[`XYZWObject`](#xyzwobject)

A new object with the component values.

###### Inherited from

[`Vec4Like`](#vec4like).[`toObject`](#toobject-23)

##### toString()

```ts
toString(): string;
```

Formats the vector for display.

###### Returns

`string`

A string representation containing the component values.

###### Inherited from

[`Vec4Like`](#vec4like).[`toString`](#tostring-23)

***

### Settable2D

Internal interface for containers supporting atomic 2D component assignment.

#### Methods

##### \[SET\_2D\]()

```ts
[SET_2D](x, y): void;
```

Assigns all Cartesian components as one update.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `x` | `number` | New x-component value. |
| `y` | `number` | New y-component value. |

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

Assigns all Cartesian components as one update.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `x` | `number` | New x-component value. |
| `y` | `number` | New y-component value. |
| `z` | `number` | New z-component value. |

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

Assigns all Cartesian components as one update.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `x` | `number` | New x-component value. |
| `y` | `number` | New y-component value. |
| `z` | `number` | New z-component value. |
| `w` | `number` | New w-component value. |

###### Returns

`void`

***

### Vec2Like

Common interface for 2D vector container classes.

#### Extends

- [`XYObject`](#xyobject)

#### Extended by

- [`GLVec2Like`](#glvec2like)

#### Properties

| Property | Type | Inherited from |
| ------ | ------ | ------ |
| <a id="property-magnitude-3"></a> `magnitude` | `number` | - |
| <a id="property-x-9"></a> `x` | `number` | [`XYObject`](#xyobject).[`x`](#property-x-12) |
| <a id="property-xy-1"></a> `xy` | [`ArrayVector2D`](#arrayvector2d) | - |
| <a id="property-y-9"></a> `y` | `number` | [`XYObject`](#xyobject).[`y`](#property-y-12) |

#### Methods

##### \[iterator\]()

```ts
[iterator](): IterableIterator<number>;
```

Iterates over the components in canonical order.

###### Returns

`IterableIterator`\<`number`\>

An iterator over the component values.

##### apply()

```ts
apply<TArgs>(fn, ...args): this;
```

Applies a vector operation using this vector as both the input and destination.

###### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-targs-21"></a> `TArgs` *extends* `unknown`[] |

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `fn` | (`v`, ...`args`) => [`Vec2DLike`](#vec2dlike) | Operation to run with this vector as its first and last arguments. |
| ...`args` | `NoInfer`\<`TArgs`\> | Additional arguments passed between the input and destination. |

###### Returns

`this`

This vector for chaining.

##### toJSON()

```ts
toJSON(): XYObject;
```

Provides a JSON-friendly snapshot of the vector.

###### Returns

[`XYObject`](#xyobject)

A plain object with the Cartesian component values.

##### toObject()

```ts
toObject(): XYObject;
```

Copies the Cartesian components into a plain object.

###### Returns

[`XYObject`](#xyobject)

A new object with the component values.

##### toString()

```ts
toString(): string;
```

Formats the vector for display.

###### Returns

`string`

A string representation containing the component values.

***

### Vec3Like

Interface for 3D vector class.

#### Extends

- [`XYZObject`](#xyzobject)

#### Extended by

- [`GLVec3Like`](#glvec3like)

#### Properties

| Property | Type | Inherited from |
| ------ | ------ | ------ |
| <a id="property-magnitude-4"></a> `magnitude` | `number` | - |
| <a id="property-x-10"></a> `x` | `number` | [`XYZObject`](#xyzobject).[`x`](#property-x-13) |
| <a id="property-xyz-1"></a> `xyz` | [`ArrayVector3D`](#arrayvector3d) | - |
| <a id="property-y-10"></a> `y` | `number` | [`XYZObject`](#xyzobject).[`y`](#property-y-13) |
| <a id="property-z-6"></a> `z` | `number` | [`XYZObject`](#xyzobject).[`z`](#property-z-8) |

#### Methods

##### \[iterator\]()

```ts
[iterator](): IterableIterator<number>;
```

Iterates over the components in canonical order.

###### Returns

`IterableIterator`\<`number`\>

An iterator over the component values.

##### apply()

```ts
apply<TArgs>(fn, ...args): this;
```

Applies a vector operation using this vector as both the input and destination.

###### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-targs-22"></a> `TArgs` *extends* `unknown`[] |

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `fn` | (`v`, ...`args`) => [`Vec3DLike`](#vec3dlike) | Operation to run with this vector as its first and last arguments. |
| ...`args` | `NoInfer`\<`TArgs`\> | Additional arguments passed between the input and destination. |

###### Returns

`this`

This vector for chaining.

##### toJSON()

```ts
toJSON(): XYZObject;
```

Provides a JSON-friendly snapshot of the vector.

###### Returns

[`XYZObject`](#xyzobject)

A plain object with the Cartesian component values.

##### toObject()

```ts
toObject(): XYZObject;
```

Copies the Cartesian components into a plain object.

###### Returns

[`XYZObject`](#xyzobject)

A new object with the component values.

##### toString()

```ts
toString(): string;
```

Formats the vector for display.

###### Returns

`string`

A string representation containing the component values.

***

### Vec4Like

Common interface for 4D vector container classes.

#### Extends

- [`XYZWObject`](#xyzwobject)

#### Extended by

- [`GLVec4Like`](#glvec4like)

#### Properties

| Property | Type | Inherited from |
| ------ | ------ | ------ |
| <a id="property-magnitude-5"></a> `magnitude` | `number` | - |
| <a id="property-w-3"></a> `w` | `number` | [`XYZWObject`](#xyzwobject).[`w`](#property-w-4) |
| <a id="property-x-11"></a> `x` | `number` | [`XYZWObject`](#xyzwobject).[`x`](#property-x-14) |
| <a id="property-xyzw-1"></a> `xyzw` | [`ArrayVector4D`](#arrayvector4d) | - |
| <a id="property-y-11"></a> `y` | `number` | [`XYZWObject`](#xyzwobject).[`y`](#property-y-14) |
| <a id="property-z-7"></a> `z` | `number` | [`XYZWObject`](#xyzwobject).[`z`](#property-z-9) |

#### Methods

##### \[iterator\]()

```ts
[iterator](): IterableIterator<number>;
```

Iterates over the components in canonical order.

###### Returns

`IterableIterator`\<`number`\>

An iterator over the component values.

##### apply()

```ts
apply<TArgs>(fn, ...args): this;
```

Applies a vector operation using this vector as both the input and destination.

###### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-targs-23"></a> `TArgs` *extends* `unknown`[] |

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `fn` | (`v`, ...`args`) => [`Vec4DLike`](#vec4dlike) | Operation to run with this vector as its first and last arguments. |
| ...`args` | `NoInfer`\<`TArgs`\> | Additional arguments passed between the input and destination. |

###### Returns

`this`

This vector for chaining.

##### toJSON()

```ts
toJSON(): XYZWObject;
```

Provides a JSON-friendly snapshot of the vector.

###### Returns

[`XYZWObject`](#xyzwobject)

A plain object with the Cartesian component values.

##### toObject()

```ts
toObject(): XYZWObject;
```

Copies the Cartesian components into a plain object.

###### Returns

[`XYZWObject`](#xyzwobject)

A new object with the component values.

##### toString()

```ts
toString(): string;
```

Formats the vector for display.

###### Returns

`string`

A string representation containing the component values.

***

### XYObject

2D vector with x and y components.

#### Extended by

- [`Vec2Like`](#vec2like)

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-x-12"></a> `x` | `number` |
| <a id="property-y-12"></a> `y` | `number` |

***

### XYZObject

3D vector with x, y, and z components.

#### Extended by

- [`Vec3Like`](#vec3like)

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-x-13"></a> `x` | `number` |
| <a id="property-y-13"></a> `y` | `number` |
| <a id="property-z-8"></a> `z` | `number` |

***

### XYZWObject

4D vector with x, y, z, and w components.

#### Extended by

- [`Vec4Like`](#vec4like)

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-w-4"></a> `w` | `number` |
| <a id="property-x-14"></a> `x` | `number` |
| <a id="property-y-14"></a> `y` | `number` |
| <a id="property-z-9"></a> `z` | `number` |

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

| Type Parameter | Default type | Description |
| ------ | ------ | ------ |
| <a id="type-parameter-tself"></a> `TSelf` *extends* [`Vec2DLike`](#vec2dlike) | - | Vector representation used for both the input and destination. |
| <a id="type-parameter-targs-24"></a> `TArgs` *extends* `unknown`[] | `any`[] | Additional operation arguments supplied between the input and destination. |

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

| Type Parameter | Default type | Description |
| ------ | ------ | ------ |
| <a id="type-parameter-tself-1"></a> `TSelf` *extends* [`Vec3DLike`](#vec3dlike) | - | Vector representation used for both the input and destination. |
| <a id="type-parameter-targs-25"></a> `TArgs` *extends* `unknown`[] | `any`[] | Additional operation arguments supplied between the input and destination. |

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

| Type Parameter | Default type | Description |
| ------ | ------ | ------ |
| <a id="type-parameter-tself-2"></a> `TSelf` *extends* [`Vec4DLike`](#vec4dlike) | - | Vector representation used for both the input and destination. |
| <a id="type-parameter-targs-26"></a> `TArgs` *extends* `unknown`[] | `any`[] | Additional operation arguments supplied between the input and destination. |

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `v` | `TSelf` |
| ...`args` | \[`...TArgs`, `out`: `TSelf`\] |

#### Returns

[`Vec4DLike`](#vec4dlike)

## Functions

### add2D()

Adds two 2D vectors (`a + b`).

#### Param

**a**

First vector.

#### Param

**b**

Second vector.

#### Param

**out**

Optional target vector to receive the sum.

#### Call Signature

```ts
function add2D(a, b): Vec2Like;
```

Adds two 2D vectors (`a + b`).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec2DLike`](#vec2dlike) | First vector. |
| `b` | [`Vec2DLike`](#vec2dlike) | Second vector. |

##### Returns

[`Vec2Like`](#vec2like)

A new `Vec2Like` containing the sum.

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

Adds two 3D vectors (`a + b`).

#### Param

**a**

First vector.

#### Param

**b**

Second vector.

#### Param

**out**

Optional target vector to receive the sum.

#### Call Signature

```ts
function add3D(a, b): Vec3Like;
```

Adds two 3D vectors (`a + b`).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec3DLike`](#vec3dlike) | First vector. |
| `b` | [`Vec3DLike`](#vec3dlike) | Second vector. |

##### Returns

[`Vec3Like`](#vec3like)

A new `Vec3Like` containing the sum.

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

Adds two 4D vectors (`a + b`).

#### Param

**a**

First vector.

#### Param

**b**

Second vector.

#### Param

**out**

Optional target vector to receive the sum.

#### Call Signature

```ts
function add4D(a, b): Vec4Like;
```

Adds two 4D vectors (`a + b`).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec4DLike`](#vec4dlike) | First vector. |
| `b` | [`Vec4DLike`](#vec4dlike) | Second vector. |

##### Returns

[`Vec4Like`](#vec4like)

A new `Vec4Like` containing the sum.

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

Clamps the magnitude of a 2D vector between `min` and `max`.

#### Param

**v**

Input vector.

#### Param

**min**

Minimum magnitude.

#### Param

**max**

Maximum magnitude.

#### Param

**out**

Optional target vector to receive the clamped vector.

#### Call Signature

```ts
function clamp2D(
   v, 
   min, 
   max
): Vec2Like;
```

Clamps the magnitude of a 2D vector between `min` and `max`.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |
| `min` | `number` | Minimum magnitude. |
| `max` | `number` | Maximum magnitude. |

##### Returns

[`Vec2Like`](#vec2like)

A new `Vec2Like` containing the clamped vector.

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

Clamps the magnitude of a 3D vector between `min` and `max`.

#### Param

**v**

Input vector.

#### Param

**min**

Minimum magnitude.

#### Param

**max**

Maximum magnitude.

#### Param

**out**

Optional target vector to receive the clamped vector.

#### Call Signature

```ts
function clamp3D(
   v, 
   min, 
   max
): Vec3Like;
```

Clamps the magnitude of a 3D vector between `min` and `max`.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |
| `min` | `number` | Minimum magnitude. |
| `max` | `number` | Maximum magnitude. |

##### Returns

[`Vec3Like`](#vec3like)

A new `Vec3Like` containing the clamped vector.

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

Clamps the magnitude of a 4D vector between `min` and `max`.

#### Param

**v**

Input vector.

#### Param

**min**

Minimum magnitude.

#### Param

**max**

Maximum magnitude.

#### Param

**out**

Optional target vector to receive the clamped vector.

#### Call Signature

```ts
function clamp4D(
   v, 
   min, 
   max
): Vec4Like;
```

Clamps the magnitude of a 4D vector between `min` and `max`.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Input vector. |
| `min` | `number` | Minimum magnitude. |
| `max` | `number` | Maximum magnitude. |

##### Returns

[`Vec4Like`](#vec4like)

A new `Vec4Like` containing the clamped vector.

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

Copies all Cartesian components of the source vector.

#### Param

**v**

Vector to clone.

#### Param

**out**

Optional target vector to receive the cloned components.

#### Call Signature

```ts
function clone2D(v): Vec2Like;
```

Clones a 2D vector into a new `Vec2Like` instance.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Vector to clone. |

##### Returns

[`Vec2Like`](#vec2like)

A new `Vec2Like` with the same components.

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

Copies all Cartesian components of the source vector.

#### Param

**v**

Vector to clone.

#### Param

**out**

Optional target vector to receive the cloned components.

#### Call Signature

```ts
function clone3D(v): Vec3Like;
```

Clones a 3D vector into a new `Vec3Like` instance.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Vector to clone. |

##### Returns

[`Vec3Like`](#vec3like)

A new `Vec3Like` with the same components.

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

Copies all Cartesian components of the source vector.

#### Param

**v**

Vector to clone.

#### Param

**out**

Optional target vector to receive the cloned components.

#### Call Signature

```ts
function clone4D(v): Vec4Like;
```

Clones a 4D vector into a new `Vec4Like` instance.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Vector to clone. |

##### Returns

[`Vec4Like`](#vec4like)

A new `Vec4Like` with the same components.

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

Calculates the cross product of two 3D vectors (`a × b`).

#### Param

**a**

First vector.

#### Param

**b**

Second vector.

#### Param

**out**

Optional target vector to receive the cross product.

#### Call Signature

```ts
function cross3D(a, b): Vec3Like;
```

Calculates the cross product of two 3D vectors (`a × b`).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec3DLike`](#vec3dlike) | First vector. |
| `b` | [`Vec3DLike`](#vec3dlike) | Second vector. |

##### Returns

[`Vec3Like`](#vec3like)

A new `Vec3Like` containing the cross product.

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

Divides vector `a` by vector `b` component-wise (`a / b`).

#### Param

**a**

Dividend vector.

#### Param

**b**

Divisor vector.

#### Param

**out**

Optional target vector to receive the quotient.

#### Call Signature

```ts
function divide2D(a, b): Vec2Like;
```

Divides vector `a` by vector `b` component-wise (`a / b`).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec2DLike`](#vec2dlike) | Dividend vector. |
| `b` | [`Vec2DLike`](#vec2dlike) | Divisor vector. |

##### Returns

[`Vec2Like`](#vec2like)

A new `Vec2Like` containing the component-wise quotient.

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

Divides vector `a` by vector `b` component-wise (`a / b`).

#### Param

**a**

Dividend vector.

#### Param

**b**

Divisor vector.

#### Param

**out**

Optional target vector to receive the quotient.

#### Call Signature

```ts
function divide3D(a, b): Vec3Like;
```

Divides vector `a` by vector `b` component-wise (`a / b`).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec3DLike`](#vec3dlike) | Dividend vector. |
| `b` | [`Vec3DLike`](#vec3dlike) | Divisor vector. |

##### Returns

[`Vec3Like`](#vec3like)

A new `Vec3Like` containing the component-wise quotient.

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

Divides vector `a` by vector `b` component-wise (`a / b`).

#### Param

**a**

Dividend vector.

#### Param

**b**

Divisor vector.

#### Param

**out**

Optional target vector to receive the quotient.

#### Call Signature

```ts
function divide4D(a, b): Vec4Like;
```

Divides vector `a` by vector `b` component-wise (`a / b`).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec4DLike`](#vec4dlike) | Dividend vector. |
| `b` | [`Vec4DLike`](#vec4dlike) | Divisor vector. |

##### Returns

[`Vec4Like`](#vec4like)

A new `Vec4Like` containing the component-wise quotient.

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

Creates a 2D vector from an angle relative to the positive x-axis.

#### Param

**phi**

Angle in radians.

#### Param

**magnitude**

Vector magnitude (defaults to `1` when `undefined`).

#### Param

**out**

Optional target vector to receive the result.

#### Call Signature

```ts
function fromAngleX2D(phi, magnitude?): Vec2Like;
```

Creates a 2D vector from an angle relative to the positive x-axis.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `phi` | `number` | Angle in radians. |
| `magnitude?` | `number` | Vector magnitude (default: `1`). |

##### Returns

[`Vec2Like`](#vec2like)

A new `Vec2Like`.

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

Creates a 2D vector from an angle relative to the positive y-axis.

#### Param

**phi**

Angle in radians.

#### Param

**magnitude**

Vector magnitude (defaults to `1` when `undefined`).

#### Param

**out**

Optional target vector to receive the result.

#### Call Signature

```ts
function fromAngleY2D(phi, magnitude?): Vec2Like;
```

Creates a 2D vector from an angle relative to the positive y-axis.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `phi` | `number` | Angle in radians. |
| `magnitude?` | `number` | Vector magnitude (default: `1`). |

##### Returns

[`Vec2Like`](#vec2like)

A new `Vec2Like`.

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

Creates a 3D vector from cylindrical coordinates `(r, phi, z)`.

#### Param

**r**

Radial distance in the xy-plane.

#### Param

**phi**

Azimuthal angle in radians.

#### Param

**z**

Height along the z-axis.

#### Param

**out**

Optional target vector to receive the result.

#### Call Signature

```ts
function fromCylindricalCoords3D(
   r, 
   phi, 
   z
): Vec3Like;
```

Creates a 3D vector from cylindrical coordinates `(r, phi, z)`.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `r` | `number` | Radial distance in the xy-plane. |
| `phi` | `number` | Azimuthal angle in radians. |
| `z` | `number` | Height along the z-axis. |

##### Returns

[`Vec3Like`](#vec3like)

A new `Vec3Like`.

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

Creates a 2D vector from polar coordinates `(phi, magnitude)`.

#### Param

**phi**

Angle in radians.

#### Param

**magnitude**

Radius / magnitude (defaults to `1` when `undefined`).

#### Param

**out**

Optional target vector to receive the result.

#### Call Signature

```ts
function fromPolarCoords2D(phi, magnitude?): Vec2Like;
```

Creates a 2D vector from polar coordinates `(phi, magnitude)`.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `phi` | `number` | Angle in radians. |
| `magnitude?` | `number` | Radius / magnitude (default: `1`). |

##### Returns

[`Vec2Like`](#vec2like)

A new `Vec2Like`.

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

Creates a 3D vector from spherical coordinates `(theta, phi, magnitude)`.

#### Param

**theta**

Polar angle from the positive z-axis in radians.

#### Param

**phi**

Azimuthal angle in the xy-plane in radians.

#### Param

**magnitude**

Vector magnitude / radius (defaults to `1` when `undefined`).

#### Param

**out**

Optional target vector to receive the result.

#### Call Signature

```ts
function fromSphericalCoords3D(
   theta, 
   phi, 
   magnitude?
): Vec3Like;
```

Creates a 3D vector from spherical coordinates `(theta, phi, magnitude)`.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `theta` | `number` | Polar angle from the positive z-axis in radians. |
| `phi` | `number` | Azimuthal angle in the xy-plane in radians. |
| `magnitude?` | `number` | Vector magnitude / radius (default: `1`). |

##### Returns

[`Vec3Like`](#vec3like)

A new `Vec3Like`.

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

### getSwizzle()

Reads components in mask order, allowing repeats.

#### Param

**source**

Vector supplying the components.

#### Param

**keys**

Two to four lowercase letters from one of xyzw, rgba, or stpq.

#### Param

**out**

Optional destination with at least as many components as there are keys.

#### Throws

If the mask is invalid, a vector shape is unsupported, or a required component is nonnumeric.

#### Throws

If the mask length or a component index is out of range, or the destination is too short.

#### Call Signature

```ts
function getSwizzle<V, K>(
   source, 
   keys, 
   out?
): ReadResult<K>;
```

Reads components in mask order, allowing repeats.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-v"></a> `V` *extends* `Vector` |
| <a id="type-parameter-k"></a> `K` *extends* `string` |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `source` | `V` | Vector supplying the components. |
| `keys` | `K` & `ReadKeys`\<`NoInfer`\<`V`\>, `K`\> | Two to four lowercase letters from one of xyzw, rgba, or stpq. |
| `out?` | `undefined` | Omit this argument or pass undefined to allocate a vector. |

##### Returns

`ReadResult`\<`K`\>

A new vector from the configured constructor for the mask length.

##### Throws

If the mask is invalid, a vector shape is unsupported, or a required component is nonnumeric.

##### Throws

If the mask length or a component index is out of range, or the destination is too short.

#### Call Signature

```ts
function getSwizzle<V, K, O>(
   source, 
   keys, 
   out
): O;
```

Reads components in mask order, allowing repeats.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-v-1"></a> `V` *extends* `Vector` |
| <a id="type-parameter-k-1"></a> `K` *extends* `string` |
| <a id="type-parameter-o"></a> `O` *extends* `Vector` |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `source` | `V` | Vector supplying the components. |
| `keys` | `K` & `ReadKeys`\<`NoInfer`\<`V`\>, `K`\> | Two to four lowercase letters from one of xyzw, rgba, or stpq. |
| `out` | `O` & `ReadOutput`\<`NoInfer`\<`K`\>, `O`\> | Destination with at least as many components as there are keys. Extra components retain their values. |

##### Returns

`O`

The destination vector.

##### Throws

If the mask is invalid, a vector shape is unsupported, or a required component is nonnumeric.

##### Throws

If the mask length or a component index is out of range, or the destination is too short.

***

### immutable2D()

```ts
function immutable2D(v): Readonly<Vec2Like>;
```

Creates a frozen, immutable `Vec2Like` from any 2D vector-like value.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |

#### Returns

`Readonly`\<[`Vec2Like`](#vec2like)\>

A frozen `Readonly<Vec2>`.

***

### immutable3D()

```ts
function immutable3D(v): Readonly<Vec3Like>;
```

Creates a frozen, immutable `Vec3Like` from any 3D vector-like value.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |

#### Returns

`Readonly`\<[`Vec3Like`](#vec3like)\>

A frozen `Readonly<Vec3>`.

***

### immutable4D()

```ts
function immutable4D(v): Readonly<Vec4Like>;
```

Creates a frozen, immutable `Vec4Like` from any 4D vector-like value.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Input vector. |

#### Returns

`Readonly`\<[`Vec4Like`](#vec4like)\>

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

### isGLVec2Like()

```ts
function isGLVec2Like(obj): obj is GLVec2Like;
```

Checks if an object is a GLSL-style [GLVec2Like](#glvec2like).

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `obj` | `unknown` | The object to check. |

#### Returns

`obj is GLVec2Like`

`true` if the object is a GLSL-style [GLVec2Like](#glvec2like), `false` otherwise.

***

### isGLVec3Like()

```ts
function isGLVec3Like(obj): obj is GLVec3Like;
```

Checks if an object is a GLSL-style [GLVec3Like](#glvec3like).

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `obj` | `unknown` | The object to check. |

#### Returns

`obj is GLVec3Like`

`true` if the object is a GLSL-style [GLVec3Like](#glvec3like), `false` otherwise.

***

### isGLVec4Like()

```ts
function isGLVec4Like(obj): obj is GLVec4Like;
```

Checks if an object is a GLSL-style [GLVec4Like](#glvec4like).

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `obj` | `unknown` | The object to check. |

#### Returns

`obj is GLVec4Like`

`true` if the object is a GLSL-style [GLVec4Like](#glvec4like), `false` otherwise.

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

Performs unclamped linear interpolation between two 2D vectors.

#### Param

**a**

Start vector (`t = 0`).

#### Param

**b**

End vector (`t = 1`).

#### Param

**t**

Interpolation parameter.

#### Param

**out**

Optional target vector to receive the interpolated vector.

#### Call Signature

```ts
function lerp2D(
   a, 
   b, 
   t
): Vec2Like;
```

Performs unclamped linear interpolation between two 2D vectors.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec2DLike`](#vec2dlike) | Start vector (`t = 0`). |
| `b` | [`Vec2DLike`](#vec2dlike) | End vector (`t = 1`). |
| `t` | `number` | Interpolation parameter. |

##### Returns

[`Vec2Like`](#vec2like)

A new `Vec2Like` containing the interpolated vector.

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

Performs unclamped linear interpolation between two 3D vectors.

#### Param

**a**

Start vector (`t = 0`).

#### Param

**b**

End vector (`t = 1`).

#### Param

**t**

Interpolation parameter.

#### Param

**out**

Optional target vector to receive the interpolated vector.

#### Call Signature

```ts
function lerp3D(
   a, 
   b, 
   t
): Vec3Like;
```

Performs unclamped linear interpolation between two 3D vectors.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec3DLike`](#vec3dlike) | Start vector (`t = 0`). |
| `b` | [`Vec3DLike`](#vec3dlike) | End vector (`t = 1`). |
| `t` | `number` | Interpolation parameter. |

##### Returns

[`Vec3Like`](#vec3like)

A new `Vec3Like` containing the interpolated vector.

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

Performs unclamped linear interpolation between two 4D vectors.

#### Param

**a**

Start vector (`t = 0`).

#### Param

**b**

End vector (`t = 1`).

#### Param

**t**

Interpolation parameter.

#### Param

**out**

Optional target vector to receive the interpolated vector.

#### Call Signature

```ts
function lerp4D(
   a, 
   b, 
   t
): Vec4Like;
```

Performs unclamped linear interpolation between two 4D vectors.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec4DLike`](#vec4dlike) | Start vector (`t = 0`). |
| `b` | [`Vec4DLike`](#vec4dlike) | End vector (`t = 1`). |
| `t` | `number` | Interpolation parameter. |

##### Returns

[`Vec4Like`](#vec4like)

A new `Vec4Like` containing the interpolated vector.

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

Limits the maximum magnitude of a 2D vector.

#### Param

**v**

Input vector.

#### Param

**max**

Maximum allowed magnitude.

#### Param

**out**

Optional target vector to receive the limited vector.

#### Call Signature

```ts
function limitMax2D(v, max): Vec2Like;
```

Limits the maximum magnitude of a 2D vector.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |
| `max` | `number` | Maximum allowed magnitude. |

##### Returns

[`Vec2Like`](#vec2like)

A new `Vec2Like` containing the limited vector.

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

Limits the maximum magnitude of a 3D vector.

#### Param

**v**

Input vector.

#### Param

**max**

Maximum allowed magnitude.

#### Param

**out**

Optional target vector to receive the limited vector.

#### Call Signature

```ts
function limitMax3D(v, max): Vec3Like;
```

Limits the maximum magnitude of a 3D vector.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |
| `max` | `number` | Maximum allowed magnitude. |

##### Returns

[`Vec3Like`](#vec3like)

A new `Vec3Like` containing the limited vector.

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

Limits the maximum magnitude of a 4D vector.

#### Param

**v**

Input vector.

#### Param

**max**

Maximum allowed magnitude.

#### Param

**out**

Optional target vector to receive the limited vector.

#### Call Signature

```ts
function limitMax4D(v, max): Vec4Like;
```

Limits the maximum magnitude of a 4D vector.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Input vector. |
| `max` | `number` | Maximum allowed magnitude. |

##### Returns

[`Vec4Like`](#vec4like)

A new `Vec4Like` containing the limited vector.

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

Limits the minimum magnitude of a 2D vector.

#### Param

**v**

Input vector.

#### Param

**min**

Minimum allowed magnitude.

#### Param

**out**

Optional target vector to receive the limited vector.

#### Call Signature

```ts
function limitMin2D(v, min): Vec2Like;
```

Limits the minimum magnitude of a 2D vector.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |
| `min` | `number` | Minimum allowed magnitude. |

##### Returns

[`Vec2Like`](#vec2like)

A new `Vec2Like` containing the limited vector.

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

Limits the minimum magnitude of a 3D vector.

#### Param

**v**

Input vector.

#### Param

**min**

Minimum allowed magnitude.

#### Param

**out**

Optional target vector to receive the limited vector.

#### Call Signature

```ts
function limitMin3D(v, min): Vec3Like;
```

Limits the minimum magnitude of a 3D vector.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |
| `min` | `number` | Minimum allowed magnitude. |

##### Returns

[`Vec3Like`](#vec3like)

A new `Vec3Like` containing the limited vector.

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

Limits the minimum magnitude of a 4D vector.

#### Param

**v**

Input vector.

#### Param

**min**

Minimum allowed magnitude.

#### Param

**out**

Optional target vector to receive the limited vector.

#### Call Signature

```ts
function limitMin4D(v, min): Vec4Like;
```

Limits the minimum magnitude of a 4D vector.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Input vector. |
| `min` | `number` | Minimum allowed magnitude. |

##### Returns

[`Vec4Like`](#vec4like)

A new `Vec4Like` containing the limited vector.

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

Reorients vector `v` to point in the direction of `target` while preserving `v`'s magnitude.

#### Param

**v**

Input vector.

#### Param

**target**

Target direction vector.

#### Param

**out**

Optional target vector to receive the result.

#### Call Signature

```ts
function lookAt2D(v, target): Vec2Like;
```

Reorients vector `v` to point in the direction of `target` while preserving `v`'s magnitude.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |
| `target` | [`Vec2DLike`](#vec2dlike) | Target direction vector. |

##### Returns

[`Vec2Like`](#vec2like)

A new `Vec2Like` pointing towards `target` with the magnitude of `v`.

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

Reorients vector `v` to point in the direction of `target` while preserving `v`'s magnitude.

#### Param

**v**

Input vector.

#### Param

**target**

Target direction vector.

#### Param

**out**

Optional target vector to receive the result.

#### Call Signature

```ts
function lookAt3D(v, target): Vec3Like;
```

Reorients vector `v` to point in the direction of `target` while preserving `v`'s magnitude.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |
| `target` | [`Vec3DLike`](#vec3dlike) | Target direction vector. |

##### Returns

[`Vec3Like`](#vec3like)

A new `Vec3Like` pointing towards `target` with the magnitude of `v`.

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

Reorients vector `v` to point in the direction of `target` while preserving `v`'s magnitude.

#### Param

**v**

Input vector.

#### Param

**target**

Target direction vector.

#### Param

**out**

Optional target vector to receive the result.

#### Call Signature

```ts
function lookAt4D(v, target): Vec4Like;
```

Reorients vector `v` to point in the direction of `target` while preserving `v`'s magnitude.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Input vector. |
| `target` | [`Vec4DLike`](#vec4dlike) | Target direction vector. |

##### Returns

[`Vec4Like`](#vec4like)

A new `Vec4Like` pointing towards `target` with the magnitude of `v`.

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

Multiplies two 2D vectors component-wise (`a * b`).

#### Param

**a**

First vector.

#### Param

**b**

Second vector.

#### Param

**out**

Optional target vector to receive the product.

#### Call Signature

```ts
function multiply2D(a, b): Vec2Like;
```

Multiplies two 2D vectors component-wise (`a * b`).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec2DLike`](#vec2dlike) | First vector. |
| `b` | [`Vec2DLike`](#vec2dlike) | Second vector. |

##### Returns

[`Vec2Like`](#vec2like)

A new `Vec2Like` containing the component-wise product.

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

Multiplies two 3D vectors component-wise (`a * b`).

#### Param

**a**

First vector.

#### Param

**b**

Second vector.

#### Param

**out**

Optional target vector to receive the product.

#### Call Signature

```ts
function multiply3D(a, b): Vec3Like;
```

Multiplies two 3D vectors component-wise (`a * b`).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec3DLike`](#vec3dlike) | First vector. |
| `b` | [`Vec3DLike`](#vec3dlike) | Second vector. |

##### Returns

[`Vec3Like`](#vec3like)

A new `Vec3Like` containing the component-wise product.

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

Multiplies two 4D vectors component-wise (`a * b`).

#### Param

**a**

First vector.

#### Param

**b**

Second vector.

#### Param

**out**

Optional target vector to receive the product.

#### Call Signature

```ts
function multiply4D(a, b): Vec4Like;
```

Multiplies two 4D vectors component-wise (`a * b`).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec4DLike`](#vec4dlike) | First vector. |
| `b` | [`Vec4DLike`](#vec4dlike) | Second vector. |

##### Returns

[`Vec4Like`](#vec4like)

A new `Vec4Like` containing the component-wise product.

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

Negates a 2D vector (`-v`).

#### Param

**v**

Input vector.

#### Param

**out**

Optional target vector to receive the negated vector.

#### Call Signature

```ts
function negate2D(v): Vec2Like;
```

Negates a 2D vector (`-v`).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |

##### Returns

[`Vec2Like`](#vec2like)

A new `Vec2Like` containing the negated vector.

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

Negates a 3D vector (`-v`).

#### Param

**v**

Input vector.

#### Param

**out**

Optional target vector to receive the negated vector.

#### Call Signature

```ts
function negate3D(v): Vec3Like;
```

Negates a 3D vector (`-v`).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |

##### Returns

[`Vec3Like`](#vec3like)

A new `Vec3Like` containing the negated vector.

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

Negates a 4D vector (`-v`).

#### Param

**v**

Input vector.

#### Param

**out**

Optional target vector to receive the negated vector.

#### Call Signature

```ts
function negate4D(v): Vec4Like;
```

Negates a 4D vector (`-v`).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Input vector. |

##### Returns

[`Vec4Like`](#vec4like)

A new `Vec4Like` containing the negated vector.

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

Normalizes a 2D vector to unit length (returns `(0, 0)` for a zero vector).

#### Param

**v**

Input vector.

#### Param

**out**

Optional target vector to receive the normalized vector.

#### Call Signature

```ts
function normalize2D(v): Vec2Like;
```

Normalizes a 2D vector to unit length (returns `(0, 0)` for a zero vector).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |

##### Returns

[`Vec2Like`](#vec2like)

A new `Vec2Like` containing the normalized vector.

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

Normalizes a 3D vector to unit length (returns `(0, 0, 0)` for a zero vector).

#### Param

**v**

Input vector.

#### Param

**out**

Optional target vector to receive the normalized vector.

#### Call Signature

```ts
function normalize3D(v): Vec3Like;
```

Normalizes a 3D vector to unit length (returns `(0, 0, 0)` for a zero vector).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |

##### Returns

[`Vec3Like`](#vec3like)

A new `Vec3Like` containing the normalized vector.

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

Normalizes a 4D vector to unit length (returns `(0, 0, 0, 0)` for a zero vector).

#### Param

**v**

Input vector.

#### Param

**out**

Optional target vector to receive the normalized vector.

#### Call Signature

```ts
function normalize4D(v): Vec4Like;
```

Normalizes a 4D vector to unit length (returns `(0, 0, 0, 0)` for a zero vector).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Input vector. |

##### Returns

[`Vec4Like`](#vec4like)

A new `Vec4Like` containing the normalized vector.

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

Produces a 2D vector with all components set to `1`.

#### Param

**out**

Optional target vector to fill with `1`.

#### Call Signature

```ts
function one2D(): Vec2Like;
```

Creates a 2D vector with all components set to `1`.

##### Returns

[`Vec2Like`](#vec2like)

A new `Vec2Like` initialized to `(1, 1)`.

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

Produces a 3D vector with all components set to `1`.

#### Param

**out**

Optional target vector to fill with `1`.

#### Call Signature

```ts
function one3D(): Vec3Like;
```

Creates a 3D vector with all components set to `1`.

##### Returns

[`Vec3Like`](#vec3like)

A new `Vec3Like` initialized to `(1, 1, 1)`.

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

Produces a 4D vector with all components set to `1`.

#### Param

**out**

Optional target vector to fill with `1`.

#### Call Signature

```ts
function one4D(): Vec4Like;
```

Creates a 4D vector with all components set to `1`.

##### Returns

[`Vec4Like`](#vec4like)

A new `Vec4Like` initialized to `(1, 1, 1, 1)`.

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

Projects vector `a` onto vector `b`.

#### Param

**a**

Vector to project.

#### Param

**b**

Vector to project onto.

#### Param

**out**

Optional target vector to receive the projected vector.

#### Call Signature

```ts
function project2D(a, b): Vec2Like;
```

Projects vector `a` onto vector `b`.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec2DLike`](#vec2dlike) | Vector to project. |
| `b` | [`Vec2DLike`](#vec2dlike) | Vector to project onto. |

##### Returns

[`Vec2Like`](#vec2like)

A new `Vec2Like` containing the projected vector.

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

Projects vector `a` onto vector `b`.

#### Param

**a**

Vector to project.

#### Param

**b**

Vector to project onto.

#### Param

**out**

Optional target vector to receive the projected vector.

#### Call Signature

```ts
function project3D(a, b): Vec3Like;
```

Projects vector `a` onto vector `b`.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec3DLike`](#vec3dlike) | Vector to project. |
| `b` | [`Vec3DLike`](#vec3dlike) | Vector to project onto. |

##### Returns

[`Vec3Like`](#vec3like)

A new `Vec3Like` containing the projected vector.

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

Projects vector `a` onto vector `b`.

#### Param

**a**

Vector to project.

#### Param

**b**

Vector to project onto.

#### Param

**out**

Optional target vector to receive the projected vector.

#### Call Signature

```ts
function project4D(a, b): Vec4Like;
```

Projects vector `a` onto vector `b`.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec4DLike`](#vec4dlike) | Vector to project. |
| `b` | [`Vec4DLike`](#vec4dlike) | Vector to project onto. |

##### Returns

[`Vec4Like`](#vec4like)

A new `Vec4Like` containing the projected vector.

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

Creates a random unit 2D vector.

#### Param

**random**

Random number generator returning values in `[0, 1)` (defaults to `Math.random` when `undefined`).

#### Param

**out**

Optional target vector to receive the random unit vector.

#### Call Signature

```ts
function random2D(random?): Vec2Like;
```

Creates a random unit 2D vector.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `random?` | () => `number` | Random number generator returning values in `[0, 1)` (default: `Math.random`). |

##### Returns

[`Vec2Like`](#vec2like)

A new unit `Vec2Like`.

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

Creates a random unit 3D vector uniformly distributed on the unit sphere.

#### Param

**random**

Random number generator returning values in `[0, 1)` (defaults to `Math.random` when `undefined`).

#### Param

**out**

Optional target vector to receive the random unit vector.

#### Call Signature

```ts
function random3D(random?): Vec3Like;
```

Creates a random unit 3D vector uniformly distributed on the unit sphere.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `random?` | () => `number` | Random number generator returning values in `[0, 1)` (default: `Math.random`). |

##### Returns

[`Vec3Like`](#vec3like)

A new unit `Vec3Like`.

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

Creates a random unit 4D vector uniformly distributed on the 3-sphere.

#### Param

**random**

Random number generator returning values in `(0, 1)` (defaults to `Math.random` when `undefined`).

#### Param

**out**

Optional target vector to receive the random unit vector.

#### Call Signature

```ts
function random4D(random?): Vec4Like;
```

Creates a random unit 4D vector uniformly distributed on the 3-sphere.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `random?` | () => `number` | Random number generator returning values in `(0, 1)` (default: `Math.random`). |

##### Returns

[`Vec4Like`](#vec4like)

A new unit `Vec4Like`.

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

Reflects a 2D vector across a normalized `normal` vector.

#### Param

**v**

Vector to reflect.

#### Param

**normal**

Normalized normal vector to reflect across.

#### Param

**out**

Optional target vector to receive the reflected vector.

#### Call Signature

```ts
function reflect2D(v, normal): Vec2Like;
```

Reflects a 2D vector across a normalized `normal` vector.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Vector to reflect. |
| `normal` | [`Vec2DLike`](#vec2dlike) | Normalized normal vector to reflect across. |

##### Returns

[`Vec2Like`](#vec2like)

A new `Vec2Like` containing the reflected vector.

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

Reflects a 3D vector across a normalized `normal` vector.

#### Param

**v**

Vector to reflect.

#### Param

**normal**

Normalized normal vector to reflect across.

#### Param

**out**

Optional target vector to receive the reflected vector.

#### Call Signature

```ts
function reflect3D(v, normal): Vec3Like;
```

Reflects a 3D vector across a normalized `normal` vector.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Vector to reflect. |
| `normal` | [`Vec3DLike`](#vec3dlike) | Normalized normal vector to reflect across. |

##### Returns

[`Vec3Like`](#vec3like)

A new `Vec3Like` containing the reflected vector.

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

Reflects a 4D vector across a normalized `normal` vector.

#### Param

**v**

Vector to reflect.

#### Param

**normal**

Normalized normal vector to reflect across.

#### Param

**out**

Optional target vector to receive the reflected vector.

#### Call Signature

```ts
function reflect4D(v, normal): Vec4Like;
```

Reflects a 4D vector across a normalized `normal` vector.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Vector to reflect. |
| `normal` | [`Vec4DLike`](#vec4dlike) | Normalized normal vector to reflect across. |

##### Returns

[`Vec4Like`](#vec4like)

A new `Vec4Like` containing the reflected vector.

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

Rotates a 2D vector counter-clockwise around the origin by `phi` radians.

#### Param

**v**

Input vector.

#### Param

**phi**

Rotation angle in radians.

#### Param

**out**

Optional target vector to receive the rotated vector.

#### Call Signature

```ts
function rotate2D(v, phi): Vec2Like;
```

Rotates a 2D vector counter-clockwise around the origin by `phi` radians.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |
| `phi` | `number` | Rotation angle in radians. |

##### Returns

[`Vec2Like`](#vec2like)

A new `Vec2Like` containing the rotated vector.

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

Rotates a 2D point counter-clockwise around an arbitrary `axis` point by `phi` radians.

#### Param

**v**

Point to rotate.

#### Param

**phi**

Rotation angle in radians.

#### Param

**axis**

Pivot point to rotate around.

#### Param

**out**

Optional target vector to receive the rotated point.

#### Call Signature

```ts
function rotateAround2D(
   v, 
   phi, 
   axis
): Vec2Like;
```

Rotates a 2D point counter-clockwise around an arbitrary `axis` point by `phi` radians.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Point to rotate. |
| `phi` | `number` | Rotation angle in radians. |
| `axis` | [`Vec2DLike`](#vec2dlike) | Pivot point to rotate around. |

##### Returns

[`Vec2Like`](#vec2like)

A new `Vec2Like` containing the rotated point.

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

Rotates a 3D vector around the x-axis by `phi` radians.

#### Param

**v**

Input vector.

#### Param

**phi**

Rotation angle in radians.

#### Param

**out**

Optional target vector to receive the rotated vector.

#### Call Signature

```ts
function rotateX3D(v, phi): Vec3Like;
```

Rotates a 3D vector around the x-axis by `phi` radians.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |
| `phi` | `number` | Rotation angle in radians. |

##### Returns

[`Vec3Like`](#vec3like)

A new `Vec3Like` containing the rotated vector.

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

Rotates a 3D point around an axis parallel to the x-axis passing through `axis` by `phi` radians.

#### Param

**v**

Point to rotate.

#### Param

**phi**

Rotation angle in radians.

#### Param

**axis**

Pivot point to rotate around.

#### Param

**out**

Optional target vector to receive the rotated point.

#### Call Signature

```ts
function rotateXAround3D(
   v, 
   phi, 
   axis
): Vec3Like;
```

Rotates a 3D point around an axis parallel to the x-axis passing through `axis` by `phi` radians.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Point to rotate. |
| `phi` | `number` | Rotation angle in radians. |
| `axis` | [`Vec3DLike`](#vec3dlike) | Pivot point to rotate around. |

##### Returns

[`Vec3Like`](#vec3like)

A new `Vec3Like` containing the rotated point.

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

Rotates a 3D vector around the y-axis by `phi` radians.

#### Param

**v**

Input vector.

#### Param

**phi**

Rotation angle in radians.

#### Param

**out**

Optional target vector to receive the rotated vector.

#### Call Signature

```ts
function rotateY3D(v, phi): Vec3Like;
```

Rotates a 3D vector around the y-axis by `phi` radians.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |
| `phi` | `number` | Rotation angle in radians. |

##### Returns

[`Vec3Like`](#vec3like)

A new `Vec3Like` containing the rotated vector.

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

Rotates a 3D point around an axis parallel to the y-axis passing through `axis` by `phi` radians.

#### Param

**v**

Point to rotate.

#### Param

**phi**

Rotation angle in radians.

#### Param

**axis**

Pivot point to rotate around.

#### Param

**out**

Optional target vector to receive the rotated point.

#### Call Signature

```ts
function rotateYAround3D(
   v, 
   phi, 
   axis
): Vec3Like;
```

Rotates a 3D point around an axis parallel to the y-axis passing through `axis` by `phi` radians.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Point to rotate. |
| `phi` | `number` | Rotation angle in radians. |
| `axis` | [`Vec3DLike`](#vec3dlike) | Pivot point to rotate around. |

##### Returns

[`Vec3Like`](#vec3like)

A new `Vec3Like` containing the rotated point.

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

Rotates a 3D vector around the z-axis by `phi` radians.

#### Param

**v**

Input vector.

#### Param

**phi**

Rotation angle in radians.

#### Param

**out**

Optional target vector to receive the rotated vector.

#### Call Signature

```ts
function rotateZ3D(v, phi): Vec3Like;
```

Rotates a 3D vector around the z-axis by `phi` radians.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |
| `phi` | `number` | Rotation angle in radians. |

##### Returns

[`Vec3Like`](#vec3like)

A new `Vec3Like` containing the rotated vector.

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

Rotates a 3D point around an axis parallel to the z-axis passing through `axis` by `phi` radians.

#### Param

**v**

Point to rotate.

#### Param

**phi**

Rotation angle in radians.

#### Param

**axis**

Pivot point to rotate around.

#### Param

**out**

Optional target vector to receive the rotated point.

#### Call Signature

```ts
function rotateZAround3D(
   v, 
   phi, 
   axis
): Vec3Like;
```

Rotates a 3D point around an axis parallel to the z-axis passing through `axis` by `phi` radians.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Point to rotate. |
| `phi` | `number` | Rotation angle in radians. |
| `axis` | [`Vec3DLike`](#vec3dlike) | Pivot point to rotate around. |

##### Returns

[`Vec3Like`](#vec3like)

A new `Vec3Like` containing the rotated point.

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

Scales a 2D vector by a scalar value.

#### Param

**v**

Input vector.

#### Param

**scalar**

Scalar multiplier.

#### Param

**out**

Optional target vector to receive the scaled vector.

#### Call Signature

```ts
function scale2D(v, scalar): Vec2Like;
```

Scales a 2D vector by a scalar value.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |
| `scalar` | `number` | Scalar multiplier. |

##### Returns

[`Vec2Like`](#vec2like)

A new `Vec2Like` containing the scaled vector.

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

Scales a 3D vector by a scalar value.

#### Param

**v**

Input vector.

#### Param

**scalar**

Scalar multiplier.

#### Param

**out**

Optional target vector to receive the scaled vector.

#### Call Signature

```ts
function scale3D(v, scalar): Vec3Like;
```

Scales a 3D vector by a scalar value.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |
| `scalar` | `number` | Scalar multiplier. |

##### Returns

[`Vec3Like`](#vec3like)

A new `Vec3Like` containing the scaled vector.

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

Scales a 4D vector by a scalar value.

#### Param

**v**

Input vector.

#### Param

**scalar**

Scalar multiplier.

#### Param

**out**

Optional target vector to receive the scaled vector.

#### Call Signature

```ts
function scale4D(v, scalar): Vec4Like;
```

Scales a 4D vector by a scalar value.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Input vector. |
| `scalar` | `number` | Scalar multiplier. |

##### Returns

[`Vec4Like`](#vec4like)

A new `Vec4Like` containing the scaled vector.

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

### setAngleX2D()

Sets the angle between the vector and the positive x-axis, maintaining the vector's magnitude.

#### Param

**v**

Input vector.

#### Param

**phi**

The new angle in radians.

#### Param

**out**

Optional target vector to receive the rotated vector.

#### Call Signature

```ts
function setAngleX2D(v, phi): Vec2Like;
```

Sets the angle between the vector and the positive x-axis, maintaining the vector's magnitude.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |
| `phi` | `number` | The new angle in radians. |

##### Returns

[`Vec2Like`](#vec2like)

A new `Vec2Like` containing the rotated vector.

#### Call Signature

```ts
function setAngleX2D<TOut>(
   v, 
   phi, 
   out
): TOut;
```

Sets the angle between the vector and the positive x-axis, maintaining the vector's magnitude and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-65"></a> `TOut` *extends* [`Vec2DLike`](#vec2dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |
| `phi` | `number` | The new angle in radians. |
| `out` | `TOut` | Target vector to receive the rotated vector. |

##### Returns

`TOut`

The `out` vector.

***

### setAngleY2D()

Sets the angle between the vector and the positive y-axis, maintaining the vector's magnitude.

#### Param

**v**

Input vector.

#### Param

**phi**

The new angle in radians.

#### Param

**out**

Optional target vector to receive the rotated vector.

#### Call Signature

```ts
function setAngleY2D(v, phi): Vec2Like;
```

Sets the angle between the vector and the positive y-axis, maintaining the vector's magnitude.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |
| `phi` | `number` | The new angle in radians. |

##### Returns

[`Vec2Like`](#vec2like)

A new `Vec2Like` containing the rotated vector.

#### Call Signature

```ts
function setAngleY2D<TOut>(
   v, 
   phi, 
   out
): TOut;
```

Sets the angle between the vector and the positive y-axis, maintaining the vector's magnitude and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-66"></a> `TOut` *extends* [`Vec2DLike`](#vec2dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |
| `phi` | `number` | The new angle in radians. |
| `out` | `TOut` | Target vector to receive the rotated vector. |

##### Returns

`TOut`

The `out` vector.

***

### setMagnitude2D()

Sets the magnitude (length) of a 2D vector while maintaining its direction.

#### Param

**v**

Input vector.

#### Param

**newMag**

Target magnitude.

#### Param

**out**

Optional target vector to receive the result.

#### Call Signature

```ts
function setMagnitude2D(v, newMag): Vec2Like;
```

Sets the magnitude (length) of a 2D vector while maintaining its direction.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |
| `newMag` | `number` | Target magnitude. |

##### Returns

[`Vec2Like`](#vec2like)

A new `Vec2Like` with the adjusted magnitude.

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
| <a id="type-parameter-tout-67"></a> `TOut` *extends* [`Vec2DLike`](#vec2dlike) |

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

Sets the magnitude (length) of a 3D vector while maintaining its direction.

#### Param

**v**

Input vector.

#### Param

**newMag**

Target magnitude.

#### Param

**out**

Optional target vector to receive the result.

#### Call Signature

```ts
function setMagnitude3D(v, newMag): Vec3Like;
```

Sets the magnitude (length) of a 3D vector while maintaining its direction.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec3DLike`](#vec3dlike) | Input vector. |
| `newMag` | `number` | Target magnitude. |

##### Returns

[`Vec3Like`](#vec3like)

A new `Vec3Like` with the adjusted magnitude.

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
| <a id="type-parameter-tout-68"></a> `TOut` *extends* [`Vec3DLike`](#vec3dlike) |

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

Sets the magnitude (length) of a 4D vector while maintaining its direction.

#### Param

**v**

Input vector.

#### Param

**newMag**

Target magnitude.

#### Param

**out**

Optional target vector to receive the result.

#### Call Signature

```ts
function setMagnitude4D(v, newMag): Vec4Like;
```

Sets the magnitude (length) of a 4D vector while maintaining its direction.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec4DLike`](#vec4dlike) | Input vector. |
| `newMag` | `number` | Target magnitude. |

##### Returns

[`Vec4Like`](#vec4like)

A new `Vec4Like` with the adjusted magnitude.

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
| <a id="type-parameter-tout-69"></a> `TOut` *extends* [`Vec4DLike`](#vec4dlike) |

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

### setSwizzle()

```ts
function setSwizzle<V, K, O>(
   source, 
   keys, 
   out
): O;
```

Assigns source components in canonical order to the destination positions named by the mask.
Snapshots the source before writing so the vectors can share backing storage.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-v-2"></a> `V` *extends* `Vector` |
| <a id="type-parameter-k-2"></a> `K` *extends* `string` |
| <a id="type-parameter-o-1"></a> `O` *extends* `Vector` |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `source` | `V` | Vector with exactly as many components as there are keys. |
| `keys` | `K` & `WriteKeys`\<`NoInfer`\<`V`\>, `K`, `NoInfer`\<`O`\>\> | Two to four distinct lowercase letters from one of xyzw, rgba, or stpq. |
| `out` | `O` | Destination vector. Components outside the mask retain their values. |

#### Returns

`O`

The destination vector.

#### Throws

If the mask uses invalid, mixed, or repeated keys, a vector shape is unsupported, or a required component is nonnumeric.

#### Throws

If the mask length or a component index is out of range, or the source width differs from the mask length.

***

### setVec2Constructor()

```ts
function setVec2Constructor(newVec2): void;
```

Sets the default constructor used by 2D operations that allocate a vector.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `newVec2` | new (`x`, `y`) => [`Vec2Like`](#vec2like) | Constructor that accepts the Cartesian components in order. |

#### Returns

`void`

#### Throws

If the supplied value is not a constructor.

***

### setVec3Constructor()

```ts
function setVec3Constructor(newVec3): void;
```

Sets the default constructor used by 3D operations that allocate a vector.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `newVec3` | new (`x`, `y`, `z`) => [`Vec3Like`](#vec3like) | Constructor that accepts the Cartesian components in order. |

#### Returns

`void`

#### Throws

If the supplied value is not a constructor.

***

### setVec4Constructor()

```ts
function setVec4Constructor(newVec4): void;
```

Sets the default constructor used by 4D operations that allocate a vector.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `newVec4` | new (`x`, `y`, `z`, `w`) => [`Vec4Like`](#vec4like) | Constructor that accepts the Cartesian components in order. |

#### Returns

`void`

#### Throws

If the supplied value is not a constructor.

***

### subtract2D()

Subtracts vector `b` from vector `a` (`a - b`).

#### Param

**a**

First vector.

#### Param

**b**

Second vector.

#### Param

**out**

Optional target vector to receive the difference.

#### Call Signature

```ts
function subtract2D(a, b): Vec2Like;
```

Subtracts vector `b` from vector `a` (`a - b`).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec2DLike`](#vec2dlike) | First vector. |
| `b` | [`Vec2DLike`](#vec2dlike) | Second vector. |

##### Returns

[`Vec2Like`](#vec2like)

A new `Vec2Like` containing the difference.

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
| <a id="type-parameter-tout-70"></a> `TOut` *extends* [`Vec2DLike`](#vec2dlike) |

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

Subtracts vector `b` from vector `a` (`a - b`).

#### Param

**a**

First vector.

#### Param

**b**

Second vector.

#### Param

**out**

Optional target vector to receive the difference.

#### Call Signature

```ts
function subtract3D(a, b): Vec3Like;
```

Subtracts vector `b` from vector `a` (`a - b`).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec3DLike`](#vec3dlike) | First vector. |
| `b` | [`Vec3DLike`](#vec3dlike) | Second vector. |

##### Returns

[`Vec3Like`](#vec3like)

A new `Vec3Like` containing the difference.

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
| <a id="type-parameter-tout-71"></a> `TOut` *extends* [`Vec3DLike`](#vec3dlike) |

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

Subtracts vector `b` from vector `a` (`a - b`).

#### Param

**a**

First vector.

#### Param

**b**

Second vector.

#### Param

**out**

Optional target vector to receive the difference.

#### Call Signature

```ts
function subtract4D(a, b): Vec4Like;
```

Subtracts vector `b` from vector `a` (`a - b`).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | [`Vec4DLike`](#vec4dlike) | First vector. |
| `b` | [`Vec4DLike`](#vec4dlike) | Second vector. |

##### Returns

[`Vec4Like`](#vec4like)

A new `Vec4Like` containing the difference.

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
| <a id="type-parameter-tout-72"></a> `TOut` *extends* [`Vec4DLike`](#vec4dlike) |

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

Rotates a 2D vector 90 degrees counter-clockwise (`(-y, x)`).

#### Param

**v**

Input vector.

#### Param

**out**

Optional target vector to receive the rotated vector.

#### Call Signature

```ts
function turnLeft2D(v): Vec2Like;
```

Rotates a 2D vector 90 degrees counter-clockwise (`(-y, x)`).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |

##### Returns

[`Vec2Like`](#vec2like)

A new `Vec2Like` rotated 90 degrees to the left.

#### Call Signature

```ts
function turnLeft2D<TOut>(v, out): TOut;
```

Rotates a 2D vector 90 degrees counter-clockwise (`(-y, x)`) and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-73"></a> `TOut` *extends* [`Vec2DLike`](#vec2dlike) |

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

Rotates a 2D vector 90 degrees clockwise (`(y, -x)`).

#### Param

**v**

Input vector.

#### Param

**out**

Optional target vector to receive the rotated vector.

#### Call Signature

```ts
function turnRight2D(v): Vec2Like;
```

Rotates a 2D vector 90 degrees clockwise (`(y, -x)`).

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |

##### Returns

[`Vec2Like`](#vec2like)

A new `Vec2Like` rotated 90 degrees to the right.

#### Call Signature

```ts
function turnRight2D<TOut>(v, out): TOut;
```

Rotates a 2D vector 90 degrees clockwise (`(y, -x)`) and writes the result into `out`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-74"></a> `TOut` *extends* [`Vec2DLike`](#vec2dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`Vec2DLike`](#vec2dlike) | Input vector. |
| `out` | `TOut` | Target vector to receive the rotated vector. |

##### Returns

`TOut`

The `out` vector.

***

### vec2()

```ts
function vec2(...args): Vec2Like;
```

Creates a 2D vector using the configured constructor.
A single scalar fills every component. Otherwise, components are read left to right.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| ...`args` | (`number` \| `Iterable`\<`number`, `any`, `any`\>)[] | Numbers, vector instances, or numeric arrays, including typed arrays. |

#### Returns

[`Vec2Like`](#vec2like)

A new vector with the collected components.

#### Throws

If too few components are supplied or an argument follows the last one used.

#### Throws

If an argument cannot provide numeric components.

***

### vec3()

```ts
function vec3(...args): Vec3Like;
```

Creates a 3D vector using the configured constructor.
A single scalar fills every component. Otherwise, components are read left to right.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| ...`args` | (`number` \| `Iterable`\<`number`, `any`, `any`\>)[] | Numbers, vector instances, or numeric arrays, including typed arrays. |

#### Returns

[`Vec3Like`](#vec3like)

A new vector with the collected components.

#### Throws

If too few components are supplied or an argument follows the last one used.

#### Throws

If an argument cannot provide numeric components.

***

### vec4()

```ts
function vec4(...args): Vec4Like;
```

Creates a 4D vector using the configured constructor.
A single scalar fills every component. Otherwise, components are read left to right.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| ...`args` | (`number` \| `Iterable`\<`number`, `any`, `any`\>)[] | Numbers, vector instances, or numeric arrays, including typed arrays. |

#### Returns

[`Vec4Like`](#vec4like)

A new vector with the collected components.

#### Throws

If too few components are supplied or an argument follows the last one used.

#### Throws

If an argument cannot provide numeric components.

***

### zero2D()

Produces a zero 2D vector `(0, 0)`.

#### Param

**out**

Optional target vector to zero out.

#### Call Signature

```ts
function zero2D(): Vec2Like;
```

Creates a zero 2D vector `(0, 0)`.

##### Returns

[`Vec2Like`](#vec2like)

A new `Vec2Like` initialized to `(0, 0)`.

#### Call Signature

```ts
function zero2D<TOut>(out): TOut;
```

Sets `out` to the zero vector `(0, 0)`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-75"></a> `TOut` *extends* [`Vec2DLike`](#vec2dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `out` | `TOut` | Target vector to zero out. |

##### Returns

`TOut`

The `out` vector.

***

### zero3D()

Produces a zero 3D vector `(0, 0, 0)`.

#### Param

**out**

Optional target vector to zero out.

#### Call Signature

```ts
function zero3D(): Vec3Like;
```

Creates a zero 3D vector `(0, 0, 0)`.

##### Returns

[`Vec3Like`](#vec3like)

A new `Vec3Like` initialized to `(0, 0, 0)`.

#### Call Signature

```ts
function zero3D<TOut>(out): TOut;
```

Sets `out` to the zero vector `(0, 0, 0)`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-76"></a> `TOut` *extends* [`Vec3DLike`](#vec3dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `out` | `TOut` | Target vector to zero out. |

##### Returns

`TOut`

The `out` vector.

***

### zero4D()

Produces a zero 4D vector `(0, 0, 0, 0)`.

#### Param

**out**

Optional target vector to zero out.

#### Call Signature

```ts
function zero4D(): Vec4Like;
```

Creates a zero 4D vector `(0, 0, 0, 0)`.

##### Returns

[`Vec4Like`](#vec4like)

A new `Vec4Like` initialized to `(0, 0, 0, 0)`.

#### Call Signature

```ts
function zero4D<TOut>(out): TOut;
```

Sets `out` to the zero vector `(0, 0, 0, 0)`.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tout-77"></a> `TOut` *extends* [`Vec4DLike`](#vec4dlike) |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `out` | `TOut` | Target vector to zero out. |

##### Returns

`TOut`

The `out` vector.
