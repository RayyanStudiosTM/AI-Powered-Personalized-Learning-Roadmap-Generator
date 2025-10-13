import { doc, setDoc, getDoc } from "firebase/firestore";
import { db } from "../config";


// Save learning path for a user
export const setLearningPath = async ({ uid, learningPaths }) => {
  try {
    const docRef = doc(db, `users/${uid}/learningPaths/path`);
    await setDoc(docRef, {
      ...learningPaths,
      updatedAt: new Date()
    });
    return true;
  } catch (error) {
    console.error("Error saving learning path:", error);
    throw new Error("Failed to save learning path");
  }
};

// Get learning path for a user
export const getLearningPath = async ({ uid }) => {
  try {
    const docRef = doc(db, `users/${uid}/learningPaths/path`);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return docSnap.data();
    } else {
      return null;
    }
  } catch (error) {
    console.error("Error fetching learning path:", error);
    throw new Error("Failed to fetch learning path");
  }
};

// Delete learning path for a user (optional)
export const deleteLearningPath = async ({ uid }) => {
  try {
    const docRef = doc(db, `users/${uid}/learningPaths/path`);
    await setDoc(docRef, {});
    return true;
  } catch (error) {
    console.error("Error deleting learning path:", error);
    throw new Error("Failed to delete learning path");
  }
};