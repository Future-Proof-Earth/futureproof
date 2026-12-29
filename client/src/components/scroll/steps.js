/**
 * A step lists the state of every element it shows. Anything it does not list is hidden.
 *
 * @typedef {'hidden'|'dimmed'|'normal'|'highlighted'|'gold'} ElementState
 */

/** @returns {ElementState} */
export const stateOf = (step, id) => step.elements[id] ?? 'hidden'

/** The same state for several elements. */
export const all = (ids, state) => Object.fromEntries(ids.map(id => [id, state]))

/** The ids of every element or link in a list. */
export const idsOf = items => items.map(item => item.id)
