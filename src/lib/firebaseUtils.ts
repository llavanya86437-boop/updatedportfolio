import { db } from "@/config/firebase";
import { ref, set, update, remove, onValue } from "firebase/database";

// Admin Functions
export const getAdmin = (callback: (admin: any) => void) => {
  const adminRef = ref(db, "admin");
  onValue(adminRef, (snapshot) => {
    if (snapshot.exists()) {
      callback(snapshot.val());
    }
  });
};

export const updateAdmin = async (username: string, password: string) => {
  try {
    await update(ref(db, "admin"), { username, password });
    return { success: true };
  } catch (error) {
    return { success: false, error };
  }
};

// Profile Functions
export const getProfile = (callback: (profile: any) => void) => {
  const profileRef = ref(db, "profile");
  onValue(profileRef, (snapshot) => {
    if (snapshot.exists()) {
      callback(snapshot.val());
    } else {
      callback({});
    }
  });
};

export const updateProfile = async (profile: any) => {
  try {
    await set(ref(db, "profile"), profile);
    return { success: true };
  } catch (error) {
    return { success: false, error };
  }
};

// Skills Functions
export const getSkills = (callback: (skills: any) => void) => {
  const skillsRef = ref(db, "skills");
  onValue(skillsRef, (snapshot) => {
    if (snapshot.exists()) {
      callback(snapshot.val());
    } else {
      callback({});
    }
  });
};

export const addSkill = async (skillData: any) => {
  try {
    const id = Date.now().toString();
    await set(ref(db, `skills/${id}`), { ...skillData, id });
    return { success: true, id };
  } catch (error) {
    return { success: false, error };
  }
};

export const updateSkill = async (id: string, skillData: any) => {
  try {
    await update(ref(db, `skills/${id}`), skillData);
    return { success: true };
  } catch (error) {
    return { success: false, error };
  }
};

export const deleteSkill = async (id: string) => {
  try {
    await remove(ref(db, `skills/${id}`));
    return { success: true };
  } catch (error) {
    return { success: false, error };
  }
};

// Projects Functions
export const getProjects = (callback: (projects: any) => void) => {
  const projectsRef = ref(db, "projects");
  onValue(projectsRef, (snapshot) => {
    if (snapshot.exists()) {
      callback(snapshot.val());
    } else {
      callback({});
    }
  });
};

export const addProject = async (projectData: any) => {
  try {
    const id = Date.now().toString();
    await set(ref(db, `projects/${id}`), { ...projectData, id });
    return { success: true, id };
  } catch (error) {
    return { success: false, error };
  }
};

export const updateProject = async (id: string, projectData: any) => {
  try {
    await update(ref(db, `projects/${id}`), projectData);
    return { success: true };
  } catch (error) {
    return { success: false, error };
  }
};

export const deleteProject = async (id: string) => {
  try {
    await remove(ref(db, `projects/${id}`));
    return { success: true };
  } catch (error) {
    return { success: false, error };
  }
};

// Certificates Functions
export const getCertificates = (callback: (certificates: any) => void) => {
  const certificatesRef = ref(db, "certificates");
  onValue(certificatesRef, (snapshot) => {
    if (snapshot.exists()) {
      callback(snapshot.val());
    } else {
      callback({});
    }
  });
};

export const addCertificate = async (certificateData: any) => {
  try {
    const id = Date.now().toString();
    await set(ref(db, `certificates/${id}`), { ...certificateData, id });
    return { success: true, id };
  } catch (error) {
    return { success: false, error };
  }
};

export const updateCertificate = async (id: string, certificateData: any) => {
  try {
    await update(ref(db, `certificates/${id}`), certificateData);
    return { success: true };
  } catch (error) {
    return { success: false, error };
  }
};

export const deleteCertificate = async (id: string) => {
  try {
    await remove(ref(db, `certificates/${id}`));
    return { success: true };
  } catch (error) {
    return { success: false, error };
  }
};

// Achievements Functions
export const getAchievements = (callback: (achievements: any) => void) => {
  const achievementsRef = ref(db, "achievements");
  onValue(achievementsRef, (snapshot) => {
    if (snapshot.exists()) {
      callback(snapshot.val());
    } else {
      callback({});
    }
  });
};

export const addAchievement = async (achievementData: any) => {
  try {
    const id = Date.now().toString();
    await set(ref(db, `achievements/${id}`), { ...achievementData, id });
    return { success: true, id };
  } catch (error) {
    return { success: false, error };
  }
};

export const updateAchievement = async (id: string, achievementData: any) => {
  try {
    await update(ref(db, `achievements/${id}`), achievementData);
    return { success: true };
  } catch (error) {
    return { success: false, error };
  }
};

export const deleteAchievement = async (id: string) => {
  try {
    await remove(ref(db, `achievements/${id}`));
    return { success: true };
  } catch (error) {
    return { success: false, error };
  }
};

// Contact Functions
export const getContact = (callback: (contact: any) => void) => {
  const contactRef = ref(db, "contact");
  onValue(contactRef, (snapshot) => {
    if (snapshot.exists()) {
      callback(snapshot.val());
    } else {
      callback({});
    }
  });
};

export const updateContact = async (contact: any) => {
  try {
    await set(ref(db, "contact"), contact);
    return { success: true };
  } catch (error) {
    return { success: false, error };
  }
};

// Initialize Database
export const initializeDatabase = async () => {
  try {
    const adminRef = ref(db, "admin");
    onValue(
      adminRef,
      (snapshot) => {
        if (!snapshot.exists()) {
          set(ref(db, "admin"), {
            username: "admin",
            password: "admin123",
          });
          set(ref(db, "profile"), {
            name: "Your Name",
            role: "Developer",
            about: "Welcome to my portfolio",
          });
          set(ref(db, "contact"), {
            email: "your@email.com",
            phone: "+1234567890",
            linkedin: "linkedin.com/in/yourprofile",
          });
        }
      },
      { onlyOnce: true }
    );
  } catch (error) {
    console.error("Database initialization error:", error);
  }
};
