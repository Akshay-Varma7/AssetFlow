import "dotenv/config";//run this script
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const BACKEND_URL = process.env.BACKEND_URL;

export function Login(){
    const [formData , setFormData] = useState({ username: '', email: '',password: '' });
    const navigate = useNavigate();  
    // FIELDS of state and label/name of fields are same
    const handleChange = (e: any) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };
    const handleSubmit = async (e:any) => {
        e.preventDefault(); //1. Prevent default browser form submission

        try {
            const response = await fetch(`${BACKEND_URL}/signin`, {//2.-etch(url if params,{body only string,headers,method})
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });
            if (response.ok) {
                console.log('Data sent successfully');
                navigate('/');//3
            }
        } catch (error) {
            console.error('Error submitting form:', error);
        }
  };
  //here no direct connection between raw button and field its button-state-field
    return (<>
        <Box 
        component="form"
        sx={{ '& > :not(style)': { m: 1, width: '25ch' } }}
        noValidate
        autoComplete="off">
            <h1 >AssetFlow - login</h1>
            <TextField id="username" label="username" variant="outlined" value={formData.username} onChange={handleChange} />
            <TextField id="email" label="email" variant="outlined" value={formData.email} onChange={handleChange} />
            <TextField id="password" label="password" variant="outlined" value={formData.password} onChange={handleChange}/>

            <Button variant="outlined" type="submit" onClick={handleSubmit}>Submit</Button>

            <hr />
            <h6>New Here? </h6>
            <p>Sign up creates an employee account ,admin roles assigned later</p>
            <Button variant="contained" onClick={() => navigate('/signup')}>Create Account</Button>
        </Box>
    </>)
}