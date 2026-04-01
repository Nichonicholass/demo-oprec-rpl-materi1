export default function clsxm(...classes) {
  return classes
    .flat(Infinity)
    .filter(Boolean)
    .join(' ')
}
