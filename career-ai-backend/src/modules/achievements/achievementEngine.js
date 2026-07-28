const Achievement = require("../../models/Achievement.js");
const CV = require("../../models/CV.js");
const SkillProgress = require("../../models/SkillProgress.js");
const Streak = require("../../models/Streak.js");

// Definitions of all achievements
const ACHIEVEMENTS = {
  first_cv: {
    title: "🎉 First Step",
    description: "Submitted your first CV",
    icon: "🎉"
  },
  first_analysis: {
    title: "🔍 Analyzed",
    description: "Ran first AI analysis",
    icon: "🔍"
  },
  score_50: {
    title: "📈 Halfway There",
    description: "Achieved a resume score of 50 or higher",
    icon: "📈"
  },
  score_70: {
    title: "🌟 Rising Star",
    description: "Achieved a resume score of 70 or higher",
    icon: "🌟"
  },
  score_90: {
    title: "🏆 Elite",
    description: "Achieved a resume score of 90 or higher",
    icon: "🏆"
  },
  skill_master: {
    title: "✅ Skill Master",
    description: "Completed 5+ skills in your tracker",
    icon: "✅"
  },
  roadmap_started: {
    title: "🗺️ On the Map",
    description: "Started 1+ skills from your roadmap",
    icon: "🗺️"
  },
  multi_version: {
    title: "📄 Versioner",
    description: "Submitted 3+ CV versions",
    icon: "📄"
  },
  interview_ready: {
    title: "🎤 Interview Ready",
    description: "Generated tailored interview questions",
    icon: "🎤"
  },
  cover_letter: {
    title: "✉️ Letter Writer",
    description: "Generated a cover letter",
    icon: "✉️"
  },
  goal_achieved: {
    title: "🎯 Goal Getter",
    description: "Achieved a career goal",
    icon: "🎯"
  }
};

/**
 * Award an achievement if not already awarded
 */
async function awardAchievement(userId, type) {
  const def = ACHIEVEMENTS[type];
  if (!def) return;

  try {
    await Achievement.create({
      userId,
      type,
      title: def.title,
      description: def.description,
      icon: def.icon
    });
    console.log(`🏆 Unlocked achievement for ${userId}: ${def.title}`);
  } catch (err) {
    // Unique index violation means already unlocked
    if (err.code !== 11000) {
      console.error("Error awarding achievement:", err);
    }
  }
}

/**
 * Update user streak when they perform a meaningful action
 */
async function updateStreak(userId) {
  try {
    const todayStr = new Date().toISOString().split("T")[0]; // YYYY-MM-DD
    let streak = await Streak.findOne({ userId });

    if (!streak) {
      streak = new Streak({
        userId,
        currentStreak: 1,
        longestStreak: 1,
        lastActiveDate: todayStr
      });
      await streak.save();
      return streak;
    }

    const lastDateStr = streak.lastActiveDate;
    if (lastDateStr === todayStr) {
      // Already active today
      return streak;
    }

    const lastDate = new Date(lastDateStr);
    const today = new Date(todayStr);
    const diffTime = Math.abs(today - lastDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      // Consecutive day!
      streak.currentStreak += 1;
      if (streak.currentStreak > streak.longestStreak) {
        streak.longestStreak = streak.currentStreak;
      }
    } else {
      // Streak broken, reset to 1
      streak.currentStreak = 1;
    }

    streak.lastActiveDate = todayStr;
    await streak.save();
    return streak;
  } catch (err) {
    console.error("Error updating streak:", err);
  }
}

/**
 * Main entry point to check achievement eligibility after events
 */
async function check(userId, trigger, context = {}) {
  // Always update user streak for any meaningful check action
  await updateStreak(userId);

  switch (trigger) {
    case "cv_created": {
      const cvCount = await CV.countDocuments({ userId });
      if (cvCount >= 1) {
        await awardAchievement(userId, "first_cv");
      }
      if (cvCount >= 3) {
        await awardAchievement(userId, "multi_version");
      }
      break;
    }

    case "cv_analyzed": {
      const analyzedCount = await CV.countDocuments({
        userId,
        "analysis.analyzedAt": { $exists: true, $ne: null }
      });
      if (analyzedCount >= 1) {
        await awardAchievement(userId, "first_analysis");
      }

      // Check max score of user
      const highestCV = await CV.findOne({
        userId,
        "analysis.analyzedAt": { $exists: true, $ne: null }
      }).sort({ "analysis.score": -1 });

      if (highestCV && highestCV.analysis) {
        const score = highestCV.analysis.score;
        if (score >= 50) await awardAchievement(userId, "score_50");
        if (score >= 70) await awardAchievement(userId, "score_70");
        if (score >= 90) await awardAchievement(userId, "score_90");
      }
      break;
    }

    case "skill_updated": {
      const completedCount = await SkillProgress.countDocuments({
        userId,
        status: "completed"
      });
      if (completedCount >= 5) {
        await awardAchievement(userId, "skill_master");
      }

      const activeCount = await SkillProgress.countDocuments({
        userId,
        status: { $in: ["in_progress", "completed"] }
      });
      if (activeCount >= 1) {
        await awardAchievement(userId, "roadmap_started");
      }
      break;
    }

    case "interview_questions_generated":
    case "interview_ready": {
      await awardAchievement(userId, "interview_ready");
      break;
    }

    case "cover_letter_generated":
    case "cover_letter": {
      await awardAchievement(userId, "cover_letter");
      break;
    }

    case "goal_achieved": {
      await awardAchievement(userId, "goal_achieved");
      break;
    }

    default:
      break;
  }
}

module.exports = {
  check,
  updateStreak,
  ACHIEVEMENTS
};
