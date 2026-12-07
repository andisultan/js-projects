export function useToggle(start = false) {
    const on = ref(start);

    function toggle() {
        on.value = !on.value;
    }

    return { on, toggle }
}