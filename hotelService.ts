import { collection, getDocs } from "firebase/firestore";
import { db } from "./firebase";

export const getHotels = async () => {
  const snapshot = await getDocs(collection(db, "hotels"));

  const hotels: any[] = [];

  snapshot.forEach((doc) => {
    hotels.push({
      id: doc.id,
      ...doc.data(),
    });
  });

  return hotels;
};
