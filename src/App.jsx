import { useCallback, useEffect, useMemo, useState } from "react";
import { fetchFullProfile } from "./api/habboApi.js";
import { calculateLevelInfo, timeSince } from "./utils/profileUtils.js";
import { buildAchievementCategories } from "./utils/achievementsUtils";
import SearchBar from "./components/SearchBar.jsx";
import ProfilePanel from "./components/ProfilePanel.jsx";
import BadgesTab from "./components/BadgesTab.jsx";
import FriendsTab from "./components/FriendsTab.jsx";
import RoomsTab from "./components/RoomsTab.jsx";
import GroupsTab from "./components/GroupsTab.jsx";
import LevelModal from "./components/LevelModal.jsx";
import AchievementsModal from "./components/AchievementsModal.jsx";
import BackToTop from "./components/BackToTop.jsx";

const EMPTY_LEVEL_INFO = {
  achievementsPoints: 0,
  badgesCount: 0,
  roomsPoints: 0,
  mobiPoints: 0,
  totalExperience: 0,
  currentLevelCompletePercent: 0,
};

export default function App() {
  const [usernameInput, setUsernameInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState(null);
  const [visibleProfile, setVisibleProfile] = useState(null);
  const [selectedBadges, setSelectedBadges] = useState([]);
  const [badgesCache, setBadgesCache] = useState(null);
  const [friendsCache, setFriendsCache] = useState([]);
  const [roomsCache, setRoomsCache] = useState([]);
  const [groupsCache, setGroupsCache] = useState([]);
  const [achShow, setAchShow] = useState(true);
  const [friendsOn, setFriendsOn] = useState(false);
  const [badgeSearch, setBadgeSearch] = useState("");
  const [badgeSearchApplied, setBadgeSearchApplied] = useState(false);
  const [levelInfo, setLevelInfo] = useState(EMPTY_LEVEL_INFO);
  const [achievementsInfo, setAchivementsInfo] = useState(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const searchProfile = useCallback(
    async (nameToSearch = usernameInput) => {
      setLoading(true);

      try {
        const name = nameToSearch.trim();
        if (!name) throw new Error("Digite um nome válido");

        const data = await fetchFullProfile(name);
        const profileData = data.profile;

        setProfile(
          profileData
            ? {
                ...profileData,
                lastAccessTimeRelative: profileData.lastAccessTime
                  ? timeSince(profileData.lastAccessTime)
                  : null,
              }
            : null,
        );

        if (profileData?.profileVisible) {
          setVisibleProfile(profileData);
          setSelectedBadges(profileData.selectedBadges || []);
        }

        setBadgesCache(data.badges || null);
        setFriendsCache(data.friends || []);
        setRoomsCache(data.rooms || []);
        setGroupsCache(data.groups || []);
        setBadgeSearchApplied(false);

        setLevelInfo(
          calculateLevelInfo(
            profileData?.totalExperience,
            profileData?.currentLevelCompletePercent,
            data.achievements.levels,
            data.badges?.counts?.badges,
          ),
        );

        setAchivementsInfo(buildAchievementCategories(data.achievements));
      } catch (error) {
        console.error(error);
        window.alert(error.message || "Erro ao buscar informações do usuário");
      } finally {
        setLoading(false);
      }
    },
    [usernameInput],
  );

  const allBadges = badgesCache?.badges?.badges || [];
  const normalBadges = badgesCache?.badges?.normal || [];

  const displayedBadges = useMemo(() => {
    if (badgeSearchApplied) {
      const term = badgeSearch.toLowerCase().trim();
      return allBadges.filter(
        (badge) =>
          badge.code.toLowerCase().includes(term) ||
          badge.name.toLowerCase().includes(term) ||
          badge.description.toLowerCase().includes(term),
      );
    }

    return achShow ? allBadges : normalBadges;
  }, [allBadges, normalBadges, achShow, badgeSearch, badgeSearchApplied]);

  const allFriends = friendsCache?.all || [];
  const onlineFriends = friendsCache?.online || [];
  const displayedFriends = friendsOn ? onlineFriends : allFriends;

  const handleBadgeSearch = (value) => {
    setBadgeSearch(value);
    setBadgeSearchApplied(true);
  };

  const toggleAchievementVisibility = () => {
    setAchShow((current) => !current);
    setBadgeSearch("");
    setBadgeSearchApplied(false);
  };

  const selectFriend = (friendName) => {
    setUsernameInput(friendName);
    searchProfile(friendName);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const prepareLevelPopover = () => {
    const bootstrap = window.bootstrap;
    const helpButton = document.querySelector(
      '#levelModal [data-bs-toggle="popover"]',
    );
    if (!bootstrap || !helpButton) return;
    bootstrap.Popover.getInstance(helpButton)?.dispose();
    new bootstrap.Popover(helpButton, {
      trigger: "hover focus",
      html: true,
      placement: "top",
      content: helpButton.getAttribute("data-bs-content"),
    });
  };

  return (
    <>
      <SearchBar
        username={usernameInput}
        onUsernameChange={setUsernameInput}
        onSearch={() => searchProfile()}
        loading={loading}
      />

      <ProfilePanel
        profile={profile}
        visibleProfile={visibleProfile}
        selectedBadges={selectedBadges}
        onShowLevel={prepareLevelPopover}
      />

      <div className="tab-content tabs-content">
        <BadgesTab
          badges={displayedBadges}
          searchTerm={badgeSearch}
          onSearchChange={handleBadgeSearch}
          hideAchievements={!achShow}
          onToggleAchievements={toggleAchievementVisibility}
        />
        <FriendsTab
          friends={displayedFriends}
          onlyOnline={friendsOn}
          onToggleOnline={() => setFriendsOn((current) => !current)}
          onSelectFriend={selectFriend}
        />
        <RoomsTab rooms={roomsCache} />
        <GroupsTab groups={groupsCache} />
      </div>

      <LevelModal levelInfo={levelInfo} />
      <AchievementsModal
        categories={achievementsInfo?.categories ?? []}
        levels={achievementsInfo?.levels ?? 0}
      />
      <BackToTop visible={showBackToTop} />
    </>
  );
}
