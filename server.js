const express = require('express');
const cors = require('cors');
const logger =  require('./middleware/logger');
const courseRoutes = require('./routes/courses');

const app = express();
app.use(cors());
app.use(logger);

app.use('/courses',courseRoutes);
app.post('/enroll',require('./middleware/validateEnrollment'),async(req,res) =>{
    const supabase = require('./supabaseClient');
    const{student_name,course_id} = req.body;
    const {data,error} = await supabase.from('enrollments').insert([{student_name,course_id}]).select();
    if(error) return res.status(500).json(error);
    res.status(201).json(data[0]);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT,() =>{
    console.log(`server is running on http://localhost:${PORT}`);
});