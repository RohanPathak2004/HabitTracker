import React, {useState} from 'react'
import {Box, Button, FormControl, InputLabel, MenuItem, Select, TextField} from "@mui/material";
import useHabitStore from "../store/store.js";

const AddHabitForm = () => {
    const[name,setName] = useState("");
    const [frequency,setFrequency] = useState("daily")
    const{addHabit} = useHabitStore();

    function handleChange(event) {
        setFrequency(event.target.value)
    }
    const handleHabitAddition = (e)=>{
        e.preventDefault();

        // Validate input
        if (!name.trim()) {
            alert("Please enter a habit name");
            return;
        }

        const habit = {
            id: Date.now(),
            name: name.trim(),
            frequency: frequency,
            completeDates: [],
            createdAt: new Date().toISOString()
        };

        console.log(habit);
        addHabit(habit);

        // Reset form
        setName("");
        setFrequency("daily");

    }
    console.log(name,frequency)
    return (
        <form onSubmit={handleHabitAddition}>
            <Box sx={{
                display:"flex",
                flexDirection:'column'
                ,gap:4
            }} >
                <TextField label="Habit Name"
                           value={name}
                           onChange={(e)=>setName(e.target.value) }
                           fullWidth
                ></TextField>
                <FormControl fullWidth>
                    <InputLabel id="select-label-frequency">Frequency</InputLabel>
                    <Select
                        labelId="select-label-frequency"
                        id="frequency-simple-select"
                        value={frequency}
                        label="daily"
                        onChange={handleChange}
                        variant='standard'
                     >
                        <MenuItem value="daily">Daily</MenuItem>
                        <MenuItem value="weekly">Weekly</MenuItem>

                    </Select>
                </FormControl>
                <Button type='submit' variant='contained' color='primary'>Add Habit</Button>
            </Box>
        </form>
    )
}
export default AddHabitForm
