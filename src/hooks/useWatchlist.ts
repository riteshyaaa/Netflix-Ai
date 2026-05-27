import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  collection,
  doc,
  setDoc,
  deleteDoc,
  onSnapshot,
} from "firebase/firestore";
import { db } from "../utils/firebase";
import {
  setWatchlist,
  addToWatchlist,
  removeFromWatchlist,
  setWatchlistLoading,
  setWatchlistError,
} from "../utils/watchlistSlice";
import type { RootState } from "../utils/appStore";
import type { WatchlistMovie, MovieDetail, Movie } from "../types/movie";

interface UseWatchlistReturn {
  watchlist: WatchlistMovie[];
  addMovie: (movie: Movie | MovieDetail) => Promise<void>;
  removeMovie: (movieId: number) => Promise<void>;
  isInWatchlist: (movieId: number) => boolean;
}

const useWatchlist = (): UseWatchlistReturn => {
  const dispatch = useDispatch();
  const user = useSelector((store: RootState) => store.user);
  const watchlist = useSelector((store: RootState) => store.watchlist.movies);

  useEffect(() => {
    if (!user?.uid) return;

    dispatch(setWatchlistLoading(true));

    const watchlistRef = collection(db, "users", user.uid, "watchlist");
    const unsubscribe = onSnapshot(
      watchlistRef,
      (snapshot) => {
        const movies: WatchlistMovie[] = snapshot.docs.map((doc) => ({
          ...(doc.data() as WatchlistMovie),
          firestoreId: doc.id,
        }));
        dispatch(setWatchlist(movies));
      },
      (error) => {
        dispatch(setWatchlistError("Failed to load watchlist"));
        console.error("Watchlist listener error:", error.message);
      }
    );

    return () => unsubscribe();
  }, [user?.uid]);

  const addMovie = async (movie: Movie | MovieDetail): Promise<void> => {
    if (!user?.uid) return;

    const movieData: WatchlistMovie = {
      id: movie.id,
      title: movie.title,
      poster_path: movie.poster_path,
      vote_average: movie.vote_average || 0,
      release_date: movie.release_date || "",
      overview: movie.overview || "",
      addedAt: new Date().toISOString(),
    };

    try {
      const docRef = doc(db, "users", user.uid, "watchlist", String(movie.id));
      await setDoc(docRef, movieData);
      dispatch(addToWatchlist(movieData));
    } catch (error) {
      dispatch(setWatchlistError("Failed to add to watchlist"));
      console.error("Add to watchlist error:", (error as Error).message);
    }
  };

  const removeMovie = async (movieId: number): Promise<void> => {
    if (!user?.uid) return;

    try {
      const docRef = doc(db, "users", user.uid, "watchlist", String(movieId));
      await deleteDoc(docRef);
      dispatch(removeFromWatchlist(movieId));
    } catch (error) {
      dispatch(setWatchlistError("Failed to remove from watchlist"));
      console.error("Remove from watchlist error:", (error as Error).message);
    }
  };

  const isInWatchlist = (movieId: number): boolean => {
    return watchlist.some((m) => m.id === movieId);
  };

  return { watchlist, addMovie, removeMovie, isInWatchlist };
};

export default useWatchlist;
