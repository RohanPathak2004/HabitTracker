import {create} from "zustand";
import {persist, createJSONStorage} from "zustand/middleware";

/**
 * @typedef {object} Habit
 * @property {string} id
 * @property {string} name
 * @property {"daily"|"weekly"} frequency
 * @property {string[]} completeDates
 * @property {string} createdAt
*/

/**
 * @typedef HabitState
 * @property {Habit[]} habits
 */

/**
 *
 * @type {import('zustand').UseBoundStore<import('zustand').StoreApi<HabitState>>}
 */
const useHabitStore = create(
    persist(
        (set, get) => ({
            habits: [],
            addHabit: (habit) => set((state) => ({
                habits: [
                    ...state.habits,
                    {...habit}
                ]
            })),
            removeHabit: (id) => set((state) => ({
                habits: state.habits.filter((habit) => habit.id !== id),
            })),
            toggleHabit: (id, date) => set((state) => ({
                habits: state.habits.map((habit) => 
                    habit.id === id ? {
                        ...habit,
                        completeDates: (habit.completeDates || []).includes(date) ?
                            (habit.completeDates || []).filter((d) => d !== date)
                            : [...(habit.completeDates || []), date],
                    } : habit
                )
            }))
        }),
        {
            name: "habitsLocal",
        }
    )
);

export default useHabitStore;