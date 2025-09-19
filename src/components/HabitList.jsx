import React from 'react'
import {Button, Paper, Stack, Typography, Box, LinearProgress} from "@mui/material";
import useHabitStore from "../store/store.js";
import {CheckCircleRounded, DeleteRounded} from "@mui/icons-material"
const HabitList = () => {
    const {habits,removeHabit,toggleHabit} = useHabitStore();
    const today = (new Date).toISOString().split("T")[0];
    const getStreak = (habit) =>{
        let streak  = 0;
        const currentDate = new Date();
        while(true){
            const dateString = currentDate.toISOString().split("T")[0];
            if(habit.completeDates.includes(dateString)){
                streak++;
                currentDate.setDate(currentDate.getDate()-1);
            }else{
                break;
            }
        }
        return streak;
    }
    return (
        <Stack spacing={3} sx={{mt: 4}}>
            {
                habits.map((habit) => {
                    return (
                        <Paper 
                            elevation={3} 
                            key={habit.id} 
                            sx={{
                                p: 3,
                                borderRadius: 2,
                                transition: 'all 0.2s ease-in-out',
                                '&:hover': {
                                    elevation: 6,
                                    transform: 'translateY(-2px)',
                                    boxShadow: '0 8px 25px rgba(0,0,0,0.15)'
                                }
                            }}
                        >
                            <Typography 
                                variant='h6' 
                                sx={{
                                    fontWeight: 600,
                                    mb: 0.5,
                                    color: 'text.primary'
                                }}
                            >
                                {habit.name}
                            </Typography>
                            <Typography 
                                variant='body2' 
                                sx={{
                                    color: 'text.secondary',
                                    textTransform: 'capitalize',
                                    fontWeight: 500,
                                    mb: 2
                                }}
                            >
                                {habit.frequency}
                            </Typography>
                            <Box 
                                sx={{
                                    display: "flex", 
                                    justifyContent: "space-between",
                                    alignItems: "center"
                                }}
                            >
                                <Button 
                                    variant='contained' 
                                    color={habit.completeDates.includes(today)?"success":"primary"}
                                    size="small"
                                    sx={{
                                        borderRadius: 2,
                                        px: 2.5,
                                        py: 1,
                                        textTransform: 'none',
                                        fontWeight: 500,
                                        boxShadow: 'none',
                                        '&:hover': {
                                            boxShadow: '0 4px 12px rgba(46, 125, 50, 0.3)'
                                        }
                                    }}
                                    startIcon={<CheckCircleRounded/>}
                                    onClick={()=>toggleHabit(habit.id,today)}

                                >
                                    {habit.completeDates.includes(today)?"Completed":"Mark Complete"}
                                </Button>
                                <Button 
                                    variant='outlined' 
                                    color='error'
                                    size="small"
                                    sx={{
                                        borderRadius: 2,
                                        px: 2.5,
                                        py: 1,
                                        textTransform: 'none',
                                        fontWeight: 500,
                                        '&:hover': {
                                            backgroundColor: 'error.main',
                                            color: 'white',
                                            boxShadow: '0 4px 12px rgba(211, 47, 47, 0.3)'
                                        }
                                    }}
                                    startIcon={<DeleteRounded/>}
                                    onClick={()=>removeHabit(habit.id)}
                                >
                                    Remove
                                </Button>
                            </Box>
                            <Box sx={{mt:2}}>
                                <Typography>Current Streak: {getStreak(habit)}</Typography>
                                <LinearProgress sx={{mt:2,borderRadius:5}} variant="determinate" value={Math.min((getStreak(habit)/30)*100,100)} />
                            </Box>
                        </Paper>
                    )
                })
            }
        </Stack>
    )
}
export default HabitList
