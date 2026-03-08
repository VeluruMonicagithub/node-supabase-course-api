const express = require('express');
const router = express.Router();
const supabase = require('../supabaseClient');
const validateEnrollment = require('../middleware/validateEnrollment');
router.get('/', async(req,res) =>{
    const{data,error} = await 
    supabase.from('courses').select('*');
    if(error){
    return res.status(500).json(error);
    }
    res.json(data);

});

router.post('/enroll',validateEnrollment,async(req,res) =>{
    const {student_name,course_id} = req.body;
    const{data, error} = await 
    supabase
    .from('enrollments')
    .insert([{student_name,course_id}])
    .select();
    if(errror) return res.status(500).json(errro);
    res.status(201).json(data[0]);
});

router.get('/:id/enrollments',async(req,res) =>{
    const {id} = req.params;
    const{data, error} = await
    supabase.from('enrollements')
    .select('student_name',course_id)
    .eq('course_id',id)
    if(error) return res.status(500).json(error);
    res.json(data);
});
module.exports = router;