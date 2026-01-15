const express = require('express');
const Movie = require('../models/Movie');
const router = express.Router();

router.get('/', async (req, res, next) => {
    try {
        const movies = await Movie.find();
        return res.status(200).json(movies);
    } catch (err) {
        next(err);
    }
});

router.get('/id/:id', async (req, res, next) => {
    const { id } = req.params;
    try {
        const movie = await Movie.findById(id);
        if (movie) {
            return res.status(200).json(movie);
        } else {
            return res.status(404).json('No movie found by this id');
        }
    } catch (err) {
        next(err);
    }
});

router.get('/title/:title', async (req, res, next) => {
    const { title } = req.params;
    try {
        const movieByTitle = await Movie.find({ title });
        return res.status(200).json(movieByTitle);
    } catch (err) {
        next(err);
    }
});

router.get('/genre/:genre', async (req, res, next) => {
    const { genre } = req.params;
    try {
        const movieByGenre = await Movie.find({ genre });
        return res.status(200).json(movieByGenre);
    } catch (err) {
        next(err);
    }
});

router.get('/year/:year', async (req, res, next) => {
    const { year } = req.params;
    try {
        const movieByYear = await Movie.find({ year: { $gt: year } });
        return res.status(200).json(movieByYear);
    } catch (err) {
        next(err);
    }
});

router.post('/create', async (req, res, next) => {
    try {
        const newMovie = new Movie(req.body);
        const createdMovie = await newMovie.save();
        return res.status(201).json(createdMovie);
    } catch (err) {
        next(err);
    }
});

router.put('/edit/:id', async (req, res, next) => {
    try {
        const { id } = req.params;
        const movieModify = new Movie(req.body);
        movieModify._id = id;
        const movieUpdated = await Movie.findByIdAndUpdate(id, movieModify, { new: true });
        return res.status(200).json(movieUpdated);
    } catch (err) {
        next(err);
    }
});

router.delete('/:id', async (req, res, next) => {
    try {
        const { id } = req.params;
        await Movie.findByIdAndDelete(id);
        return res.status(200).json('Movie deleted successfully');
    } catch (err) {
        next(err);
    }
});

module.exports = router;