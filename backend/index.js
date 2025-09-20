const express = require('express');
   const mongoose = require('mongoose');
   const cors = require('cors');
   const app = express();

   app.use(cors());
   app.use(express.json());

   mongoose.connect('mongodb://mongodb:27017/portfolio');

   const projectSchema = new mongoose.Schema({ title: String, description: String });
   const Project = mongoose.model('Project', projectSchema);

   app.get('/projects', async (req, res) => res.json(await Project.find()));
   app.post('/projects', async (req, res) => {
     const project = new Project(req.body);
     await project.save();
     res.json(project);
   });

   app.listen(3001, () => console.log('Backend on port 3001'));
