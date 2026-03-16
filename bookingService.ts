import { addDoc, collection } from "firebase/firestore";
import { db } from "./firebase";

export const createBooking = async (data: any) => {
  try {
    await addDoc(collection(db, "bookings"), data);
  } catch (error) {
    console.log(error);
  }
};
