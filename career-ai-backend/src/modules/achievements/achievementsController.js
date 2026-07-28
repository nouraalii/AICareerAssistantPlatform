const Achievement = require("../../models/Achievement.js");
const Streak = require("../../models/Streak.js");
const { ACHIEVEMENTS } = require("./achievementEngine.js");

// GET /api/achievements
exports.getAchievements = async (req, res) => {
  try {
    const unlocked = await Achievement.find({ userId: req.userId }).sort({ unlockedAt: -1 });
    const streak = await Streak.findOne({ userId: req.userId });

    // Map all available achievements to show unlocked status
    const unlockedTypes = new Set(unlocked.map((a) => a.type));
    
    const list = Object.keys(ACHIEVEMENTS).map((key) => {
      const def = ACHIEVEMENTS[key];
      const isUnlocked = unlockedTypes.has(key);
      const userUnlockInfo = isUnlocked 
        ? unlocked.find((a) => a.type === key) 
        : null;

      return {
        type: key,
        title: def.title,
        description: def.description,
        icon: def.icon,
        isUnlocked,
        unlockedAt: userUnlockInfo ? userUnlockInfo.unlockedAt : null
      };
    });

    res.json({
      success: true,
      data: {
        achievements: list,
        streak: streak ? {
          currentStreak: streak.currentStreak,
          longestStreak: streak.longestStreak,
          lastActiveDate: streak.lastActiveDate
        } : {
          currentStreak: 0,
          longestStreak: 0,
          lastActiveDate: ""
        }
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
