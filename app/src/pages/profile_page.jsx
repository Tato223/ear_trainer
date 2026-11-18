import { useState, useEffect } from "react";
import { useAuth } from "../auth_context";
import BackButton from "../components/back_button";
import Footer from "../components/footer";
import Header from "../components/header";

/*
PROBLEM: Need to fetch ALL user highscores and display them separately by category
  - Current endpoint returns an array of highscore objects for the user, but we need to separate them by category
  - Possible Solution: Return all highscores as a singular object with category keys and their corresponding highscore values
  - Example:
    { 
      Pitch recognition: 100, 
      Major Scales: 95, 
      Intonation: 90, 
      Intervals: 85 
     }
  - Downside: Only downside is this is unconventional for REST APIs

  - Other solutions: 
    - Fetch all highscores, loop through them and separate them by category in the frontend
    - Problem: SLOW. O(n) iterative search for each category. Inefficient. Not scalable. Not ideal if more categories are added

    - Keep the current endpoint, iterate through it and create state hooks for each category and set them accordingly
    - Problem: Still O(n) iterative search for each category. Not as inefficient, and wouldn't require a backend change.

    Curr Solution: Fetch all highscores, iterate through them and create state hooks for each category and set them accordingly.
    This is the most efficient solution without requiring a backend change.

*/

export default function ProfilePage() {
  const { user } = useAuth();
  const [isEditContainerOpen, setIsEditContainerOpen] = useState(false);
  const [scoreObject, setScoreObject] = useState({});

  useEffect(() => {
    fetchAndLogHighscores();
  }, [user, scoreObject]);

  async function fetchAndLogHighscores() {
    const scoresArray = await fetchHighscoresFromDB();

    for (let i = 0; i < scoresArray.data.length; i++) {
      const score = scoresArray.data[i];
      if (score.category === "pitch_recognition") {
        setScoreObject((prev) => ({
          ...prev,
          "Pitch Recognition": score.value,
        }));
      } else if (score.category === "scales") {
        setScoreObject((prev) => ({
          ...prev,
          "Major Scales": score.value,
        }));
      } else if (score.category === "intonation") {
        setScoreObject((prev) => ({
          ...prev,
          Intonation: score.value,
        }));
      } else if (score.category === "intervals") {
        setScoreObject((prev) => ({
          ...prev,
          Intervals: score.value,
        }));
      }
    }
  }

  if (!user) return null;

  function blurBackground() {
    document.body
      .appendChild(document.createElement("div"))
      .classList.add("blur");
  }

  function unblurBackground() {
    const blurDiv = document.body.querySelector(".blur");
    if (blurDiv) {
      document.body.removeChild(blurDiv);
    }
  }

  async function fetchHighscoresFromDB() {
    const url = `http://127.0.0.1:8000/users/${user.username}/highscores/`;
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Error fetching user highscores:", error);
    }
  }

  return (
    <>
      <Header />
      <BackButton />
      <div className="content-container">
        <div className="profile-page-container">
          {/* Edit Profile Modal */}

          <div
            className={`edit-profile-container ${isEditContainerOpen ? "open" : ""}`}
          >
            <span className="edit-profile-container__top">
              <h3>Edit Profile</h3>
              <button
                className="edit-profile-container__close-btn"
                onClick={() => {
                  setIsEditContainerOpen(false);
                  unblurBackground();
                }}
              >
                X
              </button>
            </span>

            <span className="edit-profile-container__middle">
              <img
                className="edit-profile-container__profile-picture"
                src="https://placehold.co/100"
                alt={`${user?.username}'s profile`}
              />
              <button className="edit-profile-container__change-picture-btn">
                Change Photo
              </button>
            </span>

            <span className="edit-profile-container__bottom">
              <label htmlFor="username">Username</label>
              <input
                type="text"
                id="username"
                name="username"
                defaultValue={user?.username}
              />
            </span>

            <div className="edit-profile-container__buttons">
              <button
                className="edit-profile-container__cancel-btn"
                onClick={() => {
                  setIsEditContainerOpen(false);
                  unblurBackground();
                }}
              >
                Cancel
              </button>

              <button className="edit-profile-container__save-btn">
                Save Changes
              </button>
            </div>
          </div>

          {/* Profile Info and Scores */}

          <div className="profile-page__profile-info">
            <img
              className="profile-page__profile-picture"
              src="https://placehold.co/100" /*{user?.profilePicture} */
              alt={`${user?.username}'s profile`}
            />
            <h1 className="profile-page__username">{user?.username}</h1>
            <p className="profile-page__email">{user?.email}</p>
            <hr className="profile-page__divider"></hr>

            <span className="profile-page__member-since">
              <p>Member Since:</p>
              <p>
                {new Date(user.date_joined).toLocaleString("default", {
                  month: "long",
                })}{" "}
                {new Date(user.date_joined).getFullYear()}
              </p>
            </span>

            <hr className="profile-page__divider"></hr>

            <span className="profile-page__leaderboard-rank">
              <p>Leaderboard Rank:</p>
              <p>{user?.leaderboardRank}</p>
            </span>

            <hr className="profile-page__divider"></hr>

            <div className="profile-page__buttons">
              <button
                className="profile-page__edit-profile-btn"
                onClick={() => {
                  setIsEditContainerOpen(true);
                  blurBackground();
                }}
              >
                Edit Profile
              </button>
              <button className="profile-page__share-btn">Share Profile</button>
            </div>
          </div>

          <div className="profile-page__scores-info">
            <h2>Endless Mode Highscores</h2>
            <span className="profile-page__scores-heading">
              <h3>Category</h3>
              <h3>Score</h3>
            </span>
            <ul className="profile-page__scores-list">
              <li>
                <p>Pitch Recognition</p>
                <p className="profile-page__score">
                  {scoreObject["Pitch Recognition"] !== undefined
                    ? scoreObject["Pitch Recognition"]
                    : "N/A"}
                </p>
              </li>
              <hr className="profile-page__divider"></hr>
              <li>
                <p>Major Scales</p>
                <p className="profile-page__score">
                  {scoreObject["Major Scales"] !== undefined
                    ? scoreObject["Major Scales"]
                    : "N/A"}
                </p>
              </li>
              <hr className="profile-page__divider"></hr>
              <li>
                <p>Intonation</p>
                <p className="profile-page__score">
                  {scoreObject["Intonation"] !== undefined
                    ? scoreObject["Intonation"]
                    : "N/A"}
                </p>
              </li>
              <hr className="profile-page__divider"></hr>
              <li>
                <p>Intervals</p>
                <p className="profile-page__score">
                  {scoreObject["Intervals"] !== undefined
                    ? scoreObject["Intervals"]
                    : "N/A"}
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
