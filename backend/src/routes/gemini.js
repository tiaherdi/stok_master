const express = require('express');
const router = express.Router();
const axios = require('axios');

router.post('/', async (req,res)=>{
  try{
    const text = req.body.message || '';
    if(!text) return res.status(400).json({error:'message required'});
    const apiKey = process.env.GEMINI_API_KEY;
    const model = process.env.GEMINI_MODEL || 'text-bison-001';
    const url = `https://generativelanguage.googleapis.com/v1beta2/models/${model}:generateText?key=${encodeURIComponent(apiKey)}`;
    const payload = { prompt:{ text }, temperature:0.2, maxOutputTokens:512 };
    const r = await axios.post(url,payload,{timeout:20000});
    const reply = r.data?.candidates?.[0]?.output || JSON.stringify(r.data);
    res.json({ reply });
  }catch(e){ console.error(e); res.status(500).json({ error:'AI error' }); }
});
module.exports = router;