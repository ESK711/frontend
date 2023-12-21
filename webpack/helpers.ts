import * as path from 'path'

export function root(args: string | any[] | ConcatArray<string>) {
  const _root = path.resolve(__dirname, '..')

	args = Array.prototype.slice.call(arguments, 0)
	return path.join.apply(path, [_root].concat(args))
}
