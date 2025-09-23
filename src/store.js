import { createStore, combineReducers } from "redux";

// Initial states
const initialProfile = { fname: "", lname: "", phone: "", address: "", url: "" };
const initialEducation = [];
const initialSkills = [];
const initialProjects = [];
const initialSocial = [];

// Reducers
const profileReducer = (state = initialProfile, action) => {
  switch (action.type) {
    case "UPDATE_PROFILE":
      return { ...state, ...action.payload };
    default:
      return state;
  }
};

const educationReducer = (state = initialEducation, action) => {
  switch (action.type) {
    case "ADD_EDUCATION":
      return [...state, action.payload];
    case "DELETE_EDUCATION":
      return state.filter((_, i) => i !== action.index);
    default:
      return state;
  }
};

const skillsReducer = (state = initialSkills, action) => {
  switch (action.type) {
    case "ADD_SKILL":
      return [...state, action.payload];
    case "DELETE_SKILL":
      return state.filter((_, i) => i !== action.index);
    default:
      return state;
  }
};

const projectsReducer = (state = initialProjects, action) => {
  switch (action.type) {
    case "ADD_PROJECT":
      return [...state, action.payload];
    case "DELETE_PROJECT":
      return state.filter((_, i) => i !== action.index);
    default:
      return state;
  }
};

const socialReducer = (state = initialSocial, action) => {
  switch (action.type) {
    case "ADD_SOCIAL":
      return [...state, action.payload];
    default:
      return state;
  }
};

// Combine all reducers
const rootReducer = combineReducers({
  profile: profileReducer,
  education: educationReducer,
  skills: skillsReducer,
  projects: projectsReducer,
  social: socialReducer,
});

// Create the store
export const store = createStore(rootReducer);
