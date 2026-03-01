interface UserSkill {
  name: string;
  level: number;
}

interface RequiredSkill {
  name: string;
  weight: number;
}

export function calculateMatchScore(
  userSkills: UserSkill[],
  requiredSkills: RequiredSkill[]
): number {
  if (!requiredSkills.length) return 100;

  let totalWeightPoints = 0;
  let obtainedPoints = 0;

  requiredSkills.forEach((reqSkill) => {
    totalWeightPoints += reqSkill.weight * 5;

    const matchedUserSkill = userSkills.find(
      (skill) => skill.name.toLowerCase() === reqSkill.name.toLowerCase()
    );

    if (matchedUserSkill) {
      obtainedPoints += reqSkill.weight * matchedUserSkill.level;
    }
  });

  const percentage = Math.min((obtainedPoints / totalWeightPoints) * 100, 100);
  return parseFloat(percentage.toFixed(1));
}

export function getSkillIntersection(userSkills: UserSkill[], requiredSkills: RequiredSkill[]) {
  return requiredSkills.map((req) => {
    const uSkill = userSkills.find((u) => u.name.toLowerCase() === req.name.toLowerCase());
    return {
      skillName: req.name,
      importance: req.weight,
      isMatched: !!uSkill,
      userLevel: uSkill ? uSkill.level : 0,
    };
  });
}
