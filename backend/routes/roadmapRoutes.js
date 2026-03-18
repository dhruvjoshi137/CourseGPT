import express from 'express';
import {
    generateRoadmap,
    getGoals,
    getSampleResponse
} from '../controllers/roadmapController.js';

const router = express.Router();

router.post('/roadmap', generateRoadmap);
router.get('/goals', getGoals);
router.get('/sample', getSampleResponse);

export default router;
