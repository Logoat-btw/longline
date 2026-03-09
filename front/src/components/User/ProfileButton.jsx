import React, { useContext } from "react";
import { WaterlineContext } from "../../stores/WaterlineContext";
import { useNavigate } from "react-router";

const ProfileButton = ({ onClick }) => {
  const { authStore } = useContext(WaterlineContext);
  const navigate = useNavigate();

  if (!authStore.user) return null;

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      navigate("/profile");
    }
  };

  return (
    <button
      onClick={handleClick}
      className="absolute top-6 right-6  bg-yellow-50  text-yellow-600  rounded-full  px-6 py-2 shadow-lg font-semibold border border-yellow-200 hover:bg-yellow-100 transition flex items-center gap-2 sm:top-6 sm:right-8 text-base sm:text-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
      title={authStore.user?.name}
      aria-label="Accéder au profil"
    >
      <span className="font-bold">
        {authStore.user?.name || authStore.user?.email}
      </span>
      <span className="bg-yellow-300 text-white rounded-full w-7 h-7 flex items-center justify-center ml-2 font-bold">
        {(
          authStore.user?.name?.[0] ||
          authStore.user?.email?.[0] ||
          ""
        ).toUpperCase()}
      </span>
    </button>
  );
};

export default ProfileButton;
