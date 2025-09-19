import {Box, Button, Container, Typography} from "@mui/material";
import useHabitStore from "./store/store.js";
import AddHabitForm from "./components/AddHabitForm.jsx";
import HabitList from "./components/HabitList.jsx";

function App() {
    const store = useHabitStore();
    console.log(store);
  return (
    <Container>
        <Box>
            <Typography variant="h2" component='h1' gutterBottom align='center'>
                Habit Tracker
            </Typography>
            <AddHabitForm/>
            <HabitList/>
        </Box>
    </Container>
  )
}

export default App
