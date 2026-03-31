export function useToggle(initialValue) {
    const [currentState, setCurrentState] = useState(initialValue);

    const toggle = () => prev => setCurrentState(prev => !prev);

    return [currentState, toggle];
}