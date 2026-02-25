import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API_OPTIONS = {
    method: 'GET',
    headers: {
        accept: 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjOWFlMTU1OGY1ZDk2ZWFhMDQ0YTFlOWEyMTcwMTNiOCIsIm5iZiI6MTc2NzYwNjY5My43MTksInN1YiI6IjY5NWI4OWE1MDM3NDMzZDE1YmMzNzU2YyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.7AZrugfs6Y6GZxpdcYl6EoaETmvD3xf4x0_txLqcSNw'
    }
};

export const fetchMovies = createAsyncThunk(
    "movies/fetchMovies",
    async (category, { rejectWithValue }) => {
        try {
            const response = await fetch(
                `https://api.themoviedb.org/3/movie/${category ? category : "now_playing"}?language=en-US&page=1`,
                API_OPTIONS
            );
            console.log("res",response.json())
            if (!response.ok) {
                throw new Error("Failed to fetch movies");
            }
            const data = await response.json();
            return { category: category || "now_playing", results: data.results };
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const fetchMovieVideos = createAsyncThunk(
    "movies/fetchMovieVideos",
    async (movieId, { rejectWithValue }) => {
        try {
            const response = await fetch(
                `https://api.themoviedb.org/3/movie/${movieId}/videos?language=en-US`,
                API_OPTIONS
            );
            if (!response.ok) {
                throw new Error("Failed to fetch movie videos");
            }
            const data = await response.json();
            return { movieId, results: data.results };
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

const movieSlice = createSlice({
    name: "movies",
    initialState: {
        movies: {}, // Stores movies as { categoryName: [moviesList] }
        videos: {}, // Stores videos as { movieId: [videoList] }
        loading: {}, // Stores loading state as { categoryOrMovieId: boolean }
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchMovies.pending, (state, action) => {
                const category = action.meta.arg || "now_playing";
                state.loading[category] = true;
            })
            .addCase(fetchMovies.fulfilled, (state, action) => {
                const { category, results } = action.payload;
                state.movies[category] = results;
                state.loading[category] = false;
            })
            .addCase(fetchMovies.rejected, (state, action) => {
                const category = action.meta.arg || "now_playing";
                state.loading[category] = false;
                state.error = action.payload;
            })
            .addCase(fetchMovieVideos.pending, (state, action) => {
                const movieId = action.meta.arg;
                state.loading[movieId] = true;
            })
            .addCase(fetchMovieVideos.fulfilled, (state, action) => {
                const { movieId, results } = action.payload;
                state.videos[movieId] = results;
                state.loading[movieId] = false;
            })
            .addCase(fetchMovieVideos.rejected, (state, action) => {
                const movieId = action.meta.arg;
                state.loading[movieId] = false;
                state.error = action.payload;
            });
    },
});

export default movieSlice.reducer;
