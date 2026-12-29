// Semantics shared by the recovered JS modules. There is no bytecode interpreter
// here. Each function was lifted to JS, including branches and exception ranges.
const closures = new WeakMap();
const templates = new Map();
const EMPTY = Symbol('uninitialized');
const has = Function.call.bind(Object.prototype.hasOwnProperty);
const define = Object.defineProperty;
const proto = Object.getPrototypeOf;
const isObject = x => x !== null && (typeof x === 'object' || typeof x === 'function');

function capture(fn, env) {
  if (env) closures.set(fn, env);
  return fn;
}
function scope(parent) {
  const frame = Object.create(null);
  frame.p = parent;
  return frame;
}
function derived(ctor, base) {
  if (base !== null) Object.setPrototypeOf(ctor, base);
  Object.setPrototypeOf(ctor.prototype, base === null ? null : base.prototype);
  return ctor;
}
function own(obj, key, value, enumerable = true) {
  define(obj, key, {value, writable: true, configurable: true, enumerable});
  return value;
}
function accessors(obj, key, get, set, enumerable) {
  const descriptor = {enumerable, configurable: true};
  if (get !== undefined) descriptor.get = get;
  if (set !== undefined) descriptor.set = set;
  define(obj, key, descriptor);
}
function spread(target, source, omit) {
  if (source == null) return target;
  const obj = Object(source);
  for (const key of Reflect.ownKeys(obj)) {
    if (omit && has(omit, key)) continue;
    if (Object.prototype.propertyIsEnumerable.call(obj, key)) own(target, key, obj[key]);
  }
  return target;
}
function append(array, source, index) {
  for (const x of source) array[index++] = x;
  return index;
}
function generator(step) {
  return {
    next(value) { return step(0, value); },
    throw(error) { return step(1, error); },
    return(value) { return step(2, value); },
    [Symbol.iterator]() { return this; }
  };
}
function template(id, same, ...parts) {
  if (templates.has(id)) return templates.get(id);
  const raw = Object.freeze(parts.slice(0, same ? parts.length : parts.length / 2));
  const cooked = same ? parts : parts.slice(parts.length / 2);
  define(cooked, 'raw', {value: raw});
  templates.set(id, Object.freeze(cooked));
  return cooked;
}
function nameFunction(fn, key, kind) {
  const text = typeof key === 'symbol' ? (key.description === undefined ? '' : '[' + key.description + ']') : String(key);
  define(fn, 'name', {value: (kind === 1 ? 'get ' : kind === 2 ? 'set ' : '') + text, configurable: true});
  return fn;
}
function keyOf(value) {
  return typeof value === 'symbol' ? value : Reflect.ownKeys({[value]: 0})[0];
}
function keys(value) {
  if (value == null) return undefined;
  const names = [];
  for (const key in value) names.push(key);
  return names;
}
function method(obj, key) {
  const fn = obj[key];
  if (fn == null) return undefined;
  if (typeof fn !== 'function') throw new TypeError('Not callable');
  return fn;
}
function verify(value, message) {
  if (!isObject(value)) throw new TypeError(message);
  return value;
}
function begin(iterable) {
  const it = verify(iterable[Symbol.iterator](), 'Invalid iterator');
  return {it, advance: it.next};
}
function next(iterator) {
  const step = verify(Reflect.apply(iterator.advance, iterator.it, []), 'Invalid iterator result');
  return step.done ? null : step;
}
function close(iterator, unwinding) {
  if (!iterator) return;
  try {
    const finish = method(iterator.it, 'return');
    if (finish) verify(Reflect.apply(finish, iterator.it, []), 'Invalid iterator result');
  } catch (error) {
    if (!unwinding) throw error;
  }
}
function readPrivate(obj, key) {
  if (!has(obj, key)) throw new TypeError('Missing private field');
  return obj[key];
}
function initialized(x) {
  if (x === EMPTY) throw new ReferenceError('Uninitialized binding');
  return x;
}
function globalValue(name) {
  if (!(name in globalThis)) throw new ReferenceError(name + ' is not defined');
  return globalThis[name];
}
function invalid(message) { throw new TypeError(message); }
function thisArg(x) { return x == null ? globalThis : Object(x); }
function numeric(x) { return typeof x === 'bigint' ? x : +x; }
function objectOf(parent) {
  return Object.create(parent === null || isObject(parent) ? parent : Object.prototype);
}
function callable(fn, receiver, args) { return Reflect.apply(fn, receiver, args); }

module.exports = {
  declare(name) {
    if (!(name in globalThis)) define(globalThis, name, {value: undefined, writable: true, enumerable: true});
  },
  setPrivate(obj, key, value) { readPrivate(obj, key); obj[key] = value; },
  inc(x) { return ++x; },
  dec(x) { return --x; },
  capture, scope, enclosing: fn => closures.get(fn), EMPTY, initialized, readPrivate,
  derived, own, accessors, spread, append, generator, template, nameFunction,
  keys, keyOf, method, verify, begin, next, close, isObject, proto, objectOf,
  globalValue, invalid, thisArg, numeric, callable, iterator: Symbol.iterator,
  rest: (args, index) => Array.prototype.slice.call(args, index)
};
